// Module ID: 8112
// Function ID: 8113
// Name: FeDistantLight
// Dependencies: [41, 42, 93, 95, 98, 19, 8078]

// Module 8112 (FeDistantLight)
import react from "react" /* 19 */;
import pickNotNil from "pickNotNil" /* 8078 */;
import _classCallCheck from "_classCallCheck" /* 41 */;
import _createClass from "_createClass" /* 42 */;
import c3 from "_possibleConstructorReturn" /* 93 */;
import _getPrototypeOf from "_getPrototypeOf" /* 95 */;
import _inherits from "_inherits" /* 98 */;

function _isNativeReflectConstruct() {
  try {
    const _Boolean = Boolean;
    const _Reflect = Reflect;
    const _Boolean2 = Boolean;
    let closure_0 = !valueOf.call(Reflect.construct(Boolean, [], () => {

    }));
    _isNativeReflectConstruct = function _isNativeReflectConstruct() {
      return closure_0;
    };
    return _isNativeReflectConstruct();
  } catch (err) {
  }
}
class FeDistantLight {
  constructor() {
    let constructResult;
    const self = this;
    _classCallCheck(this, FeDistantLight);
    const obj = _getPrototypeOf(FeDistantLight);
    const tmp2 = _getPrototypeOf;
    const tmp3 = c3;
    if (_isNativeReflectConstruct()) {
      const _Reflect = Reflect;
      constructResult = Reflect.construct(obj, arguments, tmp2(self).constructor);
    } else {
      constructResult = obj(...arguments);
    }
    return tmp3(self, constructResult);
  }
}
_inherits(FeDistantLight, react.Component);
const entry = {
  key: "render",
  value: function render() {
    const obj = pickNotNil;
    const result = obj.warnUnimplementedFilter();
    return null;
  }
};
const items = [entry];
const importDefaultResultResult = _createClass(FeDistantLight, items);
importDefaultResultResult.displayName = "FeDistantLight";
importDefaultResultResult.defaultProps = {};

export default importDefaultResultResult;
