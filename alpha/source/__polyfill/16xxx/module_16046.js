// Module ID: 16046
// Function ID: 16047
// Dependencies: [16039]

// Module 16046
import _mod16039 from "module_16039" /* 16039 */;


export default (arg0, arg1) => {
  const tmp = _mod16039(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
