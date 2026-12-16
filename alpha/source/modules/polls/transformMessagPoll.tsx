// Module ID: 6622
// Function ID: 6623
// Name: transformMessagPoll
// Dependencies: [2176, 2]
// Exports: default

// Module 6622 (transformMessagPoll)
import _modDef2176 from "module_2176" /* 2176 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = { expiry: _modDef2176(expiry.expiry) };
  const merged = Object.assign(expiry);
  return obj;
};
