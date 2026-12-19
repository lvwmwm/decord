// Module ID: 16371
// Function ID: 16372
// Dependencies: [16354]

// Module 16371
import _mod16354 from "module_16354" /* 16354 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16354(arg0, arg2);
  const tmp = new _mod16354(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
