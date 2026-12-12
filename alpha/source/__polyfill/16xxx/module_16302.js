// Module ID: 16302
// Function ID: 16303
// Dependencies: [16291, 16266]

// Module 16302
import _mod16266 from "module_16266" /* 16266 */;
import module_16291 from "module_16291" /* 16291 */;

let _moduleResult = module_16291(_mod16266.document);
if (_moduleResult) {
  const _module1 = module_16291;
  _moduleResult = _module1(_mod16266.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16266.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
