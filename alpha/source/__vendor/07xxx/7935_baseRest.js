// Module ID: 7935
// Function ID: 7936
// Name: baseRest
// Dependencies: [5471, 5475, 549]

// Module 7935 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5471 */;
import overRest from "overRest" /* 5475 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
