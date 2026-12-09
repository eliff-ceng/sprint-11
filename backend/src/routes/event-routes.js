import { Router } from "express";
import { createEvent, getEventById, getEvents, getUpcomingEvents, updateEvent, deleteEvent } from "../controllers/event-controller.js";
import auth from "../middleware/auth.js";

const router = Router();
router.get("/", getEvents);
router.get("/upcoming", getUpcomingEvents);
router.get("/:id", getEventById);
router.post("/", auth, createEvent);
router.patch("/:id", auth, updateEvent);
router.delete("/:id", auth, deleteEvent);
export default router;
