// Module ID: 16306
// Function ID: 16307
// Dependencies: [16295, 16270]

// Module 16306
import _mod16270 from "module_16270" /* 16270 */;
import module_16295 from "module_16295" /* 16295 */;

let _moduleResult = module_16295(_mod16270.document);
if (_moduleResult) {
  const _module1 = module_16295;
  _moduleResult = _module1(_mod16270.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16270.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
