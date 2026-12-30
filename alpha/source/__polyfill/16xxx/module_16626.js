// Module ID: 16626
// Function ID: 16627
// Dependencies: [16619]

// Module 16626
import _mod16619 from "module_16619" /* 16619 */;


export default (arg0, arg1) => {
  const tmp = _mod16619(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
