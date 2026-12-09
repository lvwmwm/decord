// Module ID: 15917
// Function ID: 15918
// Dependencies: [15909]

// Module 15917
import _mod15909 from "module_15909" /* 15909 */;


export default (str, arg1) => {
  const tmp = _mod15909;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
