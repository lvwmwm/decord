// Module ID: 5467
// Function ID: 5468
// Name: flatRest
// Dependencies: [5468, 5472, 5474]

// Module 5467 (flatRest)
import shortOut from "shortOut" /* 5468 */;
import overRest from "overRest" /* 5472 */;
import flatten from "flatten" /* 5474 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
