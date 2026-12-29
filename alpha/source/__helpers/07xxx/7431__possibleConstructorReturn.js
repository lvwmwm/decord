// Module ID: 7431
// Function ID: 7432
// Name: _possibleConstructorReturn
// Dependencies: [7416, 7432]

// Module 7431 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7416 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7432 */;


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
