import { Actor } from '../models/Actor.js';
import { Movie } from '../models/Movie.js';
import { removeImage, saveAvatar } from '../services/storage.js';
import { ApiError } from '../utils/ApiError.js';
import { containsText, findPage } from '../utils/query.js';
import { serializeActor } from '../utils/serializers.js';

const findActor = async id => {
  const actor = await Actor.findById(id);
  if (!actor) throw new ApiError(404, 'Actor not found');
  return actor;
};

export const createActor = async (req, res) => {
  const { name, about, gender } = req.valid;
  const actor = new Actor({ name, about, gender });
  if (req.file) actor.avatar = await saveAvatar(req.file);
  await actor.save();

  res.status(201).json({ actor: serializeActor(actor) });
};

export const updateActor = async (req, res) => {
  const { actorId, name, about, gender } = req.valid;
  const actor = await findActor(actorId);
  const previousAvatar = actor.avatar;

  actor.set({ name, about, gender });
  if (req.file) actor.avatar = await saveAvatar(req.file);
  await actor.save();
  if (req.file) await removeImage(previousAvatar);

  res.json({ actor: serializeActor(actor) });
};

export const removeActor = async (req, res) => {
  const actor = await findActor(req.valid.actorId);

  const movie = await Movie.findOne({
    $or: [
      { director: actor._id },
      { writers: actor._id },
      { 'cast.actor': actor._id },
    ],
  });
  if (movie) {
    throw new ApiError(
      409,
      `${actor.name} is listed in "${movie.title}". Remove them from that movie first.`
    );
  }

  await actor.deleteOne();
  await removeImage(actor.avatar);

  res.json({ message: 'Actor removed.' });
};

export const searchActors = async (req, res) => {
  const actors = await Actor.find({ name: containsText(req.valid.name) })
    .sort({ name: 1 })
    .limit(50);
  res.json({ results: actors.map(serializeActor) });
};

export const getActors = async (req, res) => {
  const { items, total } = await findPage(Actor, req.valid);
  res.json({ profiles: items.map(serializeActor), total });
};

export const getActor = async (req, res) => {
  const actor = await findActor(req.valid.id);
  res.json({ actor: serializeActor(actor) });
};
