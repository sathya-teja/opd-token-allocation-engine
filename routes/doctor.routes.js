import express from "express";
import { store } from "../store/datastore.js";

const router = express.Router();

router.post("/", (req, res) => {
  const { doctorId, name } = req.body;
  store.doctors.set(doctorId, { doctorId, name });
  res.status(201).json({ message: "Doctor created" });
});

router.get("/", (req, res) => {
  res.json([...store.doctors.values()]);
});

export default router;
