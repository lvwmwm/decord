// Module ID: 15526
// Function ID: 15527
// Dependencies: [15512]

// Module 15526
import _mod15512 from "module_15512" /* 15512 */;


export default (arg0, arg1) => {
  const tmp = _mod15512(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
