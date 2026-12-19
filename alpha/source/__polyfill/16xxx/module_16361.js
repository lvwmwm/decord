// Module ID: 16361
// Function ID: 16362
// Dependencies: [16353]

// Module 16361
import _mod16353 from "module_16353" /* 16353 */;


export default (str, arg1) => {
  const tmp = _mod16353;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
