import { store } from "../store/datastore.js";
import { PRIORITY } from "../utils/priority.js";

export function allocateToken({ doctorId, slotId, type }) {
  const slot = store.slots.get(slotId);
  if (!slot) throw new Error("Slot not found");

  const token = {
    tokenId: `T${Date.now()}`,
    doctorId,
    slotId,
    type,
    priority: PRIORITY[type],
    status: "ACTIVE"
  };

  if (slot.tokens.length < slot.capacity) {
    slot.tokens.push(token);
  } else {
    const lowest = slot.tokens.reduce((a, b) =>
      a.priority < b.priority ? a : b
    );

    if (token.priority > lowest.priority) {
      slot.tokens = slot.tokens.filter(t => t.tokenId !== lowest.tokenId);
      slot.waitlist.push(lowest);
      slot.tokens.push(token);
    } else {
      slot.waitlist.push(token);
      return { message: "Added to waitlist" };
    }
  }

  store.tokens.set(token.tokenId, token);
  return token;
}
