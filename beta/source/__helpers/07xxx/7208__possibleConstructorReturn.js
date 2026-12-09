// Module ID: 7208
// Function ID: 7209
// Name: _possibleConstructorReturn
// Dependencies: [7193, 7209]

// Module 7208 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7193 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7209 */;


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
