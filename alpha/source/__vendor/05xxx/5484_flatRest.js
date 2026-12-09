// Module ID: 5484
// Function ID: 5485
// Name: flatRest
// Dependencies: [5485, 5489, 5491]

// Module 5484 (flatRest)
import shortOut from "shortOut" /* 5485 */;
import overRest from "overRest" /* 5489 */;
import flatten from "flatten" /* 5491 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
