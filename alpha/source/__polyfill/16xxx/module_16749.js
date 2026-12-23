// Module ID: 16749
// Function ID: 16750
// Dependencies: [16738, 16713]

// Module 16749
import _mod16713 from "module_16713" /* 16713 */;
import module_16738 from "module_16738" /* 16738 */;

let _moduleResult = module_16738(_mod16713.document);
if (_moduleResult) {
  const _module1 = module_16738;
  _moduleResult = _module1(_mod16713.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16713.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
