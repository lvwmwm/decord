// Module ID: 16142
// Function ID: 16143
// Dependencies: [16134]

// Module 16142
import _mod16134 from "module_16134" /* 16134 */;


export default (str, arg1) => {
  const tmp = _mod16134;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
