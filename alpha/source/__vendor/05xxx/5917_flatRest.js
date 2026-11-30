// Module ID: 5917
// Function ID: 5918
// Name: flatRest
// Dependencies: [5918, 5922, 5924]

// Module 5917 (flatRest)
import shortOut from "shortOut" /* 5918 */;
import overRest from "overRest" /* 5922 */;
import flatten from "flatten" /* 5924 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
