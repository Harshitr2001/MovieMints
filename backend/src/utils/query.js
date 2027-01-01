/** Matches text anywhere, ignoring case. Escaped, so typed symbols are not read as a pattern. */
export const containsText = text => ({
  $regex: text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  $options: 'i',
});

/** Returns one page, newest first, and the total so the web app knows when to stop. */
export const findPage = async (model, { pageNo, limit }) => {
  const [items, total] = await Promise.all([
    model
      .find()
      .sort({ createdAt: -1, _id: -1 })
      .skip(pageNo * limit)
      .limit(limit),
    model.countDocuments(),
  ]);
  return { items, total };
};
