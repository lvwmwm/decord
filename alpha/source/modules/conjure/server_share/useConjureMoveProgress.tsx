// Module ID: 19275
// Function ID: 19276
// Name: useConjureMoveProgress
// Dependencies: [5, 32, 19, 5311, 5174, 1114, 4451, 19270, 10944, 2]
// Exports: default

// Module 19275 (useConjureMoveProgress)
import intl11 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureProgressSteps from "ConjureProgressSteps" /* 10944 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5174 */;
import size from "module_2" /* 2 */;

let c4, c8, closure_4, guild;

function isAborted(aborted) {
  return aborted.aborted;
}
function waitMs(arg0, aborted) {
  let closure_0 = arg0;
  let closure_1 = aborted;
  if (arg0 > 0) {
    let resolved;
    if (!aborted.aborted) {
      const self = this;
      const self2 = this;
      resolved = new Promise((arg0) => {
        let closure_2;
        closure_0 = arg0;
        function onAbort() {
          clearTimeout(closure_2);
          closure_0();
        }
        const timeout = setTimeout(() => {
          const removed = onAbort.removeEventListener("abort", onAbort);
          closure_0();
        }, closure_0);
        const listener = onAbort.addEventListener("abort", onAbort, { once: true });
      });
    }
    return resolved;
  }
  resolved = Promise.resolve();
}
function moveCopy(name, name2, to) {
  let formatToPlainStringResult;
  let intl;
  let obj2;
  const obj = { title: intl.formatToPlainString(_modDef4451.bdJUQg, obj2), subtitle: null, labels: null };
  intl = intl11.intl;
  obj2 = { projectName: name };
  if (null != name2) {
    let formatToPlainStringResult1;
    let formatToPlainStringResult2;
    if (null != to) {
      const intl5 = tmp(1114).intl;
      const obj3 = { from: name2, to };
      formatToPlainStringResult = intl5.formatToPlainString(tmp3(4451).YMqOtm, obj3);
    }
    obj.subtitle = formatToPlainStringResult;
    const intl6 = tmp(1114).intl;
    const items = [intl6.string(_modDef4451.gYsog5), , ];
    if (null != name2) {
      const intl8 = tmp(1114).intl;
      const obj4 = { from: name2 };
      formatToPlainStringResult1 = intl8.formatToPlainString(tmp3(4451)["68xwBV"], obj4);
    } else {
      const intl7 = tmp(1114).intl;
      formatToPlainStringResult1 = intl7.string(tmp3(4451).b17WhD);
    }
    items[1] = formatToPlainStringResult1;
    if (null != to) {
      const intl10 = tmp(1114).intl;
      const obj5 = { to };
      formatToPlainStringResult2 = intl10.formatToPlainString(tmp3(4451).GaxR37, obj5);
    } else {
      const intl9 = tmp(1114).intl;
      formatToPlainStringResult2 = intl9.string(tmp3(4451).HmKH0M);
    }
    items[2] = formatToPlainStringResult2;
    obj.labels = items;
    return obj;
  }
  if (null != name2) {
    const intl4 = tmp(1114).intl;
    const obj6 = { from: name2 };
    formatToPlainStringResult = intl4.formatToPlainString(tmp3(4451).QJoTEL, obj6);
  } else if (null != to) {
    const intl3 = tmp(1114).intl;
    const obj7 = { to };
    formatToPlainStringResult = intl3.formatToPlainString(tmp3(4451).phqFMV, obj7);
  } else {
    const intl2 = tmp(1114).intl;
    formatToPlainStringResult = intl2.string(tmp3(4451)["+1Em5x"]);
  }
}
let react = react_mod;
const result = size.fileFinishedImporting("modules/conjure/server_share/useConjureMoveProgress.tsx");

