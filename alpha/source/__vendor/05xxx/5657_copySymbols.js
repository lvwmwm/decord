// Module ID: 5657
// Function ID: 5658
// Name: copySymbols
// Dependencies: [5650, 658]

// Module 5657 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5650 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
