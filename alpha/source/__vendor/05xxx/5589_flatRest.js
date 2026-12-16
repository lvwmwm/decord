// Module ID: 5589
// Function ID: 5590
// Name: flatRest
// Dependencies: [5590, 5594, 5596]

// Module 5589 (flatRest)
import shortOut from "shortOut" /* 5590 */;
import overRest from "overRest" /* 5594 */;
import flatten from "flatten" /* 5596 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
