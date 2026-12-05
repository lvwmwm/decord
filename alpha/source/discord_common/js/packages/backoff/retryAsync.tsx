// Module ID: 5005
// Function ID: 5006
// Name: retryAsync
// Dependencies: [5, 559, 2]
// Exports: default

// Module 5005 (retryAsync)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let _undefined, _undefined2, c2, closure_6, closure_8, iter3, iter4, next;

function throwIfAborted(aborted) {
  aborted = undefined;
  if (aborted != null) {
    aborted = aborted.aborted;
  }
  if (true === aborted) {
    let reason;
    if (undefined !== aborted.reason) {
      reason = aborted.reason;
    } else {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("The operation was aborted");
      reason = error;
      error.name = "AbortError";
    }
    throw reason;
  }
}
function startUnlessAborted(aborted, fn) {
  throwIfAborted(aborted);
  const tmp = throwIfAborted;
  try {
    return fn();
  } catch (tmp4) {
    tmp(aborted);
    throw tmp4;
  }
}
function callUnlessAborted(aborted, fn) {
  aborted = undefined;
  const tmp = startUnlessAborted(aborted, fn);
  if (aborted != null) {
    aborted = aborted.aborted;
  }
  if (true === aborted) {
    let reason;
    if (undefined !== aborted.reason) {
      reason = aborted.reason;
    } else {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("The operation was aborted");
      reason = error;
      error.name = "AbortError";
    }
    throw reason;
  } else {
    return tmp;
  }
}
function abortable(arg0, arg1) {
  let promise = arg0;
  let aborted = arg1;
  if (null != arg1) {
    let self = this;
    let self2 = this;
    promise = new Promise(function(arg0, fn) {
      let closure_0;
      aborted = fn;
      function onAbort() {
        let reason;
        const tmp = fn;
        if (undefined !== fn.reason) {
          reason = fn.reason;
        } else {
          const _Error = Error;
          const self = this;
          const self2 = this;
          const error = new Error("The operation was aborted");
          reason = error;
          error.name = "AbortError";
        }
        return tmp(reason);
      }
      arg0.then((result) => {
        const removed = aborted.removeEventListener("abort", onAbort);
        closure_0(result);
      }, (arg0) => {
        const removed = aborted.removeEventListener("abort", onAbort);
        aborted(arg0);
      });
      if (aborted.aborted) {
        let reason;
        if (undefined !== aborted.reason) {
          reason = obj.reason;
        } else {
          let _Error = Error;
          let self = this;
          let self2 = this;
          let error = new Error("The operation was aborted");
          reason = error;
          error.name = "AbortError";
        }
        fn(reason);
      } else {
        const listener = obj.addEventListener("abort", onAbort, { once: true });
      }
    });
  }
  return promise;
}
let obj = function _retryAsync() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let closure_7;
    let closure_0 = arg0;
    let maxAttempts = arg1;
    let c9 = 0;
    let c10 = 0;
    let c7 = 0;
    return (async function(arg0, value) {
      let c3;
      let c4;
      let c5;
      let c6;
      let tmp2;
      let tmp39;
      function getDelaySchedule(delayMs) {
        if (null != delayMs.delayMs) {
          return delayMs.delayMs;
        } else {
          const self = this;
          const self2 = this;
          closure_0 = new closure_1_0(maxAttempts[1])(delayMs.min, delayMs.max, delayMs.jitter);
          const tmp3 = new closure_1_0(maxAttempts[1])(delayMs.min, delayMs.max, delayMs.jitter);
          return () => closure_0.fail();
        }
      }
      if (c10 === 2) {
        c10 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        let v;
        try {
          let closure_10;
          let tmp15;
          c10 = 2;
          let tmp3 = c9;
          if (0 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              closure_6 = tmp3;
              maxAttempts = undefined;
              c2 = undefined;
              c3 = undefined;
              c4 = undefined;
              c5 = undefined;
              c6 = undefined;
              v = undefined;
              closure_8 = undefined;
              let _loop;
              closure_10 = undefined;
              maxAttempts = maxAttempts.maxAttempts;
              ({ isRetryable: c2, retryAfterMs: c3, onRetry: c4, beforeRetry: c5, signal: c6 } = maxAttempts);
              if (maxAttempts >= 1) {
                closure_8 = getDelaySchedule(tmp48);
                _loop = function* _loop(arg0, value) {
                  let closure_3;
                  let closure_5;
                  let v0;
                  let v1;
                  function wait(arg0, arg1) {
                    closure_0 = arg0;
                    let aborted = arg1;
                    const tmp = null == arg1 ? ((arg0) => setTimeout(arg0, closure_0)) : (function(arg0, fn) {
                      closure_0 = arg0;
                      aborted = fn;
                      if (aborted.aborted) {
                        let reason;
                        if (undefined !== aborted.reason) {
                          reason = obj.reason;
                        } else {
                          let _Error = Error;
                          let self = this;
                          let self2 = this;
                          let error = new Error("The operation was aborted");
                          reason = error;
                          error.name = "AbortError";
                        }
                        fn(reason);
                      } else {
                        function onAbort() {
                          let reason;
                          clearTimeout(closure_3);
                          const tmp2 = fn;
                          if (undefined !== fn.reason) {
                            reason = fn.reason;
                          } else {
                            const _Error = Error;
                            const self = this;
                            const self2 = this;
                            const error = new Error("The operation was aborted");
                            reason = error;
                            error.name = "AbortError";
                          }
                          tmp2(reason);
                        }
                        const _setTimeout = setTimeout;
                        let tmp2 = closure_0;
                        const timeout = setTimeout(() => {
                          const removed = aborted.removeEventListener("abort", onAbort);
                          closure_0();
                        }, closure_0);
                        const listener = obj.addEventListener("abort", onAbort, { once: true });
                      }
                    });
                    const promise = new Promise(tmp);
                    return promise;
                  }
                  if (c7 === 2) {
                    c7 = 3;
                    const str = "Generator functions may not be called on executing generators";
                    throw new TypeError("Generator functions may not be called on executing generators");
                  } else if (tmp3 === 3) {
                    if (arg0 === 1) {
                      throw value;
                    } else if (arg0 === 2) {
                      const obj2 = { value, done: true };
                      return obj2;
                    } else {
                      return { value: "JSON", done: "JSON" };
                    }
                  } else {
                    try {
                      let closure_2;
                      let tmp;
                      let delayMs;
                      c7 = 2;
                      const tmp4 = _undefined2;
                      if (0 === _undefined2) {
                        if (arg0 === 1) {
                          c7 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c7 = 3;
                          const obj3 = { value, done: true };
                          return obj3;
                        } else {
                          closure_2 = undefined;
                          tmp = undefined;
                          delayMs = undefined;
                          tmp(_undefined2);
                          _undefined = 1;
                          value = {};
                          _undefined2 = 2;
                          c7 = 1;
                          const obj4 = { value: _undefined2(Promise.resolve(attempt(attempt)), _undefined2), done: false };
                          return obj4;
                        }
                      } else if (1 === tmp4) {
                        _undefined = 0;
                        const tmp18 = null == closure_131_2 || tmp50(closure_131_6, () => closure_2(closure_1_5, attempt));
                        value = tmp18;
                        tmp(closure_131_6);
                        const tmp28 = value;
                        if (tmp28) {
                          if (attempt < closure_131_1) {
                            closure_2 = tmp50(closure_131_6, () => closure_2_8(attempt));
                            tmp = tmp50(closure_131_6, () => {
                              let tmpResult;
                              if (closure_3 != null) {
                                tmpResult = tmp(closure_1_5);
                              }
                              return tmpResult;
                            });
                            if (null != tmp) {
                              const _Number = Number;
                              if (Number.isFinite(tmp)) {
                                let tmp39;
                                if (tmp > closure_2) {
                                  tmp39 = tmp;
                                }
                                delayMs = tmp39;
                                tmp50(closure_131_6, () => {
                                  let tmpResult;
                                  if (c4 != null) {
                                    obj = { attempt, delayMs };
                                    tmpResult = tmp(closure_1_5, obj);
                                  }
                                  return tmpResult;
                                });
                                _undefined2 = 3;
                                c7 = 1;
                                const obj5 = { value: wait(delayMs, closure_131_6), done: false };
                                return obj5;
                              }
                            }
                            tmp39 = closure_2;
                          }
                        }
                        throw tmp50;
                      } else if (2 === tmp4) {
                        if (arg0 === 1) {
                          c7 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          _undefined = 0;
                          c7 = 3;
                          const obj6 = { value, done: true };
                          return obj6;
                        } else {
                          value.v = value;
                          _undefined = 0;
                          c7 = 3;
                          const obj7 = { value, done: true };
                          return obj7;
                        }
                      } else {
                        if (3 === tmp4) {
                          if (arg0 === 1) {
                            c7 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c7 = 3;
                            const obj8 = { value, done: true };
                            return obj8;
                          } else if (null != closure_131_5) {
                            _undefined2 = 4;
                            c7 = 1;
                            const obj9 = { value: _undefined2(Promise.resolve(_undefined(closure_131_6, () => closure_5(closure_1_5, attempt))), closure_131_6), done: false };
                            return obj9;
                          }
                        } else if (arg0 === 1) {
                          c7 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c7 = 3;
                          obj = { value, done: true };
                          return obj;
                        }
                        c7 = 3;
                        return { value: "JSON", done: "JSON" };
                      }
                    } catch (tmp50) {
                      if (0 === _undefined) {
                        c7 = 3;
                        throw tmp50;
                      } else {
                        _undefined2 = 1;
                      }
                    }
                  }
                };
                closure_10 = 1;
                const tmp27 = _loop(closure_10);
                iter3 = tmp27[tmp45.iterator]();
                let tmp28 = iter3;
                HermesBuiltin.ensureObject("iterator is not an object");
                next = iter3.next;
                c2 = undefined;
              } else {
                let _Error = Error;
                const _HermesInternal = HermesInternal;
                let self = this;
                let self2 = this;
                let error = new Error("retryAsync maxAttempts must be at least 1, got " + maxAttempts);
                throw error;
              }
            }
          } else {
            if (1 === tmp3) {
              v = 1;
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else {
                c2 = value;
                if (arg0 === 2) {
                  c2 = value;
                  v = 0;
                  const method = HermesBuiltin.getMethod("return");
                  if (method === undefined) {
                    c10 = 3;
                    let obj4 = { value, done: true };
                    return obj4;
                  } else {
                    let tmp18 = iter3;
                    const iter2 = method(c2);
                    HermesBuiltin.ensureObject("iterator.return() did not return an object");
                    if (iter2.done) {
                      c10 = 3;
                      obj = { value: iter2.value, done: true };
                      return obj;
                    } else {
                      c9 = 1;
                      c10 = 1;
                      return iter2;
                    }
                  }
                } else {
                  v = 0;
                  tmp15 = value;
                }
              }
            } else {
              let tmp4 = iter3;
              let tmp6 = closure_8;
              v = 0;
              let str = "throw";
              let tmp5 = closure_8;
              const method1 = HermesBuiltin.getMethod("throw");
              if (method1 === undefined) {
                const method2 = HermesBuiltin.getMethod("return");
                if (method2 !== undefined) {
                  HermesBuiltin.ensureObject("iterator.return() did not return an object");
                }
                throw new TypeError("yield* delegate must have a .throw() method");
              } else {
                const iter = method1(tmp5);
                const str2 = "iterator.throw() did not return an object";
                HermesBuiltin.ensureObject("iterator.throw() did not return an object");
                if (iter.done) {
                  iter4 = iter;
                } else {
                  c9 = 1;
                  c10 = 1;
                  return iter;
                }
              }
            }
            value = iter4.value;
            v = value;
            if (value) {
              c10 = 3;
              let obj5 = { value: v.v, done: true };
              return obj5;
            } else {
              closure_10 = closure_10 + 1;
            }
          }
          iter4 = next(tmp15);
          HermesBuiltin.ensureObject("iterator.next() did not return an object");
          if (!iter4.done) {
            c9 = 1;
            c10 = 1;
            return iter4;
          }
        } catch (tmp39) {
          closure_8 = tmp39;
          if (0 === v) {
            c10 = 3;
            throw tmp39;
          } else {
            c9 = 2;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("../discord_common/js/packages/backoff/retryAsync.tsx");

export default function retryAsync() {
  return obj(...arguments);
};
