// Module ID: 16052
// Function ID: 16053
// Dependencies: [16038]

// Module 16052
import _mod16038 from "module_16038" /* 16038 */;


export default (arg0, arg1) => {
  const tmp = _mod16038(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
