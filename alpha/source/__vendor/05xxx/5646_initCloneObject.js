// Module ID: 5646
// Function ID: 5647
// Name: initCloneObject
// Dependencies: [545, 5647, 5648]

// Module 5646 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5647 */;
import overArg from "overArg" /* 5648 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
