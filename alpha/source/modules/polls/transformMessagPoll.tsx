// Module ID: 6619
// Function ID: 6620
// Name: transformMessagPoll
// Dependencies: [2177, 2]
// Exports: default

// Module 6619 (transformMessagPoll)
import _modDef2177 from "module_2177" /* 2177 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = { expiry: _modDef2177(expiry.expiry) };
  const merged = Object.assign(expiry);
  return obj;
};
