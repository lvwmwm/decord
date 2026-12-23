// Module ID: 5655
// Function ID: 5656
// Name: copySymbols
// Dependencies: [5648, 658]

// Module 5655 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5648 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
