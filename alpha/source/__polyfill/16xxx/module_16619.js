// Module ID: 16619
// Function ID: 16620
// Dependencies: [16608, 16583]

// Module 16619
import _mod16583 from "module_16583" /* 16583 */;
import module_16608 from "module_16608" /* 16608 */;

let _moduleResult = module_16608(_mod16583.document);
if (_moduleResult) {
  const _module1 = module_16608;
  _moduleResult = _module1(_mod16583.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16583.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
