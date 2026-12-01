// Module ID: 15776
// Function ID: 15777
// Dependencies: [15765, 15740]

// Module 15776
import _mod15740 from "module_15740" /* 15740 */;
import module_15765 from "module_15765" /* 15765 */;

let _moduleResult = module_15765(_mod15740.document);
if (_moduleResult) {
  const _module1 = module_15765;
  _moduleResult = _module1(_mod15740.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod15740.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
