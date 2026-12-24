// Module ID: 8171
// Function ID: 8172
// Name: baseRest
// Dependencies: [5672, 5676, 549]

// Module 8171 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5672 */;
import overRest from "overRest" /* 5676 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
