// Module ID: 16510
// Function ID: 16511
// Dependencies: [16496]

// Module 16510
import _mod16496 from "module_16496" /* 16496 */;


export default (arg0, arg1) => {
  const tmp = _mod16496(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
