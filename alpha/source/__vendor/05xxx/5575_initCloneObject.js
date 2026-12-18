// Module ID: 5575
// Function ID: 5576
// Name: initCloneObject
// Dependencies: [545, 5576, 5577]

// Module 5575 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5576 */;
import overArg from "overArg" /* 5577 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
