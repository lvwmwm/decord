// Module ID: 14004
// Function ID: 14005
// Name: useConjureShareLinksEnabled
// Dependencies: [32, 5, 19, 7884, 2]
// Exports: default

// Module 14004 (useConjureShareLinksEnabled)
import ConjureActionCreators from "ConjureActionCreators" /* 7884 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c2, c3, c5;

function readShareLinksEnabled() {
  return obj(...arguments);
}
let obj = function _readShareLinksEnabled() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj3;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      try {
        c5 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp3;
            closure_0 = undefined;
            c4 = 1;
            const getProject = ConjureActionCreators.getProject;
            c3 = 2;
            c5 = 1;
            const obj5 = { value: getProject(closure_0, closure_1, obj3.currentSession()), done: false };
            obj3 = ConjureActionCreators;
            return obj5;
          }
        } else if (1 === c3) {
          c4 = 0;
          c5 = 3;
          return { value: null, done: true };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c5 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_0 = value;
          let tmp6 = null;
          if (closure_0.ok) {
            tmp6 = true === closure_0.body.share_links_enabled;
          }
          c4 = 0;
          c5 = 3;
          obj = { value: tmp6, done: true };
          return obj;
        }
      } catch (tmp14) {
        if (0 === c4) {
          c5 = 3;
          throw tmp14;
        } else {
          c3 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
let _slicedToArray = _slicedToArray_mod;
let _asyncToGenerator = _asyncToGenerator_mod;
let react = react_mod;
const result = size.fileFinishedImporting("modules/conjure/share/useConjureShareLinksEnabled.tsx");

export default function useConjureShareLinksEnabled(arg0) {
  let closure_2;
  let closure_3;
  let first;
  let first1;
  let items1;
  let ref;
  let closure_0 = arg0;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  _slicedToArray = undefined;
  _asyncToGenerator = undefined;
  react = undefined;
  [first, _slicedToArray] = react.useState(null);
  [first1, _asyncToGenerator] = react.useState(false);
  react = react.useRef(0);
  const items = [arg0, flag];
  const callback = react.useCallback((arg0) => {
    ref.current = ref.current + 1;
    closure_2(arg0);
    closure_3(false);
  }, []);
  const effect = react.useEffect(function() {
    function load() {
      return obj(...arguments);
    }
    obj = function _load() {
      let signal;
      obj = _asyncToGenerator(async (arg0, value) => {
        let v1;
        let v3;
        if (c3 === 2) {
          c3 = 3;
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
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let closure_1 = tmp4;
                closure_0 = undefined;
                c2 = 1;
                c3 = 1;
                const obj4 = { value: closure_2_5(closure_0, signal.signal), done: false };
                return obj4;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              closure_0 = value;
              const aborted = closure_129_0.signal.aborted || ref.current !== closure_129_1;
              if (!aborted) {
                if (null == closure_0) {
                  c3(true);
                } else {
                  c2(closure_0);
                  c3(false);
                }
              }
              c3 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp24) {
            c3 = 3;
            throw tmp24;
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = flag;
    if (tmp) {
      const _AbortController = AbortController;
      const self = this;
      const self2 = this;
      const abortController = new AbortController();
      const tmp4 = abortController;
      const sum = ref.current + 1;
      ref.current = sum;
      load();
      return () => abortController.abort();
    }
  }, items);
  obj = {
    shareLinksEnabled: first,
    loadFailed: first1,
    setShareLinksEnabled: callback,
    reload: react.useCallback(_asyncToGenerator(async (arg0, value) => {
      if (c3 === 2) {
        c3 = 3;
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
          let closure_1;
          let c0;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp;
              closure_1 = undefined;
              const sum = ref.current + 1;
              ref.current = sum;
              c0 = sum;
              c2 = 1;
              c3 = 1;
              const obj4 = { value: readShareLinksEnabled(closure_0), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            closure_1 = value;
            if (closure_129_4.current === c0) {
              if (null == closure_1) {
                closure_129_3(true);
              } else {
                closure_129_2(closure_1);
                closure_129_3(false);
              }
            }
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp26) {
          c3 = 3;
          throw tmp26;
        }
      }
    }), items1)
  };
  items1 = [arg0];
  return obj;
};
