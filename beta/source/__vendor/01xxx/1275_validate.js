// Module ID: 1275
// Function ID: 1276
// Name: validate
// Dependencies: [1276]
// Exports: default

// Module 1275 (validate)
import _modDef1276 from "module_1276" /* 1276 */;


export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    const obj = _modDef1276;
    isMatch = obj.test(str);
  }
  return isMatch;
};
