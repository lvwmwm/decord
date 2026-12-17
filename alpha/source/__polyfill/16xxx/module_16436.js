// Module ID: 16436
// Function ID: 16437
// Dependencies: [16425, 16400]

// Module 16436
import _mod16400 from "module_16400" /* 16400 */;
import module_16425 from "module_16425" /* 16425 */;

let _moduleResult = module_16425(_mod16400.document);
if (_moduleResult) {
  const _module1 = module_16425;
  _moduleResult = _module1(_mod16400.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16400.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
