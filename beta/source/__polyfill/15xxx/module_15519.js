// Module ID: 15519
// Function ID: 15520
// Dependencies: [15512]

// Module 15519
import _mod15512 from "module_15512" /* 15512 */;


export default (arg0, arg1) => {
  const tmp = _mod15512(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
