// Module ID: 16175
// Function ID: 16176
// Dependencies: [16164]

// Module 16175
import _mod16164 from "module_16164" /* 16164 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16164(arg0, arg2);
  const tmp = new _mod16164(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
