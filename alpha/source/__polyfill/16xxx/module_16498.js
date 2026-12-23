// Module ID: 16498
// Function ID: 16499
// Dependencies: [16484]

// Module 16498
import _mod16484 from "module_16484" /* 16484 */;


export default (arg0, arg1) => {
  const tmp = _mod16484(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
