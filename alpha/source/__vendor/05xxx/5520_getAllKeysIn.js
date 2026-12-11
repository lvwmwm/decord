// Module ID: 5520
// Function ID: 5521
// Name: getAllKeysIn
// Dependencies: [656, 5505, 5503]

// Module 5520 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5503 from "module_5503" /* 5503 */;
import keysIn from "keysIn" /* 5505 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5503);
};
