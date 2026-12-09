// Module ID: 16214
// Function ID: 16215
// Dependencies: [16203, 16178]

// Module 16214
import _mod16178 from "module_16178" /* 16178 */;
import module_16203 from "module_16203" /* 16203 */;

let _moduleResult = module_16203(_mod16178.document);
if (_moduleResult) {
  const _module1 = module_16203;
  _moduleResult = _module1(_mod16178.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16178.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
