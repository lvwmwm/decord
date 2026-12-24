// Module ID: 16492
// Function ID: 16493
// Dependencies: [16484]

// Module 16492
import _mod16484 from "module_16484" /* 16484 */;


export default (str, arg1) => {
  const tmp = _mod16484;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
