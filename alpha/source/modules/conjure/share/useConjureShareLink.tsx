// Module ID: 14008
// Function ID: 14009
// Name: useConjureShareLink
// Dependencies: [5, 32, 19, 14009, 504, 572, 14011, 14012, 2]
// Exports: default

// Module 14008 (useConjureShareLink)
import DispatcherDefault from "Dispatcher" /* 572 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureShareLinkMaxAgeStore from "ConjureShareLinkMaxAgeStore" /* 14009 */;
import size from "module_2" /* 2 */;

let c4;

const result = size.fileFinishedImporting("modules/conjure/share/useConjureShareLink.tsx");

export default function useConjureShareLink(id, mode) {
  let closure_9;
  let stateFromStores;
  let tmp26;
  let tmp7;
  let tmp8;
  mode = mode.mode;
  let changing = mode.changing;
  let changeMode = mode.changeMode;
  id = id.id;
  const application_id = id.application_id;
  const name = id.name;
  let tmp = changeMode;
  let obj = mode(changeMode[4]);
  const items = [stateFromStores];
  stateFromStores = obj.useStateFromStores(items, () => ConjureShareLinkMaxAgeStore.getMaxAge(id));
  let obj2 = name;
  let tmp3 = application_id(name.useState(null), 2);
  const first = tmp3[0];
  const tmp5 = tmp3[1];
  let closure_8 = tmp5;
  let tmp6 = application_id(name.useState(false), 2);
  [tmp7, tmp8] = tmp6;
  const tmp9 = application_id(name.useState(false), 2);
  const first1 = tmp9[0];
  let closure_11 = tmp11;
  const ref = name.useRef(false);
  let closure_13 = tmp12;
  const tmp13 = application_id(name.useState("link" === mode), 2);
  if ("link" === mode !== tmp13[0]) {
    tmp13[1]("link" === mode);
    tmp5(null);
    tmp9[1](false);
    if ("link" !== mode) {
      tmp8(false);
    }
  }
  const ref2 = obj2.useRef(0);
  const items1 = [tmp12];
  const layoutEffect = obj2.useLayoutEffect(() => {
    const tmp = closure_13;
    if (!tmp) {
      ref2.current = ref2.current + 1;
      ref.current = false;
    }
  }, items1);
  const items2 = [id];
  const callback = obj2.useCallback((maxAge) => {
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_SHARE_LINK_MAX_AGE_SET", projectId: id, maxAge };
    obj.dispatch(obj2);
    closure_8(null);
    closure_11(false);
  }, items2);
  const tmp20 = changing(tmp[6])(application_id, name);
  let closure_15 = tmp20;
  const items3 = [mode, tmp20, changeMode, id, application_id, name, stateFromStores];
  const items4 = [tmp12, first, first1, changing, id, application_id, name, stateFromStores];
  const callback1 = obj2.useCallback(id(function*(arg0, value) {
    let c2;
    let closure_1;
    let obj5;
    if (c4 === 2) {
      c4 = 3;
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
        let closure_2;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            value = undefined;
            current = undefined;
            closure_2 = undefined;
            if ("public" === mode) {
              c4 = 3;
              const obj4 = { value: value2, done: true };
              return obj4;
            } else {
              ref.current = true;
              tmp8(true);
              closure_11(false);
              value = null;
              if ("link" !== tmp46) {
                c3 = 2;
                c4 = 1;
                const obj6 = { value: changeMode("link"), done: false };
                return obj6;
              }
            }
          }
        } else {
          if (1 === c3) {
            changeMode = 0;
            if (closure_129_14.current !== current) {
              c4 = 3;
              return { value: null, done: true };
            } else {
              closure_129_11(true);
            }
          } else if (2 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj7 = { value, done: true };
              return obj7;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            changeMode = 0;
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_2 = value;
            if (closure_129_14.current !== current) {
              changeMode = 0;
              c4 = 3;
              return { value: null, done: true };
            } else {
              value = tmp(changeMode[6])(closure_129_4, closure_129_5, closure_2);
              closure_129_8(value);
              changeMode = 0;
            }
          }
          closure_129_12.current = false;
          closure_129_9(false);
          c4 = 3;
          const obj8 = { value, done: true };
          return obj8;
        }
        current = closure_129_14.current;
        changeMode = 1;
        c3 = 3;
        c4 = 1;
        const obj9 = { value: obj5.mintConjureShareLink(closure_129_3, closure_129_6), done: false };
        obj5 = value(changeMode[7]);
        return obj9;
      } catch (tmp36) {
        if (0 === changeMode) {
          c4 = 3;
          throw tmp36;
        } else {
          c3 = 1;
        }
      }
    }
  }), items3);
  const effect = obj2.useEffect(() => {
    let _true;
    let current;
    function mint() {
      return obj(...arguments);
    }
    let obj = function _mint() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c2;
          try {
            let closure_0;
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_1 = tmp;
                closure_0 = undefined;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj5 = { value: obj2.mintConjureShareLink(c3, closure_1_6), done: false };
                obj2 = _true(closure_2_2[7]);
                return obj5;
              }
            } else {
              if (1 === c3) {
                c2 = 0;
                const tmp17 = closure_129_0;
                if (!tmp17) {
                  if (ref.current === closure_129_1) {
                    closure_1_11(true);
                  }
                }
                c4 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c4 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                closure_0 = value;
                const tmp34 = closure_129_0;
                if (!tmp34) {
                  if (ref.current === closure_129_1) {
                    closure_1_8(current(closure_2_2[6])(c4, closure_1_5, closure_0));
                    c2 = 0;
                  }
                }
                c2 = 0;
                c4 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp27) {
            if (0 === c2) {
              c4 = 3;
              throw tmp27;
            } else {
              c3 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = closure_13;
    if (tmp) {
      const tmp3 = null;
      if (null == first) {
        const tmp4 = first1;
        if (!tmp4) {
          if (!ref.current) {
            const tmp6 = current;
            if (!tmp6) {
              let c0 = false;
              current = ref2.current;
              mint();
              return () => {
                let c0 = true;
              };
            }
          }
        }
      }
    }
  }, items4);
  const items5 = [changeMode];
  let tmp24 = null;
  const callback2 = obj2.useCallback(id(function*() {
    let c2;
    let c3;
    let closure_0;
    closure_12.current = true;
    tmp8(true);
    const current = ref.current;
    const value = yield changeMode("collaborators");
    const tmp30 = value;
    if (tmp30) {
      closure_129_8(null);
      closure_129_11(false);
    }
    closure_129_12.current = false;
    if (closure_129_14.current === current) {
      closure_129_9(false);
    }
    return value;
  }), items5);
  if ("link" === mode) {
    tmp24 = first;
  }
  let tmp25 = tmp24;
  if (tmp24 == null) {
    tmp25 = tmp20;
  }
  let obj3 = { link: tmp25, readyLink: tmp24, maxAge: stateFromStores, setMaxAge: callback, pending: tmp7, mintFailed: first1, disabled: tmp26, prepareLink: callback1, revokeLinks: callback2 };
  if ("public" === mode) {
    tmp24 = tmp20;
  }
  tmp26 = null == mode;
  if (!tmp26) {
    if (changing) {
      changing = !tmp7;
    }
    tmp26 = changing;
  }
  return obj3;
};
