// Module ID: 16045
// Function ID: 16046
// Dependencies: [16038]

// Module 16045
import _mod16038 from "module_16038" /* 16038 */;


export default (arg0, arg1) => {
  const tmp = _mod16038(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
