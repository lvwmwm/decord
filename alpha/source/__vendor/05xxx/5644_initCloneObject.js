// Module ID: 5644
// Function ID: 5645
// Name: initCloneObject
// Dependencies: [545, 5645, 5646]

// Module 5644 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5645 */;
import overArg from "overArg" /* 5646 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
