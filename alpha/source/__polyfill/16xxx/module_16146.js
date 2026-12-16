// Module ID: 16146
// Function ID: 16147
// Dependencies: [16132]

// Module 16146
import _mod16132 from "module_16132" /* 16132 */;


export default (arg0, arg1) => {
  const tmp = _mod16132(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
