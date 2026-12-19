// Module ID: 8069
// Function ID: 8070
// Name: baseRest
// Dependencies: [5573, 5577, 549]

// Module 8069 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5573 */;
import overRest from "overRest" /* 5577 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
