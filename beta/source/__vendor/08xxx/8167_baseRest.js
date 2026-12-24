// Module ID: 8167
// Function ID: 8168
// Name: baseRest
// Dependencies: [5670, 5674, 549]

// Module 8167 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5670 */;
import overRest from "overRest" /* 5674 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
