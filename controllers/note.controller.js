const Note = require("../models/Note");

exports.createNote = async (req, res) => {
  const note = await Note.create({
    ...req.body,
    user: req.user.id
  });
  res.json(note);
};

exports.getNotes = async (req, res) => {
  const notes = await Note.find({
    user: req.user.id,
    isDeleted: false
  }).populate("user", "name email");
  res.json(notes);
};

exports.getSingleNote = async (req, res) => {
  const note = await Note.findOne({
    _id: req.params.id,
    user: req.user.id
  });
  res.json(note);
};

exports.updateNote = async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true }
  );
  res.json(note);
};

exports.softDelete = async (req, res) => {
  await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { isDeleted: true }
  );
  res.json({ message: "Note deleted (soft)" });
};

exports.archiveNote = async (req, res) => {
  await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { isArchived: true }
  );
  res.json({ message: "Note archived" });
};
