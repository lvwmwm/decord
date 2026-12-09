// Module ID: 7931
// Function ID: 7932
// Name: baseRest
// Dependencies: [5468, 5472, 549]

// Module 7931 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5468 */;
import overRest from "overRest" /* 5472 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
