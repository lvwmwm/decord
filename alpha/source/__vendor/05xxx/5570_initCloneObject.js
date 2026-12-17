// Module ID: 5570
// Function ID: 5571
// Name: initCloneObject
// Dependencies: [545, 5571, 5572]

// Module 5570 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5571 */;
import overArg from "overArg" /* 5572 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
