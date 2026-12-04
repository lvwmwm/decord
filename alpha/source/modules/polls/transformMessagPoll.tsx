// Module ID: 6523
// Function ID: 6524
// Name: transformMessagPoll
// Dependencies: [2173, 2]
// Exports: default

// Module 6523 (transformMessagPoll)
import _modDef2173 from "module_2173" /* 2173 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = { expiry: _modDef2173(expiry.expiry) };
  const merged = Object.assign(expiry);
  return obj;
};
