// Module ID: 15790
// Function ID: 15791
// Dependencies: [15782]

// Module 15790
import _mod15782 from "module_15782" /* 15782 */;


export default (str, arg1) => {
  const tmp = _mod15782;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
