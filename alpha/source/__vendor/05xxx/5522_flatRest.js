// Module ID: 5522
// Function ID: 5523
// Name: flatRest
// Dependencies: [5523, 5527, 5529]

// Module 5522 (flatRest)
import shortOut from "shortOut" /* 5523 */;
import overRest from "overRest" /* 5527 */;
import flatten from "flatten" /* 5529 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
