// Module ID: 5671
// Function ID: 5672
// Name: flatRest
// Dependencies: [5672, 5676, 5678]

// Module 5671 (flatRest)
import shortOut from "shortOut" /* 5672 */;
import overRest from "overRest" /* 5676 */;
import flatten from "flatten" /* 5678 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
