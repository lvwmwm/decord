// Module ID: 16760
// Function ID: 16761
// Dependencies: [16749, 16724]

// Module 16760
import _mod16724 from "module_16724" /* 16724 */;
import module_16749 from "module_16749" /* 16749 */;

let _moduleResult = module_16749(_mod16724.document);
if (_moduleResult) {
  const _module1 = module_16749;
  _moduleResult = _module1(_mod16724.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16724.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
