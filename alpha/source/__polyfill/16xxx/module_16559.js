// Module ID: 16559
// Function ID: 16560
// Dependencies: [16548, 16523]

// Module 16559
import _mod16523 from "module_16523" /* 16523 */;
import module_16548 from "module_16548" /* 16548 */;

let _moduleResult = module_16548(_mod16523.document);
if (_moduleResult) {
  const _module1 = module_16548;
  _moduleResult = _module1(_mod16523.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16523.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
