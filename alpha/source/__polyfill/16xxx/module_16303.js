// Module ID: 16303
// Function ID: 16304
// Dependencies: [16292, 16267]

// Module 16303
import _mod16267 from "module_16267" /* 16267 */;
import module_16292 from "module_16292" /* 16292 */;

let _moduleResult = module_16292(_mod16267.document);
if (_moduleResult) {
  const _module1 = module_16292;
  _moduleResult = _module1(_mod16267.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16267.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
