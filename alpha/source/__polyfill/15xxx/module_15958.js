// Module ID: 15958
// Function ID: 15959
// Dependencies: [15950]

// Module 15958
import _mod15950 from "module_15950" /* 15950 */;


export default (str, arg1) => {
  const tmp = _mod15950;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
