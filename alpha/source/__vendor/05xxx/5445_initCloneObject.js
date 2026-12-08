// Module ID: 5445
// Function ID: 5446
// Name: initCloneObject
// Dependencies: [545, 5446, 5447]

// Module 5445 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5446 */;
import overArg from "overArg" /* 5447 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
