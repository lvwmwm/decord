// Module ID: 5433
// Function ID: 5434
// Name: getAllKeysIn
// Dependencies: [656, 5418, 5416]

// Module 5433 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5416 from "module_5416" /* 5416 */;
import keysIn from "keysIn" /* 5418 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5416);
};
