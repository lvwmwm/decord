// Module ID: 5453
// Function ID: 5454
// Name: copySymbols
// Dependencies: [5446, 658]

// Module 5453 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5446 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
