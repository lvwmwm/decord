// Module ID: 16505
// Function ID: 16506
// Dependencies: [16497]

// Module 16505
import _mod16497 from "module_16497" /* 16497 */;


export default (str, arg1) => {
  const tmp = _mod16497;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
