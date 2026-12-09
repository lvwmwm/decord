// Module ID: 5467
// Function ID: 5468
// Name: getAllKeysIn
// Dependencies: [656, 5452, 5450]

// Module 5467 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5450 from "module_5450" /* 5450 */;
import keysIn from "keysIn" /* 5452 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5450);
};
