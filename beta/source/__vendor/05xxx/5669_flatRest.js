// Module ID: 5669
// Function ID: 5670
// Name: flatRest
// Dependencies: [5670, 5674, 5676]

// Module 5669 (flatRest)
import shortOut from "shortOut" /* 5670 */;
import overRest from "overRest" /* 5674 */;
import flatten from "flatten" /* 5676 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
