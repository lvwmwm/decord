// Module ID: 5915
// Function ID: 5916
// Name: getAllKeysIn
// Dependencies: [656, 5900, 5898]

// Module 5915 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5898 from "module_5898" /* 5898 */;
import keysIn from "keysIn" /* 5900 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5898);
};
