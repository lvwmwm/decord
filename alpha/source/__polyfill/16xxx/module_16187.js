// Module ID: 16187
// Function ID: 16188
// Dependencies: [16176, 16151]

// Module 16187
import _mod16151 from "module_16151" /* 16151 */;
import module_16176 from "module_16176" /* 16176 */;

let _moduleResult = module_16176(_mod16151.document);
if (_moduleResult) {
  const _module1 = module_16176;
  _moduleResult = _module1(_mod16151.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16151.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
