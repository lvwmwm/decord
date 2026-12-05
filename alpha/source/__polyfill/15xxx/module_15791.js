// Module ID: 15791
// Function ID: 15792
// Dependencies: [15783]

// Module 15791
import _mod15783 from "module_15783" /* 15783 */;


export default (str, arg1) => {
  const tmp = _mod15783;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
