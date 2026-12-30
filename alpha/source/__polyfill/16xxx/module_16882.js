// Module ID: 16882
// Function ID: 16883
// Dependencies: [16871, 16846]

// Module 16882
import _mod16846 from "module_16846" /* 16846 */;
import module_16871 from "module_16871" /* 16871 */;

let _moduleResult = module_16871(_mod16846.document);
if (_moduleResult) {
  const _module1 = module_16871;
  _moduleResult = _module1(_mod16846.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16846.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
