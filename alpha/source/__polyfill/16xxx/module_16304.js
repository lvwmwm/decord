// Module ID: 16304
// Function ID: 16305
// Dependencies: [16296]

// Module 16304
import _mod16296 from "module_16296" /* 16296 */;


export default (str, arg1) => {
  const tmp = _mod16296;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
