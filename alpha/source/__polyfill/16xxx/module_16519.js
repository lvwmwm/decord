// Module ID: 16519
// Function ID: 16520
// Dependencies: [16505]

// Module 16519
import _mod16505 from "module_16505" /* 16505 */;


export default (arg0, arg1) => {
  const tmp = _mod16505(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
