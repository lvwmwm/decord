// Module ID: 6715
// Function ID: 6716
// Name: transformMessagPoll
// Dependencies: [2178, 2]
// Exports: default

// Module 6715 (transformMessagPoll)
import _modDef2178 from "module_2178" /* 2178 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = { expiry: _modDef2178(expiry.expiry) };
  const merged = Object.assign(expiry);
  return obj;
};
