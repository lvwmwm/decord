// Module ID: 5506
// Function ID: 5507
// Name: copySymbols
// Dependencies: [5499, 658]

// Module 5506 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5499 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
