// Module ID: 15520
// Function ID: 15521
// Dependencies: [15512]

// Module 15520
import _mod15512 from "module_15512" /* 15512 */;


export default (str, arg1) => {
  const tmp = _mod15512;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
