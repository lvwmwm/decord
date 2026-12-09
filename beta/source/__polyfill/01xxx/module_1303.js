// Module ID: 1303
// Function ID: 1304
// Dependencies: [1304, 1305, 1307]

// Module 1303
import _mod1304 from "module_1304" /* 1304 */;
import _mod1305 from "module_1305" /* 1305 */;
import _mod1307 from "module_1307" /* 1307 */;

let getProto;
if (_mod1304) {
  getProto = function getProto(arg0) {
    return _mod1304(arg0);
  };
} else if (_mod1305) {
  getProto = function getProto(obj) {
    const tmp = obj;
    if (tmp) {
      return _mod1305(obj);
    }
    const typeError = new TypeError("getProto: not an object");
    throw typeError;
  };
} else {
  getProto = null;
  if (_mod1307) {
    getProto = function getProto(arg0) {
      return _mod1307(arg0);
    };
  }
}

export default getProto;
