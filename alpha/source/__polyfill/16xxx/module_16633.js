// Module ID: 16633
// Function ID: 16634
// Dependencies: [16619]

// Module 16633
import _mod16619 from "module_16619" /* 16619 */;


export default (arg0, arg1) => {
  const tmp = _mod16619(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
