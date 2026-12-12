// Module ID: 5520
// Function ID: 5521
// Name: flatRest
// Dependencies: [5521, 5525, 5527]

// Module 5520 (flatRest)
import shortOut from "shortOut" /* 5521 */;
import overRest from "overRest" /* 5525 */;
import flatten from "flatten" /* 5527 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
