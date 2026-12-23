// Module ID: 16747
// Function ID: 16748
// Dependencies: [16736, 16711]

// Module 16747
import _mod16711 from "module_16711" /* 16711 */;
import module_16736 from "module_16736" /* 16736 */;

let _moduleResult = module_16736(_mod16711.document);
if (_moduleResult) {
  const _module1 = module_16736;
  _moduleResult = _module1(_mod16711.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16711.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
