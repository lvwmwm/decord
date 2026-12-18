// Module ID: 5600
// Function ID: 5601
// Name: flatRest
// Dependencies: [5601, 5605, 5607]

// Module 5600 (flatRest)
import shortOut from "shortOut" /* 5601 */;
import overRest from "overRest" /* 5605 */;
import flatten from "flatten" /* 5607 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
