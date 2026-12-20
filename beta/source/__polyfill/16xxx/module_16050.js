// Module ID: 16050
// Function ID: 16051
// Dependencies: [16043]

// Module 16050
import _mod16043 from "module_16043" /* 16043 */;


export default (arg0, arg1) => {
  const tmp = _mod16043(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
