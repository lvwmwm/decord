// Module ID: 5497
// Function ID: 5498
// Name: initCloneObject
// Dependencies: [545, 5498, 5499]

// Module 5497 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5498 */;
import overArg from "overArg" /* 5499 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
