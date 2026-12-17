// Module ID: 5593
// Function ID: 5594
// Name: getAllKeysIn
// Dependencies: [656, 5578, 5576]

// Module 5593 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5576 from "module_5576" /* 5576 */;
import keysIn from "keysIn" /* 5578 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5576);
};
