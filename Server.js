import express from "express";
import doctorRoutes from "./routes/doctor.routes.js";
import slotRoutes from "./routes/slot.routes.js";
import tokenRoutes from "./routes/token.routes.js";
import slotStatusRoutes from "./routes/SlotStatus.routes.js";

const app = express();
app.use(express.json());

app.use("/doctors", doctorRoutes);
app.use("/doctors", slotRoutes);
app.use("/tokens", tokenRoutes);
app.use("/slots", slotStatusRoutes);

app.listen(3000, () => {
  console.log("OPD Token Allocation Engine running on port 3000");
});
