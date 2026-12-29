// Module ID: 5647
// Function ID: 5648
// Name: initCloneObject
// Dependencies: [545, 5648, 5649]

// Module 5647 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5648 */;
import overArg from "overArg" /* 5649 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
