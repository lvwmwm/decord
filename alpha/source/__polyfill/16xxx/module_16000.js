// Module ID: 16000
// Function ID: 16001
// Dependencies: [15992]

// Module 16000
import _mod15992 from "module_15992" /* 15992 */;


export default (str, arg1) => {
  const tmp = _mod15992;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
