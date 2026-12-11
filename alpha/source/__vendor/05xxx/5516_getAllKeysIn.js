// Module ID: 5516
// Function ID: 5517
// Name: getAllKeysIn
// Dependencies: [656, 5501, 5499]

// Module 5516 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5499 from "module_5499" /* 5499 */;
import keysIn from "keysIn" /* 5501 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5499);
};
