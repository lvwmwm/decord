// Module ID: 16047
// Function ID: 16048
// Dependencies: [16039]

// Module 16047
import _mod16039 from "module_16039" /* 16039 */;


export default (str, arg1) => {
  const tmp = _mod16039;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
