// Module ID: 15525
// Function ID: 15526
// Dependencies: [15511]

// Module 15525
import _mod15511 from "module_15511" /* 15511 */;


export default (arg0, arg1) => {
  const tmp = _mod15511(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
