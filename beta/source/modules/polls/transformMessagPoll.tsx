// Module ID: 6834
// Function ID: 6835
// Name: transformMessagPoll
// Dependencies: [2170, 2]
// Exports: default

// Module 6834 (transformMessagPoll)
import _modDef2170 from "module_2170" /* 2170 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = { expiry: _modDef2170(expiry.expiry) };
  const merged = Object.assign(expiry);
  return obj;
};
