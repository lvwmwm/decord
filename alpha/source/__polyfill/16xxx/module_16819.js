// Module ID: 16819
// Function ID: 16820
// Dependencies: [16808, 16783]

// Module 16819
import _mod16783 from "module_16783" /* 16783 */;
import module_16808 from "module_16808" /* 16808 */;

let _moduleResult = module_16808(_mod16783.document);
if (_moduleResult) {
  const _module1 = module_16808;
  _moduleResult = _module1(_mod16783.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16783.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
