// Module ID: 16662
// Function ID: 16663
// Dependencies: [16654]

// Module 16662
import _mod16654 from "module_16654" /* 16654 */;


export default (str, arg1) => {
  const tmp = _mod16654;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
