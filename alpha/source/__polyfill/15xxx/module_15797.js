// Module ID: 15797
// Function ID: 15798
// Dependencies: [15783]

// Module 15797
import _mod15783 from "module_15783" /* 15783 */;


export default (arg0, arg1) => {
  const tmp = _mod15783(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
