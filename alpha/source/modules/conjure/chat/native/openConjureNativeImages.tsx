// Module ID: 11191
// Function ID: 11192
// Name: openConjureNativeImages
// Dependencies: [5, 17, 9105, 11186, 2]
// Exports: openConjureNativeImages

// Module 11191 (openConjureNativeImages)
import react_native from "react-native" /* 17 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size_mod from "module_2" /* 2 */;

let c4, c7, initialSources, mediaIndex;

function measure(arg0) {
  let closure_0 = arg0;
  const promise = new Promise((arg0) => {
    closure_0 = arg0;
    size = Image.getSize(closure_0, (width, height) => {
      if (width > 0) {
        let tmp3;
        if (height > 0) {
          size = { width, height };
          tmp3 = size;
        }
        return tmp(tmp3);
      }
      tmp3 = closure_2_4;
    }, () => closure_0(closure_2_4));
  });
  return promise;
}
function openConjureNativeImageUris() {
  return obj(...arguments);
}
let obj = function _openConjureNativeImageUris() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let closure_3;
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    let c5 = 0;
    let c6 = 0;
    let iter = (async (arg0, value) => {
      if (1 === tmp4) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          let obj5 = { value, done: true };
          return obj5;
        } else if (0 !== closure_0.length) {
          c5 = 2;
          c6 = 1;
          let obj6 = {
            value: Promise.all(closure_0.map((() => {
                  closure_0 = closure_1_2((arg0, description) => {
                    closure_0 = arg0;
                    c5 = 0;
                    c6 = 0;
                    const iter = (function*(arg0, value) {
                      let c0;
                      let c1;
                      function normalizeUri(c0) {
                        let combined = c0;
                        if (c0.startsWith("/")) {
                          const _HermesInternal = HermesInternal;
                          combined = "file://" + c0;
                        }
                        return combined;
                      }
                      if (c6 === 2) {
                        c6 = 3;
                        throw new TypeError("Generator functions may not be called on executing generators");
                      } else if (tmp3 === 3) {
                        if (arg0 === 1) {
                          throw value;
                        } else if (arg0 === 2) {
                          return { value, done: true };
                        } else {
                          return { value: "JSON", done: null };
                        }
                      } else {
                        try {
                          let tmp;
                          c6 = 2;
                          if (0 === c5) {
                            if (arg0 === 1) {
                              c6 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c6 = 3;
                              return { value, done: true };
                            } else {
                              closure_4 = tmp4;
                              c0 = undefined;
                              description = undefined;
                              ({ uri: c0, alt: c1 } = closure_0);
                              mediaIndex = closure_1;
                              tmp = undefined;
                              c5 = 1;
                              c6 = 1;
                              return { value: "formatToPlainString", done: true };
                            }
                          } else {
                            let obj5;
                            if (1 === c5) {
                              if (arg0 === 1) {
                                c6 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c6 = 3;
                                return { value, done: true };
                              } else {
                                tmp = normalizeUri(c0);
                                obj5 = { uri: tmp, mediaIndex };
                                c5 = 2;
                                c6 = 1;
                                const obj6 = { value: closure_2_5(tmp), done: false };
                                return obj6;
                              }
                            } else if (arg0 === 1) {
                              c6 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c6 = 3;
                              return { value, done: true };
                            } else {
                              const merged = Object.assign(value);
                              obj5.accessoryType = "embed";
                              obj5.description = description;
                              obj5.disableDownload = tmp;
                              c6 = 3;
                              return { value: obj5, done: true };
                            }
                          }
                        } catch (tmp23) {
                          c6 = 3;
                          throw tmp23;
                        }
                      }
                    })();
                    iter.next();
                    return iter;
                  });
                  return function() {
                    return closure_0(...arguments);
                  };
                })())),
            done: false
          };
          return obj6;
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        initialSources = value;
        const tmp9 = closure_132_0(closure_132_1[2]);
        obj = { initialSources, initialIndex: Math.max(0, closure_1), analyticsSource: "ConjureChat", shareable: flag, disableDownload: flag2, disableMediaOverlayButton: true, disableMediaOverlayFooter: true };
        const _Math = Math;
        const openMediaModal = tmp9.openMediaModal;
        openMediaModal(obj);
      }
      await "JSON";
      if (arg0 === 1) {
        throw value;
      }
      if (arg0 === 2) {
        return value;
      }
      if (closure_2 === undefined) {
        const obj4 = {};
      }
      return "formatToPlainString";
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _openConjureNativeImages() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c7 === 2) {
      c7 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      const tmp16 = arg0;
      const tmp18 = globalThis;
      if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c5;
        try {
          c7 = 2;
          const tmp4 = c6;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              closure_4 = tmp;
              let closure_3 = tmp4;
              closure_1 = closure_2;
              closure_2 = undefined;
              c5 = 1;
              c6 = 3;
              c7 = 1;
              let obj4 = {
                value: Promise.all(closure_1.map((() => {
                            closure_0 = closure_1_2(function*(arg0, value) {
                              let c0;
                              let c1;
                              let obj3;
                              closure_0 = arg0;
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
                                try {
                                  let alt;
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
                                      closure_3 = tmp4;
                                      closure_2 = tmp;
                                      c0 = undefined;
                                      alt = undefined;
                                      ({ id: c0, alt: c1 } = closure_0);
                                      c4 = 1;
                                      c5 = 1;
                                      return { value: "formatToPlainString", done: true };
                                    }
                                  } else if (1 === c4) {
                                    if (arg0 === 1) {
                                      c5 = 3;
                                      throw value;
                                    } else if (arg0 === 2) {
                                      c5 = 3;
                                      const obj5 = { value, done: true };
                                      return obj5;
                                    } else {
                                      value = {};
                                      c4 = 2;
                                      c5 = 1;
                                      const obj6 = { value: obj3.getAttachmentUrl(closure_0, c0), done: false };
                                      obj3 = closure_0(closure_2_1[3]);
                                      return obj6;
                                    }
                                  } else if (arg0 === 1) {
                                    c5 = 3;
                                    throw value;
                                  } else if (arg0 === 2) {
                                    c5 = 3;
                                    const obj7 = { value, done: true };
                                    return obj7;
                                  } else {
                                    value.uri = value;
                                    value.alt = alt;
                                    c5 = 3;
                                    obj = { value, done: true };
                                    return obj;
                                  }
                                } catch (tmp16) {
                                  c5 = 3;
                                  throw tmp16;
                                }
                              }
                            });
                            return function() {
                              return closure_0(...arguments);
                            };
                          })())),
                done: false
              };
              return obj4;
            }
          } else if (1 === tmp4) {
            c5 = 0;
            c7 = 3;
            return { value: "JSON", done: null };
          } else if (2 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              let obj5 = { value, done: true };
              return obj5;
            } else {
              c7 = 3;
              return { value: "JSON", done: null };
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            let obj6 = { value, done: true };
            return obj6;
          } else {
            closure_2 = value;
            c5 = 0;
            c6 = 2;
            c7 = 1;
            obj = { value: closure_132_6(closure_2, closure_1), done: false };
            return obj;
          }
        } catch (tmp13) {
          if (0 === c5) {
            c7 = 3;
            throw tmp13;
          } else {
            c6 = 1;
          }
        }
      }
    }
  });
  return obj(...arguments);
};
const Image = react_native.Image;
let closure_4 = { width: 1280, height: 800 };
let size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/chat/native/openConjureNativeImages.tsx");

export { openConjureNativeImageUris };
export function openConjureNativeImages() {
  return obj(...arguments);
}
