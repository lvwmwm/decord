// Module ID: 16395
// Function ID: 16396
// Dependencies: [16384, 16359]

// Module 16395
import _mod16359 from "module_16359" /* 16359 */;
import module_16384 from "module_16384" /* 16384 */;

let _moduleResult = module_16384(_mod16359.document);
if (_moduleResult) {
  const _module1 = module_16384;
  _moduleResult = _module1(_mod16359.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16359.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
