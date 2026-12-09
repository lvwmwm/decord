// Module ID: 5465
// Function ID: 5466
// Name: getAllKeysIn
// Dependencies: [656, 5450, 5448]

// Module 5465 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5448 from "module_5448" /* 5448 */;
import keysIn from "keysIn" /* 5450 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5448);
};
