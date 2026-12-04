// Module ID: 7232
// Function ID: 7233
// Name: _possibleConstructorReturn
// Dependencies: [7217, 7233]

// Module 7232 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7217 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7233 */;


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
