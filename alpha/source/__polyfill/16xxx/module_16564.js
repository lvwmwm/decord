// Module ID: 16564
// Function ID: 16565
// Dependencies: [16556]

// Module 16564
import _mod16556 from "module_16556" /* 16556 */;


export default (str, arg1) => {
  const tmp = _mod16556;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
