// Module ID: 16018
// Function ID: 16019
// Dependencies: [16010]

// Module 16018
import _mod16010 from "module_16010" /* 16010 */;


export default (str, arg1) => {
  const tmp = _mod16010;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