export default function useConjureMoveProgress(arg0, arg1, arg2) {
  let closure_5;
  let progress;
  let pending = arg0;
  let closure_1 = arg1;
  let closure_2 = arg2;
  [progress, _slicedToArray] = react.useState(null);
  react = react.useRef(null);
  const effect = react.useEffect(() => {
    let ref;
    return () => {
      const current = ref.current;
      if (current != null) {
        current.abort();
      }
    };
  }, []);
  const items = [arg0, arg1, arg2];
  const items1 = [progress, , , , ];
  ({ pending: arr2[1], project: arr2[2], fromServer: arr2[3] } = arg0);
  items1[4] = arg1;
  const run = react.useCallback(progress(function*(arg0, value) {
    let c1;
    let c2;
    let c3;
    let closure_6;
    let destination;
    let guilds;
    let project;
    let v3;
    if (c8 === 2) {
      c8 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let ref;
        let signal;
        let showStep;
        let closure_9;
        c8 = 2;
        const tmp5 = guild;
        if (0 === guild) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            destination = undefined;
            c1 = undefined;
            let _null;
            c3 = undefined;
            closure_4 = undefined;
            ref = undefined;
            signal = undefined;
            guild = undefined;
            showStep = undefined;
            closure_9 = undefined;
            ({ project, guilds, destination } = pending);
            if (null != project) {
              if (null != destination) {
                let tmp51 = null;
                if (tmp89) {
                  const guild_id = project.guild_id;
                  pending = guild_id;
                  if (guild_id == null) {
                    pending = closure_1;
                  }
                  tmp51 = pending;
                }
                let tmp52 = null;
                if (null != tmp51) {
                  guild = guild.getGuild(tmp51);
                  let name;
                  if (guild != null) {
                    name = guild.name;
                  }
                  c1 = name;
                  if (name == null) {
                    c1 = null;
                  }
                  tmp52 = c1;
                }
                let tmp58 = null;
                if (destination !== pending(_null[7]).CONJURE_MOVE_PERSONAL) {
                  const found = guilds.find((id) => id.id === closure_1_0);
                  let name1;
                  if (found != null) {
                    name1 = found.name;
                  }
                  _null = name1;
                  if (name1 == null) {
                    _null = null;
                  }
                  tmp58 = _null;
                }
                ({ title: c1, subtitle: c2, labels: c3 } = moveCopy(project.name, tmp52, tmp58));
                let num14 = closure_2;
                const tmp62 = moveCopy(project.name, tmp52, tmp58);
                if (closure_2 == null) {
                  num14 = 260;
                  if (tmp2.useReducedMotion) {
                    num14 = 0;
                  }
                }
                closure_4 = num14;
                let num15 = tmp63;
                const tmp65 = num14;
                if (closure_2 == null) {
                  num15 = 240;
                  if (tmp2.useReducedMotion) {
                    num15 = 0;
                  }
                }
                ref = num15;
                const current = ref.current;
                const tmp68 = ref;
                if (current != null) {
                  current.abort();
                }
                const _AbortController = AbortController;
                const self = this;
                const self2 = this;
                const abortController = new AbortController();
                tmp68.current = abortController;
                signal = abortController.signal;
                guild = { step: 0, settled: false };
                showStep = function showStep(step) {
                  let obj2;
                  closure_1_7.step = step;
                  if (!aborted.aborted) {
                    const obj = { title, subtitle, steps: obj2.buildConjureProgressSteps(closure_1_3, step) };
                    obj2 = closure_0(subtitle[8]);
                    num15(obj);
                  }
                };
                showStep(0);
                const tmp74 = (() => {
                  closure_0 = num14(function*(arg0, value) {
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
                      let c3;
                      try {
                        c4 = 2;
                        if (0 === c1) {
                          if (arg0 === 1) {
                            c4 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c4 = 3;
                            const obj3 = { value, done: true };
                            return obj3;
                          } else {
                            c3 = 1;
                            c1 = 2;
                            c4 = 1;
                            const obj4 = { value: tmp.submit(), done: false };
                            return obj4;
                          }
                        } else if (1 === tmp4) {
                          c3 = 0;
                          closure_1_7.settled = true;
                          throw closure_2;
                        } else if (arg0 === 1) {
                          c4 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c3 = 0;
                          closure_1_7.settled = true;
                          c4 = 3;
                          const obj5 = { value, done: true };
                          return obj5;
                        } else {
                          c3 = 0;
                          closure_1_7.settled = true;
                          c4 = 3;
                          const obj = { value, done: true };
                          return obj;
                        }
                      } catch (tmp14) {
                        closure_2 = tmp14;
                        if (0 === c3) {
                          c4 = 3;
                          throw tmp14;
                        } else {
                          c1 = 1;
                        }
                      }
                    }
                  });
                  return function submitMove() {
                    return closure_0(...arguments);
                  };
                })()();
                if (tmp65 > 0) {
                  (() => {
                    closure_0 = num14(function*(arg0, value) {
                      if (c2 === 2) {
                        c2 = 3;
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
                        try {
                          c2 = 2;
                          if (0 === c1) {
                            if (arg0 === 1) {
                              c2 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c2 = 3;
                              const obj3 = { value, done: true };
                              return obj3;
                            } else {
                              closure_0 = tmp3;
                              c1 = 1;
                              c2 = 1;
                              const obj4 = { value: closure_3_9(closure_1_4, closure_1_6), done: false };
                              return obj4;
                            }
                          } else if (1 === c1) {
                            if (arg0 === 1) {
                              c2 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c2 = 3;
                              const obj5 = { value, done: true };
                              return obj5;
                            } else {
                              const settled2 = closure_1_7.settled;
                              const tmp18 = !settled2 && !v3(closure_1_6) && closure_1_7.step < 1;
                              if (tmp18) {
                                closure_1_8(1);
                              }
                              c1 = 2;
                              c2 = 1;
                              const obj6 = { value: closure_3_9(closure_1_4, closure_1_6), done: false };
                              return obj6;
                            }
                          } else if (arg0 === 1) {
                            c2 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c2 = 3;
                            const obj = { value, done: true };
                            return obj;
                          } else {
                            const settled = closure_1_7.settled;
                            const tmp6 = !settled && !v3(closure_1_6) && closure_1_7.step < 2;
                            if (tmp6) {
                              closure_1_8(2);
                            }
                            c2 = 3;
                            return { value: "IconComponent", done: "IconComponent" };
                          }
                        } catch (tmp31) {
                          c2 = 3;
                          throw tmp31;
                        }
                      }
                    });
                    return function advance() {
                      return closure_0(...arguments);
                    };
                  })()();
                }
                guild = 1;
                c8 = 1;
                let obj4 = { value: tmp74, done: false };
                return obj4;
              }
            }
            c8 = 3;
            return { value: null, done: true };
          }
        } else {
          if (1 === tmp5) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              let obj5 = { value, done: true };
              return obj5;
            } else {
              let tmp28;
              closure_9 = value;
              if (null == closure_9) {
                tmp28 = null;
                if (!c8(signal)) {
                  closure_134_4(null);
                  tmp28 = null;
                }
              } else if (c8(signal)) {
                tmp28 = closure_9;
              } else {
                let tmp6 = closure_4;
                if (closure_4 > 0) {
                  if (guild.step < 1) {
                    showStep(1);
                    guild = 2;
                    c8 = 1;
                    let obj6 = { value: waitMs(closure_4, signal), done: false };
                    return obj6;
                  }
                }
                let tmp18 = c8;
                if (c8(signal)) {
                  tmp28 = closure_9;
                } else {
                  const tmp23 = showStep(3);
                  guild = 4;
                  c8 = 1;
                  const obj7 = { value: waitMs(ref, signal), done: false };
                  return obj7;
                }
              }
              c8 = 3;
              const obj8 = { value: tmp28, done: true };
              return obj8;
            }
          } else if (2 === tmp5) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj9 = { value, done: true };
              return obj9;
            }
          } else if (3 === tmp5) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj10 = { value, done: true };
              return obj10;
            }
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj = { value, done: true };
            return obj;
          }
          let tmp11 = guild.step < 2;
          if (tmp11) {
            const tmp14 = c8;
            tmp11 = !c8(signal);
          }
          if (tmp11) {
            const tmp31 = showStep;
            const tmp32 = showStep(2);
            guild = 3;
            c8 = 1;
            const obj11 = { value: waitMs(closure_4, signal), done: false };
            return obj11;
          }
        }
      } catch (tmp76) {
        c8 = 3;
        throw tmp76;
      }
    }
  }), items);
  if (progress == null) {
    progress = react.useMemo(() => {
      let labels;
      let obj2;
      if (null == progress) {
        if (pending.pending) {
          if (null != pending.project) {
            let tmp = null;
            if (pending.fromServer) {
              let guild_id = tmp10.project.guild_id;
              if (guild_id == null) {
                guild_id = closure_1;
              }
              tmp = guild_id;
            }
            let tmp2 = null;
            if (null != tmp) {
              guild = GuildStore.getGuild(tmp);
              let name;
              if (guild != null) {
                name = guild.name;
              }
              if (name == null) {
                name = null;
              }
              tmp2 = name;
            }
            const tmp7 = moveCopy(pending.project.name, tmp2, null);
            const obj = { title: null, subtitle: null, steps: obj2.buildConjureProgressSteps(labels, 1) };
            ({ title: obj.title, subtitle: obj.subtitle } = tmp7);
            labels = tmp7.labels;
            obj2 = ConjureProgressSteps;
            return obj;
          }
        }
      }
      return null;
    }, items1);
  }
  return { progress, run };
};
