// Module ID: 5455
// Function ID: 5456
// Name: copySymbols
// Dependencies: [5448, 658]

// Module 5455 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5448 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
