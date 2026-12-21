// Module ID: 16624
// Function ID: 16625
// Dependencies: [16613, 16588]

// Module 16624
import _mod16588 from "module_16588" /* 16588 */;
import module_16613 from "module_16613" /* 16613 */;

let _moduleResult = module_16613(_mod16588.document);
if (_moduleResult) {
  const _module1 = module_16613;
  _moduleResult = _module1(_mod16588.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16588.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
