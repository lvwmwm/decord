// Module ID: 19790
// Function ID: 19791
// Name: useConjureNativeMediaUrl
// Dependencies: [5, 32, 19, 11210, 2]
// Exports: useConjureNativeMediaUrl

// Module 19790 (useConjureNativeMediaUrl)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c4, c5;

let react = react_mod;
const result = size.fileFinishedImporting("modules/conjure/chat/native/useConjureNativeMediaUrl.tsx");

export function useConjureNativeMediaUrl(projectId) {
  let closure_4;
  projectId = projectId.projectId;
  let attachmentId = projectId.attachmentId;
  const onGone = projectId.onGone;
  const onFallback = projectId.onFallback;
  react = undefined;
  let tmp = onFallback(react.useState(null), 2);
  react = tmp[1];
  const first = tmp[0];
  const tmp3 = onFallback(react.useState(false), 2);
  const first1 = tmp3[0];
  let closure_6 = tmp3[1];
  let closure_7 = react.useRef(false);
  const ref = react.useRef(true);
  const ref2 = react.useRef(0);
  let closure_10 = react.useRef(0);
  let closure_11 = react.useRef(0);
  const ref3 = react.useRef(null);
  const ref4 = react.useRef(null);
  const effect = react.useEffect(() => {
    ref.current = true;
    return () => {
      closure_1_8.current = false;
      ref.current = ref.current + 1;
    };
  }, []);
  const callback = react.useCallback((arg0) => {
    const current = ref.current && ref2.current === arg0;
    return current;
  }, []);
  const callback1 = react.useCallback((current) => {
    if (Number.isFinite(current)) {
      closure_11.current = current;
      const tmp4 = null != ref4.current && current > tmp2.current + 1;
      if (tmp4) {
        closure_7.current = false;
        ref4.current = null;
      }
    }
  }, []);
  const callback2 = react.useCallback((NumberResult) => {
    const current = ref3.current;
    ref3.current = null;
    let tmp = null;
    if (null != current) {
      tmp = null;
      if (current > 0) {
        if (null != NumberResult) {
          const _Number = Number;
          if (Number.isFinite(NumberResult)) {
            tmp = null;
          }
        }
        closure_11.current = current;
        tmp = current;
      }
    }
    return tmp;
  }, []);
  const callback3 = react.useCallback(() => {
    closure_11.current = 0;
    ref3.current = null;
    ref4.current = null;
  }, []);
  const callback4 = react.useCallback(() => {
    ref2.current = ref2.current + 1;
    closure_6(false);
  }, []);
  const items = [first1, projectId, attachmentId, onFallback, callback];
  const callback5 = react.useCallback(onGone(function*(arg0, value) {
    let attachmentUrl;
    let closure_1;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c3;
      try {
        let c0;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            c0 = undefined;
            attachmentId = undefined;
            const tmp67 = first1;
            if (tmp67) {
              c5 = 3;
              return { value: null, done: true };
            } else {
              const sum = ref.current + 1;
              ref.current = sum;
              c0 = sum;
              closure_7.current = false;
              ref4.current = null;
              closure_6(true);
              c3 = 2;
              const obj3 = attachmentUrl(attachmentId[3]);
              attachmentUrl = obj3.getAttachmentUrl(projectId, attachmentId);
              c4 = 3;
              c5 = 1;
              const obj5 = { value: attachmentUrl, done: false };
              return obj5;
            }
          }
        } else if (1 === c4) {
          c3 = 0;
          attachmentUrl = closure_129_14(c0);
          const tmp39 = closure_2;
          if (attachmentUrl) {
            attachmentUrl = closure_129_6(false);
          }
          throw tmp39;
        } else if (2 === c4) {
          c3 = 1;
          attachmentUrl = closure_129_14;
          if (closure_129_14(c0)) {
            attachmentUrl = closure_129_3;
            closure_129_3(closure_129_1);
          }
          c3 = 0;
          attachmentUrl = closure_129_14;
          if (closure_129_14(c0)) {
            closure_129_6(false);
          }
          c5 = 3;
          return { value: null, done: true };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          attachmentUrl = closure_129_14;
          if (closure_129_14(c0)) {
            closure_129_6(false);
          }
          c5 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          attachmentId = value;
          attachmentUrl = null;
          if (closure_129_14(c0)) {
            const _Date = Date;
            closure_129_10.current = Date.now();
            closure_129_4(attachmentId);
            attachmentUrl = attachmentId;
          }
          c3 = 0;
          if (closure_129_14(c0)) {
            closure_129_6(false);
          }
          c5 = 3;
          const obj = { value: attachmentUrl, done: true };
          return obj;
        }
      } catch (tmp55) {
        closure_2 = tmp55;
        if (0 === c3) {
          c5 = 3;
          throw tmp55;
        } else if (1 === tmp57) {
          c4 = 1;
        } else {
          c4 = 2;
        }
      }
    }
  }), items);
  const items1 = [projectId, attachmentId, onGone, onFallback, callback];
  let obj = {
    src: first,
    minting: first1,
    mintAndPlay: callback5,
    handlePlaybackError: react.useCallback(onGone(function*(arg0, value) {
      let closure_0;
      let closure_1;
      let obj3;
      let obj6;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c3;
        let closure_2;
        try {
          let closure_3;
          let c0;
          let current;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              attachmentId = tmp;
              projectId = tmp4;
              closure_2 = undefined;
              closure_3 = undefined;
              const sum = ref.current + 1;
              ref.current = sum;
              c0 = sum;
              current = ref2.current;
              if (current > 0) {
                ref3.current = current;
              }
              v2(null);
              closure_6(true);
              c3 = 2;
              c4 = 3;
              c5 = 1;
              const obj5 = { value: obj6.isAttachmentAvailable(projectId, attachmentId), done: false };
              obj6 = projectId(attachmentId[3]);
              return obj5;
            }
          } else if (1 === c4) {
            c3 = 0;
            const tmp92 = closure_2;
            if (closure_129_14(c0)) {
              closure_129_6(false);
            }
            throw tmp92;
          } else if (2 === c4) {
            c3 = 1;
            if (closure_129_14(c0)) {
              closure_129_3(closure_129_1);
            }
            c3 = 0;
            if (closure_129_14(c0)) {
              closure_129_6(false);
            }
            c5 = 3;
            return { value: false, done: true };
          } else if (3 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (closure_129_14(c0)) {
                closure_129_6(false);
              }
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_2 = value;
              if (closure_129_14(c0)) {
                if (closure_2) {
                  if (closure_129_7.current) {
                    const _Date2 = Date;
                    if (Date.now() - closure_129_10.current < 60000) {
                      closure_129_3(closure_129_1);
                      c3 = 0;
                      if (closure_129_14(c0)) {
                        closure_129_6(false);
                      }
                      c5 = 3;
                      return { value: false, done: true };
                    }
                  }
                  closure_129_7.current = true;
                  closure_129_13.current = current;
                  c4 = 4;
                  c5 = 1;
                  const obj8 = { value: obj3.getAttachmentUrl(closure_129_0, closure_129_1), done: false };
                  obj3 = projectId(attachmentId[3]);
                  return obj8;
                } else {
                  closure_129_2(closure_129_1);
                  c3 = 0;
                  if (closure_129_14(c0)) {
                    closure_129_6(false);
                  }
                  c5 = 3;
                  return { value: false, done: true };
                }
              } else {
                c3 = 0;
                if (closure_129_14(c0)) {
                  closure_129_6(false);
                }
                c5 = 3;
                return { value: false, done: true };
              }
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            if (closure_129_14(c0)) {
              closure_129_6(false);
            }
            c5 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            closure_3 = value;
            let flag = closure_129_14(c0);
            if (flag) {
              const _Date = Date;
              closure_129_10.current = Date.now();
              closure_129_4(closure_3);
              flag = true;
            }
            c3 = 0;
            if (closure_129_14(c0)) {
              closure_129_6(false);
            }
            c5 = 3;
            const obj = { value: flag, done: true };
            return obj;
          }
        } catch (tmp108) {
          closure_2 = tmp108;
          if (0 === c3) {
            c5 = 3;
            throw tmp108;
          } else if (1 === tmp110) {
            c4 = 1;
          } else {
            c4 = 2;
          }
        }
      }
    }), items1),
    recordProgress: callback1,
    consumeResumeTime: callback2,
    resetPosition: callback3,
    cancel: callback4
  };
  return obj;
}
