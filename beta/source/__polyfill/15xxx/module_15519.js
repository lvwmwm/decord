// Module ID: 15519
// Function ID: 15520
// Dependencies: [15511]

// Module 15519
import _mod15511 from "module_15511" /* 15511 */;


export default (str, arg1) => {
  const tmp = _mod15511;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
