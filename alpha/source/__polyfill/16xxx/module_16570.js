// Module ID: 16570
// Function ID: 16571
// Dependencies: [16556]

// Module 16570
import _mod16556 from "module_16556" /* 16556 */;


export default (arg0, arg1) => {
  const tmp = _mod16556(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
