// Module ID: 15800
// Function ID: 15801
// Dependencies: [15783]

// Module 15800
import _mod15783 from "module_15783" /* 15783 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15783(arg0, arg2);
  const tmp = new _mod15783(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
