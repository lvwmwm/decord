// Module ID: 16668
// Function ID: 16669
// Dependencies: [16654]

// Module 16668
import _mod16654 from "module_16654" /* 16654 */;


export default (arg0, arg1) => {
  const tmp = _mod16654(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
