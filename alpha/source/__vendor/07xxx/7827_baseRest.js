// Module ID: 7827
// Function ID: 7828
// Name: baseRest
// Dependencies: [5918, 5922, 549]

// Module 7827 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5918 */;
import overRest from "overRest" /* 5922 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
