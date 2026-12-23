// Module ID: 7428
// Function ID: 7429
// Name: _possibleConstructorReturn
// Dependencies: [7413, 7429]

// Module 7428 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7413 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7429 */;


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
