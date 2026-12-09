// Module ID: 16173
// Function ID: 16174
// Dependencies: [16162, 16137]

// Module 16173
import _mod16137 from "module_16137" /* 16137 */;
import module_16162 from "module_16162" /* 16162 */;

let _moduleResult = module_16162(_mod16137.document);
if (_moduleResult) {
  const _module1 = module_16162;
  _moduleResult = _module1(_mod16137.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16137.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
