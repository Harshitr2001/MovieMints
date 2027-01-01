import fs from 'node:fs/promises';
import os from 'node:os';
import multer from 'multer';
import { ApiError } from '../utils/ApiError.js';

const MB = 1024 * 1024;

// Files are identified by their first bytes. The name and MIME type come from the client and
// cannot be trusted.
const signatures = {
  image: [
    { extension: 'jpg', matches: head => head.startsWith('\xff\xd8\xff') },
    { extension: 'png', matches: head => head.startsWith('\x89PNG') },
    {
      extension: 'webp',
      matches: head => head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP',
    },
  ],
  video: [
    {
      // The brand after "ftyp" tells MP4 apart from HEIC pictures and QuickTime files.
      extension: 'mp4',
      matches: head => /^ftyp(iso|mp4|avc1|M4V|dash|MSNV)/.test(head.slice(4)),
    },
    {
      extension: 'webm',
      matches: head => head.startsWith('\x1a\x45\xdf\xa3'),
    },
  ],
};

const detectExtension = async (file, kind) => {
  const handle = await fs.open(file.path);
  try {
    const { buffer } = await handle.read(Buffer.alloc(12), 0, 12, 0);
    const head = buffer.toString('latin1');
    return signatures[kind].find(type => type.matches(head))?.extension;
  } finally {
    await handle.close();
  }
};

const acceptFile = (kind, { maxSize, invalidMessage }) => {
  const parser = multer({
    dest: os.tmpdir(),
    limits: { fileSize: maxSize, files: 1 },
  });

  const inspect = async (req, res, next) => {
    if (!req.file) return next();

    res.once('close', () => fs.rm(req.file.path, { force: true }));

    req.file.extension = await detectExtension(req.file, kind);
    if (!req.file.extension) throw new ApiError(400, invalidMessage);
    next();
  };

  return fieldName => [parser.single(fieldName), inspect];
};

export const acceptImage = acceptFile('image', {
  maxSize: 5 * MB,
  invalidMessage: 'Please choose a JPG, PNG or WebP image',
});

export const acceptVideo = acceptFile('video', {
  maxSize: 100 * MB,
  invalidMessage: 'Please choose an MP4 or WebM video',
});
