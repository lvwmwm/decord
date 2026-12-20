// Module ID: 16370
// Function ID: 16371
// Dependencies: [16356]

// Module 16370
import _mod16356 from "module_16356" /* 16356 */;


export default (arg0, arg1) => {
  const tmp = _mod16356(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
