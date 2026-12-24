// Module ID: 16504
// Function ID: 16505
// Dependencies: [16496]

// Module 16504
import _mod16496 from "module_16496" /* 16496 */;


export default (str, arg1) => {
  const tmp = _mod16496;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
