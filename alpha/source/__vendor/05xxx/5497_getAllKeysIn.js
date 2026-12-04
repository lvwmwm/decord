// Module ID: 5497
// Function ID: 5498
// Name: getAllKeysIn
// Dependencies: [656, 5482, 5480]

// Module 5497 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5480 from "module_5480" /* 5480 */;
import keysIn from "keysIn" /* 5482 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5480);
};
