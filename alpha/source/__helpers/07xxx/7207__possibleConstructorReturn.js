// Module ID: 7207
// Function ID: 7208
// Name: _possibleConstructorReturn
// Dependencies: [7192, 7208]

// Module 7207 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7192 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7208 */;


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
