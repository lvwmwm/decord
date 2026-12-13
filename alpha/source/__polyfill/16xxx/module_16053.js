// Module ID: 16053
// Function ID: 16054
// Dependencies: [16039]

// Module 16053
import _mod16039 from "module_16039" /* 16039 */;


export default (arg0, arg1) => {
  const tmp = _mod16039(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
