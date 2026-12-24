// Module ID: 1305
// Function ID: 1306
// Dependencies: [1306, 1307, 1309]

// Module 1305
import _mod1306 from "module_1306" /* 1306 */;
import _mod1307 from "module_1307" /* 1307 */;
import _mod1309 from "module_1309" /* 1309 */;

let getProto;
if (_mod1306) {
  getProto = function getProto(arg0) {
    return _mod1306(arg0);
  };
} else if (_mod1307) {
  getProto = function getProto(obj) {
    const tmp = obj;
    if (tmp) {
      return _mod1307(obj);
    }
    const typeError = new TypeError("getProto: not an object");
    throw typeError;
  };
} else {
  getProto = null;
  if (_mod1309) {
    getProto = function getProto(arg0) {
      return _mod1309(arg0);
    };
  }
}

export default getProto;
