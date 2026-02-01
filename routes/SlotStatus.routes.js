import express from "express";
import { store } from "../store/datastore.js";

const router = express.Router();

router.get("/:slotId", (req, res) => {
  const { slotId } = req.params;

  const slot = store.slots.get(slotId);
  if (!slot) {
    return res.status(404).json({ error: "Slot not found" });
  }

  res.json({
    slotId: slot.slotId,
    doctorId: slot.doctorId,
    startTime: slot.startTime,
    endTime: slot.endTime,
    capacity: slot.capacity,
    activeTokens: slot.tokens.map(t => ({
      tokenId: t.tokenId,
      type: t.type,
      status: t.status
    })),
    waitlistCount: slot.waitlist.length
  });
});

export default router;
