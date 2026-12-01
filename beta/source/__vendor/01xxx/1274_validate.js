// Module ID: 1274
// Function ID: 1275
// Name: validate
// Dependencies: [1275]
// Exports: default

// Module 1274 (validate)
import _modDef1275 from "module_1275" /* 1275 */;


export default function validate(str) {
  let isMatch = typeof str === "string";
  if (typeof str === "string") {
    const obj = _modDef1275;
    isMatch = obj.test(str);
  }
  return isMatch;
};
