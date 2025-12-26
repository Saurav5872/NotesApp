const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/note.controller");

router.post("/", auth, controller.createNote);
router.get("/", auth, controller.getNotes);
router.get("/:id", auth, controller.getSingleNote);
router.put("/:id", auth, controller.updateNote);
router.delete("/:id", auth, controller.softDelete);
router.patch("/:id/archive", auth, controller.archiveNote);

module.exports = router;
