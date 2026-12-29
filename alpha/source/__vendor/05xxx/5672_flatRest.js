// Module ID: 5672
// Function ID: 5673
// Name: flatRest
// Dependencies: [5673, 5677, 5679]

// Module 5672 (flatRest)
import shortOut from "shortOut" /* 5673 */;
import overRest from "overRest" /* 5677 */;
import flatten from "flatten" /* 5679 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
