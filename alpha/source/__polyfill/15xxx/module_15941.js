// Module ID: 15941
// Function ID: 15942
// Dependencies: [15924]

// Module 15941
import _mod15924 from "module_15924" /* 15924 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15924(arg0, arg2);
  const tmp = new _mod15924(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
