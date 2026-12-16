// Module ID: 16397
// Function ID: 16398
// Dependencies: [16386, 16361]

// Module 16397
import _mod16361 from "module_16361" /* 16361 */;
import module_16386 from "module_16386" /* 16386 */;

let _moduleResult = module_16386(_mod16361.document);
if (_moduleResult) {
  const _module1 = module_16386;
  _moduleResult = _module1(_mod16361.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16361.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
