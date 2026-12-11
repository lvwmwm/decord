// Module ID: 5493
// Function ID: 5494
// Name: initCloneObject
// Dependencies: [545, 5494, 5495]

// Module 5493 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5494 */;
import overArg from "overArg" /* 5495 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
