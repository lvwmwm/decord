// Module ID: 15790
// Function ID: 15791
// Dependencies: [15783]

// Module 15790
import _mod15783 from "module_15783" /* 15783 */;


export default (arg0, arg1) => {
  const tmp = _mod15783(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
