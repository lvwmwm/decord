// Module ID: 16513
// Function ID: 16514
// Dependencies: [16505]

// Module 16513
import _mod16505 from "module_16505" /* 16505 */;


export default (str, arg1) => {
  const tmp = _mod16505;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
