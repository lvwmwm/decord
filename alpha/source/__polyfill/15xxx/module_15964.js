// Module ID: 15964
// Function ID: 15965
// Dependencies: [15950]

// Module 15964
import _mod15950 from "module_15950" /* 15950 */;


export default (arg0, arg1) => {
  const tmp = _mod15950(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
