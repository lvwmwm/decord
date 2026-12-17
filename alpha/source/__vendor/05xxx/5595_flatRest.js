// Module ID: 5595
// Function ID: 5596
// Name: flatRest
// Dependencies: [5596, 5600, 5602]

// Module 5595 (flatRest)
import shortOut from "shortOut" /* 5596 */;
import overRest from "overRest" /* 5600 */;
import flatten from "flatten" /* 5602 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
