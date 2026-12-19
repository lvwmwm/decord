// Module ID: 5547
// Function ID: 5548
// Name: initCloneObject
// Dependencies: [545, 5548, 5549]

// Module 5547 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5548 */;
import overArg from "overArg" /* 5549 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
