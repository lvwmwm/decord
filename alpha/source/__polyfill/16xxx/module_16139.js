// Module ID: 16139
// Function ID: 16140
// Dependencies: [16132]

// Module 16139
import _mod16132 from "module_16132" /* 16132 */;


export default (arg0, arg1) => {
  const tmp = _mod16132(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
