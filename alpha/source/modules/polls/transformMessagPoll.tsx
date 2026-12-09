// Module ID: 6515
// Function ID: 6516
// Name: transformMessagPoll
// Dependencies: [2175, 2]
// Exports: default

// Module 6515 (transformMessagPoll)
import _modDef2175 from "module_2175" /* 2175 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = { expiry: _modDef2175(expiry.expiry) };
  const merged = Object.assign(expiry);
  return obj;
};
