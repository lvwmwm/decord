// Module ID: 16057
// Function ID: 16058
// Dependencies: [16043]

// Module 16057
import _mod16043 from "module_16043" /* 16043 */;


export default (arg0, arg1) => {
  const tmp = _mod16043(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
