// Module ID: 7949
// Function ID: 7950
// Name: baseRest
// Dependencies: [5485, 5489, 549]

// Module 7949 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5485 */;
import overRest from "overRest" /* 5489 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
