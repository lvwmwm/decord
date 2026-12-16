// Module ID: 16386
// Function ID: 16387
// Dependencies: [16387]

// Module 16386
import _mod16387 from "module_16387" /* 16387 */;


export default (obj) => {
  let tmp2;
  if (typeof obj === "object") {
    tmp2 = null !== obj;
  } else {
    tmp2 = _mod16387(obj);
  }
  return tmp2;
};
