// Module ID: 15834
// Function ID: 15835
// Dependencies: [15823, 15798]

// Module 15834
import _mod15798 from "module_15798" /* 15798 */;
import module_15823 from "module_15823" /* 15823 */;

let _moduleResult = module_15823(_mod15798.document);
if (_moduleResult) {
  const _module1 = module_15823;
  _moduleResult = _module1(_mod15798.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod15798.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
