// Module ID: 5442
// Function ID: 5443
// Name: initCloneObject
// Dependencies: [545, 5443, 5444]

// Module 5442 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5443 */;
import overArg from "overArg" /* 5444 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
