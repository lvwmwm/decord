// Module ID: 5456
// Function ID: 5457
// Name: copySymbols
// Dependencies: [5449, 658]

// Module 5456 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5449 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
