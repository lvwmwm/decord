// Module ID: 5572
// Function ID: 5573
// Name: flatRest
// Dependencies: [5573, 5577, 5579]

// Module 5572 (flatRest)
import shortOut from "shortOut" /* 5573 */;
import overRest from "overRest" /* 5577 */;
import flatten from "flatten" /* 5579 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
