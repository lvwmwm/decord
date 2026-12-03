// Module ID: 5435
// Function ID: 5436
// Name: flatRest
// Dependencies: [5436, 5440, 5442]

// Module 5435 (flatRest)
import shortOut from "shortOut" /* 5436 */;
import overRest from "overRest" /* 5440 */;
import flatten from "flatten" /* 5442 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
