// Module ID: 5892
// Function ID: 5893
// Name: initCloneObject
// Dependencies: [545, 5893, 5894]

// Module 5892 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5893 */;
import overArg from "overArg" /* 5894 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
