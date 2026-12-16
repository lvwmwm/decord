// Module ID: 5587
// Function ID: 5588
// Name: getAllKeysIn
// Dependencies: [656, 5572, 5570]

// Module 5587 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5570 from "module_5570" /* 5570 */;
import keysIn from "keysIn" /* 5572 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5570);
};
