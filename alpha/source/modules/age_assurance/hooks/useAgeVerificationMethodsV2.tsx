// Module ID: 8088
// Function ID: 8089
// Name: useAgeVerificationMethodsV2
// Dependencies: [5, 32, 19, 5896, 8071, 2]
// Exports: useAgeVerificationMethodsV2

// Module 8088 (useAgeVerificationMethodsV2)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AgeVerificationStore from "AgeVerificationStore" /* 5896 */;
import size from "module_2" /* 2 */;

let c4, c6;

const result = size.fileFinishedImporting("modules/age_assurance/hooks/useAgeVerificationMethodsV2.tsx");

export function useAgeVerificationMethodsV2() {
  let closure_3;
  let closure_4;
  let first;
  let first1;
  let items1;
  let tmp2;
  let tmp4;
  let tmp6;
  const f94538 = () => closure_5.methodsV2OutageBannerMessage;
  const tmp = _slicedToArray(react.useState(() => {
    let methodsV2 = closure_5.methodsV2;
    if (methodsV2 == null) {
      methodsV2 = [];
    }
    return methodsV2;
  }), 2);
  [tmp2, require] = tmp;
  const tmp3 = _slicedToArray(react.useState(() => closure_5.methodsV2FooterMessage), 2);
  [tmp4, dependencyMap] = tmp3;
  [tmp6, _asyncToGenerator] = _slicedToArray(react.useState(f94538), 2);
  const tmp5 = _slicedToArray(react.useState(f94538), 2);
  [first, _slicedToArray] = react.useState(() => null == closure_5.methodsV2);
  [first1, react] = react.useState(false);
  let closure_5 = react.useRef(true);
  const useCallback = react.useCallback;
  let closure_0 = _asyncToGenerator(async (arg0, value) => {
    let c5;
    let closure_2;
    let v0;
    closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let current;
        c6 = 2;
        if (0 === methodsV2) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_0 = undefined;
            current = methodsV2;
            methodsV2 = methodsV2.methodsV2;
            if (!closure_0) {
              if (null != methodsV2) {
                closure_0(methodsV2);
                current(current.methodsV2FooterMessage);
                tmp(current.methodsV2OutageBannerMessage);
                current = tmp53(false);
                c4(false);
                c6 = 3;
                const obj5 = { value: undefined, done: true };
                return obj5;
              }
            }
            tmp53(true);
            c4(false);
            c4 = 2;
            const obj3 = closure_0(dependencyMap[4]);
            current = obj3.getAgeVerificationMethodsV2();
            methodsV2 = 3;
            c6 = 1;
            const obj6 = { value: current, done: false };
            return obj6;
          }
        } else if (1 === methodsV2) {
          c4 = 0;
          current = methodsV2.current;
          const tmp33 = tmp53;
          if (current) {
            current = tmp53(false);
          }
          throw tmp33;
        } else {
          if (2 === methodsV2) {
            c4 = 1;
            if (methodsV2.current) {
              c4(true);
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            if (methodsV2.current) {
              tmp53(false);
            }
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_0 = value;
            if (methodsV2.current) {
              closure_0(closure_0.methods);
              current(closure_0.footerMessage);
              current = tmp;
              tmp(closure_0.outageBannerMessage);
            }
            c4 = 1;
          }
          c4 = 0;
          if (methodsV2.current) {
            tmp53(false);
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp53) {
        if (0 === c4) {
          c6 = 3;
          throw tmp53;
        } else if (1 === tmp55) {
          methodsV2 = 1;
        } else {
          methodsV2 = 2;
        }
      }
    }
  });
  const callback = useCallback(function() {
    return closure_0(...arguments);
  }, []);
  const items = [callback];
  const effect = react.useEffect(() => {
    closure_5.current = true;
    callback(false);
    return () => {
      closure_1_5.current = false;
    };
  }, items);
  let obj = {
    loading: first,
    error: first1,
    methods: tmp2,
    footerMessage: tmp4,
    outageBannerMessage: tmp6,
    refetch: react.useCallback(() => {
      callback(true);
    }, items1)
  };
  items1 = [callback];
  return obj;
}
