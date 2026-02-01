import express from "express";
import { store } from "../store/datastore.js";

const router = express.Router();

router.post("/:doctorId/slots", (req, res) => {
  const { doctorId } = req.params;
  const { slotId, startTime, endTime, capacity } = req.body;

  const slot = {
    slotId,
    doctorId,
    startTime,
    endTime,
    capacity,
    tokens: [],
    waitlist: []
  };

  store.slots.set(slotId, slot);
  res.status(201).json({ message: "Slot created" });
});

router.get("/:doctorId/slots", (req, res) => {
  const slots = [...store.slots.values()]
    .filter(s => s.doctorId === req.params.doctorId);
  res.json(slots);
});

export default router;
