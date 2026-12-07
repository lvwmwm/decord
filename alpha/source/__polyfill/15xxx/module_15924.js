// Module ID: 15924
// Function ID: 15925
// Dependencies: [15910]

// Module 15924
import _mod15910 from "module_15910" /* 15910 */;


export default (arg0, arg1) => {
  const tmp = _mod15910(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
