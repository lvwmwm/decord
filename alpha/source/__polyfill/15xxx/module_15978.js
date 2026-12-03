// Module ID: 15978
// Function ID: 15979
// Dependencies: [15967, 15942]

// Module 15978
import _mod15942 from "module_15942" /* 15942 */;
import module_15967 from "module_15967" /* 15967 */;

let _moduleResult = module_15967(_mod15942.document);
if (_moduleResult) {
  const _module1 = module_15967;
  _moduleResult = _module1(_mod15942.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod15942.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
