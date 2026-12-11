// Module ID: 5508
// Function ID: 5509
// Name: copySymbols
// Dependencies: [5501, 658]

// Module 5508 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5501 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
