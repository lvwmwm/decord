// Module ID: 15722
// Function ID: 15723
// Dependencies: [15714]

// Module 15722
import _mod15714 from "module_15714" /* 15714 */;


export default (str, arg1) => {
  const tmp = _mod15714;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
