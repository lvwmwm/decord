// Module ID: 16174
// Function ID: 16175
// Dependencies: [16163, 16138]

// Module 16174
import _mod16138 from "module_16138" /* 16138 */;
import module_16163 from "module_16163" /* 16163 */;

let _moduleResult = module_16163(_mod16138.document);
if (_moduleResult) {
  const _module1 = module_16163;
  _moduleResult = _module1(_mod16138.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16138.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
