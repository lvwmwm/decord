// Module ID: 16118
// Function ID: 16119
// Dependencies: [16107, 16082]

// Module 16118
import _mod16082 from "module_16082" /* 16082 */;
import module_16107 from "module_16107" /* 16107 */;

let _moduleResult = module_16107(_mod16082.document);
if (_moduleResult) {
  const _module1 = module_16107;
  _moduleResult = _module1(_mod16082.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16082.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
