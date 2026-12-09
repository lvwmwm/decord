// Module ID: 5482
// Function ID: 5483
// Name: getAllKeysIn
// Dependencies: [656, 5467, 5465]

// Module 5482 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5465 from "module_5465" /* 5465 */;
import keysIn from "keysIn" /* 5467 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5465);
};
