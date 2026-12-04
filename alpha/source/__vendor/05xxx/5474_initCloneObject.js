// Module ID: 5474
// Function ID: 5475
// Name: initCloneObject
// Dependencies: [545, 5475, 5476]

// Module 5474 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5475 */;
import overArg from "overArg" /* 5476 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
