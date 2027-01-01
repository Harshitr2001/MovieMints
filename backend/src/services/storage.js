import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { v2 as cloudinary } from 'cloudinary';
import { config } from '../config.js';
import { ApiError } from '../utils/ApiError.js';

const { directory } = config.storage;

const saveLocally = async file => {
  const name = `${crypto.randomUUID()}.${file.extension}`;
  await fs.mkdir(directory, { recursive: true });
  await fs.copyFile(file.path, path.join(directory, name));
  return { public_id: name, url: `/uploads/${name}` };
};

const removeLocally = publicId =>
  fs.rm(path.join(directory, path.basename(publicId)), { force: true });

const localStorage = {
  saveAvatar: saveLocally,
  savePoster: saveLocally,
  saveTrailer: saveLocally,
  removeImage: removeLocally,
  removeVideo: removeLocally,
};

const upload = async (file, options) => {
  try {
    return await cloudinary.uploader.upload(file.path, options);
  } catch (error) {
    console.error('Cloudinary upload failed', error);
    throw new ApiError(502, 'The file could not be stored. Please try again.');
  }
};

const cloudStorage = {
  async saveAvatar(file) {
    const { secure_url: url, public_id } = await upload(file, {
      gravity: 'face',
      height: 500,
      width: 500,
      crop: 'thumb',
    });
    return { url, public_id };
  },
  async savePoster(file) {
    const result = await upload(file, {
      transformation: { width: 1280, height: 720, crop: 'fill' },
      responsive_breakpoints: {
        create_derived: true,
        max_width: 640,
        max_images: 3,
      },
    });
    const breakpoints = result.responsive_breakpoints?.[0]?.breakpoints ?? [];
    return {
      url: result.secure_url,
      public_id: result.public_id,
      responsive: breakpoints.map(image => image.secure_url),
    };
  },
  async saveTrailer(file) {
    const { secure_url: url, public_id } = await upload(file, {
      resource_type: 'video',
    });
    return { url, public_id };
  },
  removeImage: publicId => cloudinary.uploader.destroy(publicId),
  removeVideo: publicId =>
    cloudinary.uploader.destroy(publicId, { resource_type: 'video' }),
};

if (config.storage.mode === 'cloudinary') {
  cloudinary.config({
    cloud_name: config.storage.cloudName,
    api_key: config.storage.apiKey,
    api_secret: config.storage.apiSecret,
  });
}

const storage =
  config.storage.mode === 'cloudinary' ? cloudStorage : localStorage;

export const { saveAvatar, savePoster, saveTrailer } = storage;

/**
 * Pictures from TMDB have no public_id, as they were never stored here.
 * A file left behind is harmless, so a failed delete is logged and does not fail the request.
 */
const removeQuietly = async (remove, file) => {
  if (!file?.public_id) return;
  try {
    await remove(file.public_id);
  } catch (error) {
    console.error('A stored file could not be deleted', error);
  }
};

export const removeImage = file => removeQuietly(storage.removeImage, file);
export const removeVideo = file => removeQuietly(storage.removeVideo, file);
