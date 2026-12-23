// Module ID: 5667
// Function ID: 5668
// Name: getAllKeysIn
// Dependencies: [656, 5652, 5650]

// Module 5667 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5650 from "module_5650" /* 5650 */;
import keysIn from "keysIn" /* 5652 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5650);
};
