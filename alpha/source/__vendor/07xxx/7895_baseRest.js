// Module ID: 7895
// Function ID: 7896
// Name: baseRest
// Dependencies: [5436, 5440, 549]

// Module 7895 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5436 */;
import overRest from "overRest" /* 5440 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
