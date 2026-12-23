// Module ID: 5669
// Function ID: 5670
// Name: getAllKeysIn
// Dependencies: [656, 5654, 5652]

// Module 5669 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5652 from "module_5652" /* 5652 */;
import keysIn from "keysIn" /* 5654 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5652);
};
