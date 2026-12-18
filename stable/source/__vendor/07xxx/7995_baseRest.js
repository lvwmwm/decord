// Module ID: 7995
// Function ID: 7996
// Name: baseRest
// Dependencies: [5521, 5525, 549]

// Module 7995 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5521 */;
import overRest from "overRest" /* 5525 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
