// Module ID: 7259
// Function ID: 7260
// Name: _possibleConstructorReturn
// Dependencies: [7244, 7260]

// Module 7259 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7244 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7260 */;


export default function _possibleConstructorReturn(arg0, fn) {
  const tmp = fn;
  if (tmp) {
    _typeof;
    return fn;
  }
  if (undefined !== fn) {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("Derived constructors may only return object or undefined");
    throw typeError;
  } else {
    return _assertThisInitialized(arg0);
  }
};
