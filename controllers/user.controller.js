const User = require("../models/User");
const Note = require("../models/Note");

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id);
  const notes = await Note.find({ user: user._id, isDeleted: false });
  res.json({ user, notes });
};
