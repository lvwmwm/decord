// Module ID: 8067
// Function ID: 8068
// Name: baseRest
// Dependencies: [5590, 5594, 549]

// Module 8067 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5590 */;
import overRest from "overRest" /* 5594 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
