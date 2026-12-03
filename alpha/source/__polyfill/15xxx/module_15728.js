// Module ID: 15728
// Function ID: 15729
// Dependencies: [15714]

// Module 15728
import _mod15714 from "module_15714" /* 15714 */;


export default (arg0, arg1) => {
  const tmp = _mod15714(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
