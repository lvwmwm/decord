// Module ID: 6524
// Function ID: 6525
// Name: transformMessagPoll
// Dependencies: [2173, 2]
// Exports: default

// Module 6524 (transformMessagPoll)
import _modDef2173 from "module_2173" /* 2173 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = { expiry: _modDef2173(expiry.expiry) };
  const merged = Object.assign(expiry);
  return obj;
};
