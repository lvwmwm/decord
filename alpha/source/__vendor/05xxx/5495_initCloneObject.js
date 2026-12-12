// Module ID: 5495
// Function ID: 5496
// Name: initCloneObject
// Dependencies: [545, 5496, 5497]

// Module 5495 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5496 */;
import overArg from "overArg" /* 5497 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
