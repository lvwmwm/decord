// Module ID: 5670
// Function ID: 5671
// Name: getAllKeysIn
// Dependencies: [656, 5655, 5653]

// Module 5670 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5653 from "module_5653" /* 5653 */;
import keysIn from "keysIn" /* 5655 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5653);
};
