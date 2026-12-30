// Module ID: 16627
// Function ID: 16628
// Dependencies: [16619]

// Module 16627
import _mod16619 from "module_16619" /* 16619 */;


export default (str, arg1) => {
  const tmp = _mod16619;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
