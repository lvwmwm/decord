// Module ID: 8097
// Function ID: 8098
// Name: baseRest
// Dependencies: [5601, 5605, 549]

// Module 8097 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5601 */;
import overRest from "overRest" /* 5605 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
