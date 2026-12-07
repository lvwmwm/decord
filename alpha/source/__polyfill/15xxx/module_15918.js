// Module ID: 15918
// Function ID: 15919
// Dependencies: [15910]

// Module 15918
import _mod15910 from "module_15910" /* 15910 */;


export default (str, arg1) => {
  const tmp = _mod15910;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
