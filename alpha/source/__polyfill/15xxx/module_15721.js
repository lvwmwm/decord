// Module ID: 15721
// Function ID: 15722
// Dependencies: [15714]

// Module 15721
import _mod15714 from "module_15714" /* 15714 */;


export default (arg0, arg1) => {
  const tmp = _mod15714(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
