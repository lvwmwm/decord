// Module ID: 16616
// Function ID: 16617
// Dependencies: [16605, 16580]

// Module 16616
import _mod16580 from "module_16580" /* 16580 */;
import module_16605 from "module_16605" /* 16605 */;

let _moduleResult = module_16605(_mod16580.document);
if (_moduleResult) {
  const _module1 = module_16605;
  _moduleResult = _module1(_mod16580.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16580.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
