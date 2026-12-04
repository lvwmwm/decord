// Module ID: 16046
// Function ID: 16047
// Dependencies: [16035, 16010]

// Module 16046
import _mod16010 from "module_16010" /* 16010 */;
import module_16035 from "module_16035" /* 16035 */;

let _moduleResult = module_16035(_mod16010.document);
if (_moduleResult) {
  const _module1 = module_16035;
  _moduleResult = _module1(_mod16010.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16010.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
