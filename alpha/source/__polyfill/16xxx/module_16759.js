// Module ID: 16759
// Function ID: 16760
// Dependencies: [16748, 16723]

// Module 16759
import _mod16723 from "module_16723" /* 16723 */;
import module_16748 from "module_16748" /* 16748 */;

let _moduleResult = module_16748(_mod16723.document);
if (_moduleResult) {
  const _module1 = module_16748;
  _moduleResult = _module1(_mod16723.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16723.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
