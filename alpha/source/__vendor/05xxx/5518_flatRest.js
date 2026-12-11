// Module ID: 5518
// Function ID: 5519
// Name: flatRest
// Dependencies: [5519, 5523, 5525]

// Module 5518 (flatRest)
import shortOut from "shortOut" /* 5519 */;
import overRest from "overRest" /* 5523 */;
import flatten from "flatten" /* 5525 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
