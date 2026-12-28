// Module ID: 16768
// Function ID: 16769
// Dependencies: [16757, 16732]

// Module 16768
import _mod16732 from "module_16732" /* 16732 */;
import module_16757 from "module_16757" /* 16757 */;

let _moduleResult = module_16757(_mod16732.document);
if (_moduleResult) {
  const _module1 = module_16757;
  _moduleResult = _module1(_mod16732.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16732.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
