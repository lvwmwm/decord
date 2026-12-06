// Module ID: 18425
// Function ID: 18426
// Dependencies: [32, 41, 42, 93, 95, 98, 19]
// Exports: useErrorBoundary, withErrorBoundary

// Module 18425
import _slicedToArray from "_slicedToArray" /* 32 */;
import _classCallCheck from "_classCallCheck" /* 41 */;
import _createClass from "_createClass" /* 42 */;
import c2 from "_possibleConstructorReturn" /* 93 */;
import _getPrototypeOf from "_getPrototypeOf" /* 95 */;
import _inherits from "_inherits" /* 98 */;
import react from "react" /* 19 */;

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
let context = react.createContext(null);
const metroImportDefault = { didCatch: false, error: null };
class ErrorBoundary {
  constructor(arg0) {
    let constructResult;
    const self = this;
    _classCallCheck(this, ErrorBoundary);
    const items = [arg0];
    const obj = _getPrototypeOf(ErrorBoundary);
    const tmp2 = _getPrototypeOf;
    const tmp3 = c2;
    if (_isNativeReflectConstruct()) {
      const _Reflect = Reflect;
      constructResult = Reflect.construct(obj, items, tmp2(self).constructor);
    } else {
      constructResult = obj.apply(self, items);
    }
    const tmp3Result = tmp3(self, constructResult);
    const resetErrorBoundary = tmp3Result.resetErrorBoundary;
    tmp3Result.resetErrorBoundary = resetErrorBoundary.bind(tmp3Result);
    tmp3Result.state = state;
    return tmp3Result;
  }
}
_inherits(ErrorBoundary, react.Component);
const entry = {
  key: "resetErrorBoundary",
  value: function resetErrorBoundary() {
    const self = this;
    if (null !== this.state.error) {
      let num;
      const length = arguments.length;
      const _Array = Array;
      const self2 = this;
      const self3 = this;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const props = self.props;
      const onReset = props.onReset;
      const tmp = null === onReset || undefined === onReset;
      if (!tmp) {
        const obj = { args: array, reason: "imperative-api" };
        onReset.call(props, obj);
      }
      self.setState(closure_7);
    }
  }
};
let items = [
  entry,
  {
    key: "componentDidCatch",
    value: function componentDidCatch(arg0, arg1) {
      const props = this.props;
      const onError = props.onError;
      const tmp = null === onError || undefined === onError;
      if (!tmp) {
        onError.call(props, arg0, arg1);
      }
    }
  },
  {
    key: "componentDidUpdate",
    value: function componentDidUpdate(resetKeys, error) {
      function hasArrayChanged() {
        if (arguments.length > 0) {
          let first;
          if (undefined !== arguments[0]) {
            first = arguments[0];
          }
          if (arguments.length > 1) {
            let items;
            if (undefined !== arguments[1]) {
              items = arguments[1];
            }
            const tmp = first.length !== items.length || first.some((item, index) => !Object.is(item, items[index]));
            return tmp;
          }
          items = [];
        }
        first = [];
      }
      const self = this;
      let didCatch = this.state.didCatch;
      resetKeys = this.props.resetKeys;
      if (didCatch) {
        let tmp = error;
        didCatch = null !== error.error;
      }
      if (didCatch) {
        didCatch = hasArrayChanged(resetKeys.resetKeys, resetKeys);
      }
      if (didCatch) {
        const props = self.props;
        const onReset = props.onReset;
        const tmp4 = null === onReset || undefined === onReset;
        if (!tmp4) {
          const obj = { next: resetKeys, prev: resetKeys.resetKeys, reason: "keys" };
          onReset.call(props, obj);
        }
        self.setState(closure_7);
      }
    }
  },
  {
    key: "render",
    value: function render() {
      let FallbackComponent;
      let children;
      let didCatch;
      let error;
      let fallback;
      let fallbackRender;
      const self = this;
      ({ children, fallbackRender, FallbackComponent, fallback } = this.props);
      ({ didCatch, error } = this.state);
      if (didCatch) {
        const obj = { error, resetErrorBoundary: self.resetErrorBoundary };
        if (typeof fallbackRender === "function") {
          children = fallbackRender(obj);
        } else if (FallbackComponent) {
          children = <FallbackComponent {...obj} />;
        } else {
          children = fallback;
          if (undefined === fallback) {
            throw error;
          }
        }
      }
      return <context.Provider value={{ didCatch, error, resetErrorBoundary: self.resetErrorBoundary }}>{children}</context.Provider>;
    }
  }
];
const entry1 = {
  key: "getDerivedStateFromError",
  value: function getDerivedStateFromError(error) {
    return { didCatch: true, error };
  }
};
const items1 = [entry1];
const _moduleResult = _createClass(ErrorBoundary, items, items1);
const metroImportAll = _moduleResult;
const ErrorBoundary_export = _moduleResult;

export { ErrorBoundary_export as ErrorBoundary };
export const ErrorBoundaryContext = context;
export function useErrorBoundary() {
  let closure_129_1;
  let tmp5;
  context = react.useContext(context);
  if (null != context) {
    if (typeof context.didCatch === "boolean") {
      if (typeof context.resetErrorBoundary === "function") {
        [tmp5, closure_129_1] = react.useState({ error: null, hasError: false });
        const items = [context.resetErrorBoundary];
        _slicedToArray(react.useState({ error: null, hasError: false }), 2);
        if (tmp5.hasError) {
          throw tmp5.error;
        } else {
          return tmp6;
        }
      }
    }
  }
  const error = new Error("ErrorBoundaryContext not found");
  throw error;
}
export function withErrorBoundary(displayName, arg1) {
  let closure_0 = displayName;
  let closure_1 = arg1;
  const forwardRefResult = react.forwardRef((arg0, ref) => {
    let createElement;
    let createElement2;
    const obj = { ref };
    ({ createElement, createElement: createElement2 } = react);
    const merged = Object.assign(arg0);
    return <metroImportAll {...closure_1}>{createElement2(closure_0, obj)}</metroImportAll>;
  });
  const tmp2 = displayName.displayName || displayName.name || "Unknown";
  forwardRefResult.displayName = "withErrorBoundary(".concat(tmp2, ")");
  return forwardRefResult;
}
