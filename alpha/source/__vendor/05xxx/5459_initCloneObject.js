// Module ID: 5459
// Function ID: 5460
// Name: initCloneObject
// Dependencies: [545, 5460, 5461]

// Module 5459 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5460 */;
import overArg from "overArg" /* 5461 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
