// Module ID: 6500
// Function ID: 6501
// Name: transformMessagPoll
// Dependencies: [2174, 2]
// Exports: default

// Module 6500 (transformMessagPoll)
import _modDef2174 from "module_2174" /* 2174 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = { expiry: _modDef2174(expiry.expiry) };
  const merged = Object.assign(expiry);
  return obj;
};
