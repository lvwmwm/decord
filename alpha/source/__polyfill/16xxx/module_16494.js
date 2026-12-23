// Module ID: 16494
// Function ID: 16495
// Dependencies: [16486]

// Module 16494
import _mod16486 from "module_16486" /* 16486 */;


export default (str, arg1) => {
  const tmp = _mod16486;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
