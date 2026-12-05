// Module ID: 16047
// Function ID: 16048
// Dependencies: [16036, 16011]

// Module 16047
import _mod16011 from "module_16011" /* 16011 */;
import module_16036 from "module_16036" /* 16036 */;

let _moduleResult = module_16036(_mod16011.document);
if (_moduleResult) {
  const _module1 = module_16036;
  _moduleResult = _module1(_mod16011.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16011.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
