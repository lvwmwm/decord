// Module ID: 15931
// Function ID: 15932
// Dependencies: [15923]

// Module 15931
import _mod15923 from "module_15923" /* 15923 */;


export default (str, arg1) => {
  const tmp = _mod15923;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
