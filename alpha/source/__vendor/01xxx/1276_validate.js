// Module ID: 1276
// Function ID: 1277
// Name: validate
// Dependencies: [1277]
// Exports: default

// Module 1276 (validate)
import _modDef1277 from "module_1277" /* 1277 */;


export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    const obj = _modDef1277;
    isMatch = obj.test(str);
  }
  return isMatch;
};
