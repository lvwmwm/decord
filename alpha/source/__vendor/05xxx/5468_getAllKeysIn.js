// Module ID: 5468
// Function ID: 5469
// Name: getAllKeysIn
// Dependencies: [656, 5453, 5451]

// Module 5468 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5451 from "module_5451" /* 5451 */;
import keysIn from "keysIn" /* 5453 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5451);
};
