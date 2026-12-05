// Module ID: 7234
// Function ID: 7235
// Name: _possibleConstructorReturn
// Dependencies: [7219, 7235]

// Module 7234 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7219 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7235 */;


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
