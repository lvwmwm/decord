// Module ID: 7210
// Function ID: 7211
// Name: _possibleConstructorReturn
// Dependencies: [7195, 7211]

// Module 7210 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7195 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7211 */;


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
