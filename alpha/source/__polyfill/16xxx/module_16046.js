// Module ID: 16046
// Function ID: 16047
// Dependencies: [16038]

// Module 16046
import _mod16038 from "module_16038" /* 16038 */;


export default (str, arg1) => {
  const tmp = _mod16038;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
