// Module ID: 5518
// Function ID: 5519
// Name: getAllKeysIn
// Dependencies: [656, 5503, 5501]

// Module 5518 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5501 from "module_5501" /* 5501 */;
import keysIn from "keysIn" /* 5503 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5501);
};
