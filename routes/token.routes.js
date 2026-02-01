import express from "express";
import { allocateToken } from "../services/tokenAllocation.service.js";
import { store } from "../store/datastore.js";

const router = express.Router();

router.post("/", (req, res) => {
  try {
    const token = allocateToken(req.body);
    res.status(201).json(token);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.post("/emergency", (req, res) => {
  try {
    const token = allocateToken({ ...req.body, type: "EMERGENCY" });
    res.status(201).json(token);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.post("/:tokenId/cancel", (req, res) => {
  const token = store.tokens.get(req.params.tokenId);
  if (!token) return res.status(404).json({ error: "Token not found" });

  token.status = "CANCELLED";
  res.json({ message: "Token cancelled" });
});

router.post("/:tokenId/no-show", (req, res) => {
  const token = store.tokens.get(req.params.tokenId);
  if (!token) return res.status(404).json({ error: "Token not found" });

  token.status = "NO_SHOW";
  res.json({ message: "Token marked no-show" });
});

export default router;
