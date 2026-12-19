// Module ID: 7332
// Function ID: 7333
// Name: _possibleConstructorReturn
// Dependencies: [7317, 7333]

// Module 7332 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7317 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7333 */;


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
