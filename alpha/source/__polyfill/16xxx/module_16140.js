// Module ID: 16140
// Function ID: 16141
// Dependencies: [16132]

// Module 16140
import _mod16132 from "module_16132" /* 16132 */;


export default (str, arg1) => {
  const tmp = _mod16132;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
