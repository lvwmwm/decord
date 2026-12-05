// Module ID: 7961
// Function ID: 7962
// Name: baseRest
// Dependencies: [5500, 5504, 549]

// Module 7961 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5500 */;
import overRest from "overRest" /* 5504 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
