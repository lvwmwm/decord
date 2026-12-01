// Module ID: 15777
// Function ID: 15778
// Dependencies: [15766, 15741]

// Module 15777
import _mod15741 from "module_15741" /* 15741 */;
import module_15766 from "module_15766" /* 15766 */;

let _moduleResult = module_15766(_mod15741.document);
if (_moduleResult) {
  const _module1 = module_15766;
  _moduleResult = _module1(_mod15741.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod15741.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
