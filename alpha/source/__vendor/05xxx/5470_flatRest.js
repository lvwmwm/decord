// Module ID: 5470
// Function ID: 5471
// Name: flatRest
// Dependencies: [5471, 5475, 5477]

// Module 5470 (flatRest)
import shortOut from "shortOut" /* 5471 */;
import overRest from "overRest" /* 5475 */;
import flatten from "flatten" /* 5477 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
