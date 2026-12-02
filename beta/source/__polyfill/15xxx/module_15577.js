// Module ID: 15577
// Function ID: 15578
// Dependencies: [15569]

// Module 15577
import _mod15569 from "module_15569" /* 15569 */;


export default (str, arg1) => {
  const tmp = _mod15569;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
