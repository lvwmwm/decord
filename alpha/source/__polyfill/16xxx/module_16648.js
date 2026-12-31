// Module ID: 16648
// Function ID: 16649
// Dependencies: [16640]

// Module 16648
import _mod16640 from "module_16640" /* 16640 */;


export default (str, arg1) => {
  const tmp = _mod16640;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
