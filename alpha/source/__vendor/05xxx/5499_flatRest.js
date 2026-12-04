// Module ID: 5499
// Function ID: 5500
// Name: flatRest
// Dependencies: [5500, 5504, 5506]

// Module 5499 (flatRest)
import shortOut from "shortOut" /* 5500 */;
import overRest from "overRest" /* 5504 */;
import flatten from "flatten" /* 5506 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
