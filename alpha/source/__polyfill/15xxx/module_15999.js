// Module ID: 15999
// Function ID: 16000
// Dependencies: [15992]

// Module 15999
import _mod15992 from "module_15992" /* 15992 */;


export default (arg0, arg1) => {
  const tmp = _mod15992(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
