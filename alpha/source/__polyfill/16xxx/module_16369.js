// Module ID: 16369
// Function ID: 16370
// Dependencies: [16361]

// Module 16369
import _mod16361 from "module_16361" /* 16361 */;


export default (str, arg1) => {
  const tmp = _mod16361;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
