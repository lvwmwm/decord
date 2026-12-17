// Module ID: 16180
// Function ID: 16181
// Dependencies: [16173]

// Module 16180
import _mod16173 from "module_16173" /* 16173 */;


export default (arg0, arg1) => {
  const tmp = _mod16173(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
