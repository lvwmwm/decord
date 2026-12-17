// Module ID: 7350
// Function ID: 7351
// Name: _possibleConstructorReturn
// Dependencies: [7335, 7351]

// Module 7350 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7335 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7351 */;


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
