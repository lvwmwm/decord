// Module ID: 5558
// Function ID: 5559
// Name: copySymbols
// Dependencies: [5551, 658]

// Module 5558 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5551 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
