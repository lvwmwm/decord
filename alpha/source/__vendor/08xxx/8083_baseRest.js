// Module ID: 8083
// Function ID: 8084
// Name: baseRest
// Dependencies: [5596, 5600, 549]

// Module 8083 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5596 */;
import overRest from "overRest" /* 5600 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
