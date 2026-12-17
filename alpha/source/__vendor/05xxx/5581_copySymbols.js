// Module ID: 5581
// Function ID: 5582
// Name: copySymbols
// Dependencies: [5574, 658]

// Module 5581 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5574 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
