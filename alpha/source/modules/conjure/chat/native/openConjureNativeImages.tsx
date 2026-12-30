// Module ID: 11211
// Function ID: 11212
// Name: openConjureNativeImages
// Dependencies: [5, 17, 9103, 11206, 6114, 2]
// Exports: openConjureNativeAttachment, openConjureNativeImages, openConjureNativeVideo

// Module 11211 (openConjureNativeImages)
import react_native from "react-native" /* 17 */;
import conjureAttachmentRequests from "conjureAttachmentRequests" /* 11206 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size_mod from "module_2" /* 2 */;

let c7, c8, initialSources, mediaIndex;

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
      tmp3 = closure_2_5;
    }, () => closure_0(closure_2_5));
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
                  closure_0 = closure_1_3((arg0, description) => {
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
                                const obj6 = { value: closure_2_6(tmp), done: false };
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
        const tmp9 = closure_132_0(closure_132_2[2]);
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
              let closure_4 = tmp;
              let closure_3 = tmp4;
              closure_1 = closure_2;
              closure_2 = undefined;
              c5 = 1;
              c6 = 3;
              c7 = 1;
              let obj4 = {
                value: Promise.all(closure_1.map((() => {
                            closure_0 = closure_1_3(function*(arg0, value) {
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
                                      obj3 = closure_0(closure_2_2[3]);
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
            obj = { value: closure_132_7(closure_2, closure_1), done: false };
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
obj = function _openConjureNativeAttachment() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let obj5;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c6;
      try {
        let closure_3;
        let flag;
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_4 = tmp;
            closure_3 = tmp4;
            flag = undefined;
            let obj6 = closure_2;
            if (closure_2 === undefined) {
              obj6 = {};
            }
            flag = obj6.download ?? false;
            closure_3 = undefined;
            c7 = 1;
            c8 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            c6 = 1;
            const obj8 = { download: flag };
            c7 = 3;
            c8 = 1;
            const obj9 = { value: obj5.getAttachmentUrl(closure_0, closure_1, obj8), done: false };
            obj5 = closure_132_0(closure_132_2[3]);
            return obj9;
          }
        } else {
          if (2 === c7) {
            c6 = 0;
          } else if (3 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              closure_3 = value;
              c7 = 4;
              c8 = 1;
              const obj11 = { value: obj2.openURL(closure_3), done: false };
              obj2 = closure_132_1(closure_132_2[4]);
              return obj11;
            }
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c8 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c6 = 0;
          }
          c8 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp20) {
        closure_5 = tmp20;
        if (0 === c6) {
          c8 = 3;
          throw tmp20;
        } else {
          c7 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _openConjureNativeVideo() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let user = arg0;
    let id = arg1;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let items;
      let obj2;
      let tmp10;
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
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_2 = tmp10;
              user = id;
              id = undefined;
              c4 = 1;
              c5 = 2;
              c6 = 1;
              const obj5 = { value: obj2.getAttachmentUrl(user, id.id), done: false };
              obj2 = conjureAttachmentRequests;
              return obj5;
            }
          } else if (1 === tmp4) {
            c4 = 0;
            c6 = 3;
            return { value: "JSON", done: null };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            id = value;
            c4 = 0;
            size = { uri: id, videoURI: id, mediaIndex: 0, width: 1280, height: 720, filename: user.name, size: user.size, contentType: user.content_type, accessoryType: "embed", description: user.name };
            const obj7 = { initialSources: items, initialIndex: 0, analyticsSource: "ConjureChat", shareable: true, disableDownload: false, disableMediaOverlayButton: true, disableMediaOverlayFooter: true };
            items = [size];
            const obj6 = closure_131_0(closure_131_2[2]);
            obj6.openMediaModal(obj7);
            c6 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp9) {
          tmp10 = c4;
          if (0 === c4) {
            c6 = 3;
            throw tmp9;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const Image = react_native.Image;
let closure_5 = { width: 1280, height: 800 };
let size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/chat/native/openConjureNativeImages.tsx");

export { openConjureNativeImageUris };
export function openConjureNativeImages() {
  return obj(...arguments);
}
export function openConjureNativeAttachment() {
  return obj(...arguments);
}
export function openConjureNativeVideo() {
  return obj(...arguments);
}
