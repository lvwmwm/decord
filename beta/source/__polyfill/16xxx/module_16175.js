// Module ID: 16175
// Function ID: 16176
// Dependencies: [16164, 16139]

// Module 16175
import _mod16139 from "module_16139" /* 16139 */;
import module_16164 from "module_16164" /* 16164 */;

let _moduleResult = module_16164(_mod16139.document);
if (_moduleResult) {
  const _module1 = module_16164;
  _moduleResult = _module1(_mod16139.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16139.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
