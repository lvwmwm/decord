// Module ID: 5444
// Function ID: 5445
// Name: initCloneObject
// Dependencies: [545, 5445, 5446]

// Module 5444 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5445 */;
import overArg from "overArg" /* 5446 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
