// Module ID: 1277
// Function ID: 1278
// Name: validate
// Dependencies: [1278]
// Exports: default

// Module 1277 (validate)
import _modDef1278 from "module_1278" /* 1278 */;


export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    const obj = _modDef1278;
    isMatch = obj.test(str);
  }
  return isMatch;
};
