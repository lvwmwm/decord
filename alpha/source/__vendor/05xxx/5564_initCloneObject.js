// Module ID: 5564
// Function ID: 5565
// Name: initCloneObject
// Dependencies: [545, 5565, 5566]

// Module 5564 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5565 */;
import overArg from "overArg" /* 5566 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
