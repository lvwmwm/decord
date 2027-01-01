// Module ID: 16917
// Function ID: 16918
// Dependencies: [16906, 16881]

// Module 16917
import _mod16881 from "module_16881" /* 16881 */;
import module_16906 from "module_16906" /* 16906 */;

let _moduleResult = module_16906(_mod16881.document);
if (_moduleResult) {
  const _module1 = module_16906;
  _moduleResult = _module1(_mod16881.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16881.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
