import express from "express";
import { createANote, deleteANote, getAllNotes, getANoteById, updateANote } from "../controllers/notesController.js";

const router = express.Router()

router.get("/", getAllNotes);
router.get("/:id", getANoteById);
router.post("/", createANote);
router.put("/:id", updateANote);
router.delete("/:id", deleteANote);

export default router;