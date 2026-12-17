// Module ID: 16181
// Function ID: 16182
// Dependencies: [16173]

// Module 16181
import _mod16173 from "module_16173" /* 16173 */;


export default (str, arg1) => {
  const tmp = _mod16173;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
