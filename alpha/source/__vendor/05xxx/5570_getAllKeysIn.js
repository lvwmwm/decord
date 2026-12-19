// Module ID: 5570
// Function ID: 5571
// Name: getAllKeysIn
// Dependencies: [656, 5555, 5553]

// Module 5570 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5553 from "module_5553" /* 5553 */;
import keysIn from "keysIn" /* 5555 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5553);
};
