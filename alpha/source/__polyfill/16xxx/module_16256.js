// Module ID: 16256
// Function ID: 16257
// Dependencies: [16245, 16220]

// Module 16256
import _mod16220 from "module_16220" /* 16220 */;
import module_16245 from "module_16245" /* 16245 */;

let _moduleResult = module_16245(_mod16220.document);
if (_moduleResult) {
  const _module1 = module_16245;
  _moduleResult = _module1(_mod16220.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16220.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
