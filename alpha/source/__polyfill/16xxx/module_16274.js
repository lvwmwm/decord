// Module ID: 16274
// Function ID: 16275
// Dependencies: [16263, 16238]

// Module 16274
import _mod16238 from "module_16238" /* 16238 */;
import module_16263 from "module_16263" /* 16263 */;

let _moduleResult = module_16263(_mod16238.document);
if (_moduleResult) {
  const _module1 = module_16263;
  _moduleResult = _module1(_mod16238.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16238.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
