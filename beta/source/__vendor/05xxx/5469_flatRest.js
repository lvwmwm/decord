// Module ID: 5469
// Function ID: 5470
// Name: flatRest
// Dependencies: [5470, 5474, 5476]

// Module 5469 (flatRest)
import shortOut from "shortOut" /* 5470 */;
import overRest from "overRest" /* 5474 */;
import flatten from "flatten" /* 5476 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
