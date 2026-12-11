// Module ID: 7985
// Function ID: 7986
// Name: baseRest
// Dependencies: [5519, 5523, 549]

// Module 7985 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5519 */;
import overRest from "overRest" /* 5523 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
