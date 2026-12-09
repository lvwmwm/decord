// Module ID: 5470
// Function ID: 5471
// Name: copySymbols
// Dependencies: [5463, 658]

// Module 5470 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5463 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
