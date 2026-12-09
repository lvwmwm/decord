// Module ID: 15923
// Function ID: 15924
// Dependencies: [15909]

// Module 15923
import _mod15909 from "module_15909" /* 15909 */;


export default (arg0, arg1) => {
  const tmp = _mod15909(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
