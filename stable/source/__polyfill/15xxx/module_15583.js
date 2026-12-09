// Module ID: 15583
// Function ID: 15584
// Dependencies: [15569]

// Module 15583
import _mod15569 from "module_15569" /* 15569 */;


export default (arg0, arg1) => {
  const tmp = _mod15569(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
