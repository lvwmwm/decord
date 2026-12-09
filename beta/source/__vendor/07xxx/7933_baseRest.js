// Module ID: 7933
// Function ID: 7934
// Name: baseRest
// Dependencies: [5470, 5474, 549]

// Module 7933 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5470 */;
import overRest from "overRest" /* 5474 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
