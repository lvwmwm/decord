// Module ID: 15919
// Function ID: 15920
// Dependencies: [15911]

// Module 15919
import _mod15911 from "module_15911" /* 15911 */;


export default (str, arg1) => {
  const tmp = _mod15911;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
