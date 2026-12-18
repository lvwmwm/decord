// Module ID: 5598
// Function ID: 5599
// Name: getAllKeysIn
// Dependencies: [656, 5583, 5581]

// Module 5598 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5581 from "module_5581" /* 5581 */;
import keysIn from "keysIn" /* 5583 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5581);
};
