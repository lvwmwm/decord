// Module ID: 6459
// Function ID: 6460
// Name: transformMessagPoll
// Dependencies: [2172, 2]
// Exports: default

// Module 6459 (transformMessagPoll)
import _modDef2172 from "module_2172" /* 2172 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = { expiry: _modDef2172(expiry.expiry) };
  const merged = Object.assign(expiry);
  return obj;
};
