// Module ID: 5410
// Function ID: 5411
// Name: initCloneObject
// Dependencies: [545, 5411, 5412]

// Module 5410 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5411 */;
import overArg from "overArg" /* 5412 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
