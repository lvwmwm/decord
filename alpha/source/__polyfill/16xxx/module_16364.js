// Module ID: 16364
// Function ID: 16365
// Dependencies: [16356]

// Module 16364
import _mod16356 from "module_16356" /* 16356 */;


export default (str, arg1) => {
  const tmp = _mod16356;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
