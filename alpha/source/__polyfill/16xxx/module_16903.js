// Module ID: 16903
// Function ID: 16904
// Dependencies: [16892, 16867]

// Module 16903
import _mod16867 from "module_16867" /* 16867 */;
import module_16892 from "module_16892" /* 16892 */;

let _moduleResult = module_16892(_mod16867.document);
if (_moduleResult) {
  const _module1 = module_16892;
  _moduleResult = _module1(_mod16867.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16867.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
