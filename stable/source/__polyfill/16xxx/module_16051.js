// Module ID: 16051
// Function ID: 16052
// Dependencies: [16043]

// Module 16051
import _mod16043 from "module_16043" /* 16043 */;


export default (str, arg1) => {
  const tmp = _mod16043;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
