// Module ID: 7990
// Function ID: 7991
// Name: baseRest
// Dependencies: [5523, 5527, 549]

// Module 7990 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5523 */;
import overRest from "overRest" /* 5527 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
