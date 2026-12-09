// Module ID: 15925
// Function ID: 15926
// Dependencies: [15911]

// Module 15925
import _mod15911 from "module_15911" /* 15911 */;


export default (arg0, arg1) => {
  const tmp = _mod15911(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
