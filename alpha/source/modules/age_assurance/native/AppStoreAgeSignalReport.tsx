// Module ID: 8394
// Function ID: 8395
// Name: AppStoreAgeSignalReport
// Dependencies: [5, 1392, 2127, 1071, 8395, 8246, 1245, 8399, 8400, 8406, 8407, 8410, 6065, 1383, 2]
// Exports: beginAppStoreAgeSignalReport, isAppStoreAgeSignalColdLaunch, isAppStoreAgeSignalLaunchPending, queueAppStoreAgeSignalSubmit, resumeAppStoreAgeSignalReport, startPendingAppStoreAgeSignalReport

// Module 8394 (AppStoreAgeSignalReport)
import Constants from "Constants" /* 1071 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import AppStoreAgeSignalSupport from "AppStoreAgeSignalSupport" /* 8246 */;
import AppStoreAgeAssurance from "AppStoreAgeAssurance" /* 8395 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserStore from "UserStore" /* 1392 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import size from "module_2" /* 2 */;

let c1, c2, c4, c5, c7, closure_8, connection;

let obj = function _collectAgeSignal() {
  obj = _asyncToGenerator(async (arg0, value) => {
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
        let closure_0;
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
            let closure_1 = tmp;
            closure_0 = tmp4;
            c3 = 1;
            const obj5 = { firstAgeGate: AppStoreAgeSignalSupport.MIN_AGE_GATE, secondAgeGate: AppStoreAgeSignalSupport.ADULT_AGE_GATE };
            const getAgeSignals = AppStoreAgeAssurance.default.getAgeSignals;
            const _default = AppStoreAgeAssurance.default;
            c4 = 2;
            c5 = 1;
            const obj6 = { value: getAgeSignals(obj5), done: false };
            return obj6;
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_0 = closure_2;
          const obj7 = { tags: { source: "parental_consent_manager", step: "collect_age_signal" } };
          const obj3 = closure_129_1(closure_129_2[6]);
          obj3.captureException(closure_0, obj7);
          c5 = 3;
          return { value: null, done: true };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          c3 = 0;
          c5 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp13) {
        closure_2 = tmp13;
        if (0 === c3) {
          c5 = 3;
          throw tmp13;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _performAgeCheck() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj12;
    let obj20;
    let obj8;
    let tmp;
    let tmp3;
    function collectAgeSignal() {
      return closure_1_10(...arguments);
    }
    function hasAgeSignalToSubmit(ageLower) {
      let tmp = null != ageLower.ageLower || null != ageLower.ageUpper;
      if ("android" === ageLower.platform) {
        let tmp3 = "SHARED" === ageLower.googleAgeSignalsStatus;
        const tmp2 = null != ageLower.googleInstallId && "" !== ageLower.googleInstallId;
        if (tmp3) {
          if (!tmp) {
            tmp = tmp2;
          }
          tmp3 = tmp;
        }
        return tmp3;
      } else {
        return tmp;
      }
    }
    if (c5 === 2) {
      c5 = 3;
      const str2 = "Generator functions may not be called on executing generators";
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
      let c3;
      let closure_2;
      try {
        let closure_0;
        let closure_3;
        let closure_4;
        let closure_5;
        let submitted;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_1 = tmp;
            closure_0 = undefined;
            closure_2 = undefined;
            closure_3 = undefined;
            closure_4 = undefined;
            closure_5 = undefined;
            submitted = "failed";
            c3 = 2;
            c4 = 3;
            c5 = 1;
            const obj7 = { value: collectAgeSignal(), done: false };
            return obj7;
          }
        } else if (1 === c4) {
          c3 = 0;
          const obj29 = closure_129_0(closure_129_2[11]);
          const result = obj29.trackAgeSignalReported("app_start", submitted, closure_0);
          throw closure_2;
        } else {
          if (2 === c4) {
            c3 = 1;
            let closure_6 = closure_2;
            const obj9 = { tags: { source: "parental_consent_manager", step: "perform_age_check" } };
            const obj26 = closure_129_1(closure_129_2[6]);
            obj26.captureException(closure_6, obj9);
          } else if (3 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const obj24 = closure_129_0(closure_129_2[11]);
              const result1 = obj24.trackAgeSignalReported("app_start", submitted, closure_0);
              c5 = 3;
              const obj11 = { value, done: true };
              return obj11;
            } else {
              closure_2 = value;
              if (null == closure_2) {
                c3 = 0;
                const obj23 = closure_129_0(closure_129_2[11]);
                const result2 = obj23.trackAgeSignalReported("app_start", submitted, closure_0);
                c5 = 3;
                return { value: "JSON", done: null };
              } else {
                if (!hasAgeSignalToSubmit(closure_2)) {
                  const obj16 = closure_129_0(closure_129_2[7]);
                  if (obj16.isAppStoreAgeSignalLocalSkipEnabled("AppStoreAgeSignalReport.performAgeCheck")) {
                    submitted = "local_skip";
                    c3 = 0;
                    const obj17 = closure_129_0(closure_129_2[11]);
                    const result3 = obj17.trackAgeSignalReported("app_start", submitted, closure_0);
                    c5 = 3;
                    return { value: "JSON", done: null };
                  }
                }
                const obj18 = closure_129_0(closure_129_2[8]);
                if (obj18.isAgeSignalCached(closure_2)) {
                  submitted = "cache_hit";
                  c3 = 0;
                  const obj22 = closure_129_0(closure_129_2[11]);
                  const result4 = obj22.trackAgeSignalReported("app_start", submitted, closure_0);
                  c5 = 3;
                  return { value: "JSON", done: null };
                } else {
                  const obj19 = closure_129_0(closure_129_2[9]);
                  const result5 = obj19.warmAgeSignalAttestation();
                  c4 = 4;
                  c5 = 1;
                  const obj13 = { value: obj20.getAgeSignalChallenge(), done: false };
                  obj20 = closure_129_0(closure_129_2[9]);
                  return obj13;
                }
              }
            }
          } else if (4 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const obj14 = closure_129_0(closure_129_2[11]);
              const result6 = obj14.trackAgeSignalReported("app_start", submitted, closure_0);
              c5 = 3;
              const obj15 = { value, done: true };
              return obj15;
            } else {
              closure_3 = value;
              c4 = 5;
              c5 = 1;
              const obj21 = { value: obj12.getAgeSignalIntegrityToken(closure_3, closure_2), done: false };
              obj12 = closure_129_0(closure_129_2[9]);
              return obj21;
            }
          } else if (5 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const obj10 = closure_129_0(closure_129_2[11]);
              const result7 = obj10.trackAgeSignalReported("app_start", submitted, closure_0);
              c5 = 3;
              const obj25 = { value, done: true };
              return obj25;
            } else {
              closure_4 = value;
              c4 = 6;
              c5 = 1;
              const obj27 = { value: obj8.getAppStoreAgeSignalAssertion(closure_2), done: false };
              obj8 = closure_129_0(closure_129_2[9]);
              return obj27;
            }
          } else if (6 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const obj6 = closure_129_0(closure_129_2[11]);
              const result8 = obj6.trackAgeSignalReported("app_start", submitted, closure_0);
              c5 = 3;
              const obj30 = { value, done: true };
              return obj30;
            } else {
              closure_5 = value;
              const obj4 = closure_129_0(closure_129_2[10]);
              const str = "app_start";
              c4 = 7;
              c5 = 1;
              const obj31 = { value: obj4.submitAgeSignal(closure_2, closure_4, "app_start", closure_5), done: false };
              return obj31;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            const obj2 = closure_129_0(closure_129_2[11]);
            const result9 = obj2.trackAgeSignalReported("app_start", submitted, closure_0);
            c5 = 3;
            const obj32 = { value, done: true };
            return obj32;
          } else {
            closure_0 = value;
            submitted = "submitted";
            obj = closure_129_0(closure_129_2[8]);
            const result10 = obj.recordAgeSignalSubmitted(closure_2, closure_0);
            c3 = 1;
          }
          c3 = 0;
          const obj28 = closure_129_0(closure_129_2[11]);
          const result11 = obj28.trackAgeSignalReported("app_start", submitted, closure_0);
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp125) {
        closure_2 = tmp125;
        if (0 === c3) {
          c5 = 3;
          throw tmp125;
        } else if (1 === tmp127) {
          c4 = 1;
        } else {
          c4 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
function mustWaitForForeground() {
  obj = PlatformUtils;
  const isAndroidResult = obj.isAndroid() && AppStateStore.getState() !== AppStates.ACTIVE;
  return isAndroidResult;
}
const AppStates = Constants.AppStates;
let closure_7 = null;
let c8 = null;
let c9 = 0;
let result = size.fileFinishedImporting("modules/age_assurance/native/AppStoreAgeSignalReport.tsx");

export function isAppStoreAgeSignalColdLaunch() {
  return 1 === c9;
}
export function isAppStoreAgeSignalLaunchPending() {
  return 0 === c9;
}
export function queueAppStoreAgeSignalSubmit(submitUserInitiatedAgeSignal) {
  function settle() {
    return obj(...arguments);
  }
  let closure_0 = submitUserInitiatedAgeSignal;
  obj = function _settle() {
    obj = _asyncToGenerator(async (arg0, value) => {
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
          return { value: "JSON", done: null };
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
              let closure_0 = tmp3;
              const items = [closure_2_2];
              c1 = 1;
              c2 = 1;
              const obj4 = { value: Promise.allSettled(items), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            if (c8 === closure_128_4) {
              c8 = null;
            }
            c2 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp10) {
          c2 = 3;
          throw tmp10;
        }
      }
    });
    return obj(...arguments);
  };
  let closure_1 = closure_8;
  const tmp = obj(function*(arg0, value) {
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
        return { value: "JSON", done: null };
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
            let closure_0 = tmp3;
            if (null != closure_1) {
              c1 = 1;
              c2 = 1;
              const obj4 = { value: tmp4, done: false };
              return obj4;
            }
          }
        } else if (1 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj5 = { value, done: true };
            return obj5;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c2 = 3;
          obj = { value, done: true };
          return obj;
        }
        c1 = 2;
        c2 = 1;
        const obj7 = { value: closure_128_0(), done: false };
        return obj7;
      } catch (tmp8) {
        c2 = 3;
        throw tmp8;
      }
    }
  })();
  let closure_2 = tmp;
  const tmp2 = settle();
  let closure_4 = tmp2;
  closure_8 = tmp2;
  return tmp;
}
export function beginAppStoreAgeSignalReport() {
  connection = connection + 1;
  closure_7 = { connection, until: "post_connection_open" };
}
export function startPendingAppStoreAgeSignalReport() {
  let _run;
  let obj2;
  let until;
  if (obj2 != null) {
    until = tmp.until;
  }
  if ("post_connection_open" === until) {
    obj2 = null;
    connection = tmp.connection;
    let tmp6 = null != UserStore.getCurrentUser();
    if (tmp6) {
      obj = connection(_run[5]);
      let result = obj.isAppStoreAgeSignalSupported();
      const tmp3 = connection;
      const tmp4 = _run;
      if (result) {
        const tmp3Result = tmp3(tmp4[12]);
        result = tmp3Result.shouldCollectAppStoreSignal();
      }
      tmp6 = result;
    }
    if (tmp6) {
      const obj3 = connection(_run[13]);
      const isAndroidResult = obj3.isAndroid() && AppStateStore.getState() !== AppStates.ACTIVE;
      if (isAndroidResult) {
        obj2 = { connection, until: "foreground" };
      } else {
        _run = function _run() {
          obj = _asyncToGenerator(async (arg0, value) => {
            function performAgeCheck() {
              return closure_1_11(...arguments);
            }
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
                c5 = 2;
                if (0 === c4) {
                  if (arg0 === 1) {
                    c5 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c5 = 3;
                    const obj3 = { value, done: true };
                    return obj3;
                  } else {
                    closure_1 = tmp;
                    let closure_0 = tmp;
                    c3 = 1;
                    if (null != closure_2_1) {
                      c4 = 2;
                      c5 = 1;
                      const obj4 = { value: tmp26, done: false };
                      return obj4;
                    }
                  }
                } else if (1 === c4) {
                  c3 = 0;
                  const tmp22 = closure_2;
                  if (c8 === closure_129_3) {
                    c8 = null;
                  }
                  throw tmp22;
                } else if (2 === c4) {
                  if (arg0 === 1) {
                    c5 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c3 = 0;
                    if (c8 === closure_129_3) {
                      c8 = null;
                    }
                    c5 = 3;
                    const obj5 = { value, done: true };
                    return obj5;
                  } else if (closure_129_0 !== closure_1_9) {
                    c3 = 0;
                    if (c8 === closure_129_3) {
                      c8 = null;
                    }
                    c5 = 3;
                    return { value: "JSON", done: null };
                  } else if (closure_1_12()) {
                    const obj6 = { connection: closure_129_0, until: "foreground" };
                    c3 = 0;
                    if (c8 === closure_129_3) {
                      c8 = null;
                    }
                    c5 = 3;
                    const obj7 = { value: undefined, done: true };
                    return obj7;
                  }
                } else if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 0;
                  if (c8 === closure_129_3) {
                    c8 = null;
                  }
                  c5 = 3;
                  obj = { value, done: true };
                  return obj;
                } else {
                  c3 = 0;
                  if (c8 === closure_129_3) {
                    c8 = null;
                  }
                  c5 = 3;
                  return { value: "JSON", done: null };
                }
                c4 = 3;
                c5 = 1;
                const obj8 = { value: performAgeCheck(), done: false };
                return obj8;
              } catch (tmp28) {
                closure_2 = tmp28;
                if (0 === c3) {
                  c5 = 3;
                  throw tmp28;
                } else {
                  c4 = 1;
                }
              }
            }
          });
          return obj(...arguments);
        };
        let closure_1 = closure_8;
        const tmp13 = (function run() {
          return obj(...arguments);
        })();
        let closure_3 = tmp13;
        closure_8 = tmp13;
      }
    }
  }
}
export function resumeAppStoreAgeSignalReport() {
  const tmp = c7;
  let until;
  if (c7 != null) {
    until = tmp.until;
  }
  if ("foreground" === until) {
    c7 = null;
    let tmp6 = null != UserStore.getCurrentUser();
    if (tmp6) {
      const tmp3 = connection;
      const tmp4 = obj;
      obj = connection(obj[5]);
      let result = obj.isAppStoreAgeSignalSupported();
      if (result) {
        const tmp3Result = tmp3(tmp4[12]);
        result = tmp3Result.shouldCollectAppStoreSignal();
      }
      tmp6 = result;
    }
    if (tmp6) {
      connection = tmp.connection;
      obj = function _run() {
        obj = _asyncToGenerator(async (arg0, value) => {
          function performAgeCheck() {
            return closure_1_11(...arguments);
          }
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
              c5 = 2;
              if (0 === c4) {
                if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  closure_1 = tmp;
                  let closure_0 = tmp;
                  c3 = 1;
                  if (null != closure_2_1) {
                    c4 = 2;
                    c5 = 1;
                    const obj4 = { value: tmp26, done: false };
                    return obj4;
                  }
                }
              } else if (1 === c4) {
                c3 = 0;
                const tmp22 = closure_2;
                if (c8 === closure_129_3) {
                  c8 = null;
                }
                throw tmp22;
              } else if (2 === c4) {
                if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 0;
                  if (c8 === closure_129_3) {
                    c8 = null;
                  }
                  c5 = 3;
                  const obj5 = { value, done: true };
                  return obj5;
                } else if (closure_129_0 !== closure_1_9) {
                  c3 = 0;
                  if (c8 === closure_129_3) {
                    c8 = null;
                  }
                  c5 = 3;
                  return { value: "JSON", done: null };
                } else if (closure_1_12()) {
                  const obj6 = { connection: closure_129_0, until: "foreground" };
                  c3 = 0;
                  if (c8 === closure_129_3) {
                    c8 = null;
                  }
                  c5 = 3;
                  const obj7 = { value: undefined, done: true };
                  return obj7;
                }
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                if (c8 === closure_129_3) {
                  c8 = null;
                }
                c5 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                c3 = 0;
                if (c8 === closure_129_3) {
                  c8 = null;
                }
                c5 = 3;
                return { value: "JSON", done: null };
              }
              c4 = 3;
              c5 = 1;
              const obj8 = { value: performAgeCheck(), done: false };
              return obj8;
            } catch (tmp28) {
              closure_2 = tmp28;
              if (0 === c3) {
                c5 = 3;
                throw tmp28;
              } else {
                c4 = 1;
              }
            }
          }
        });
        return obj(...arguments);
      };
      let closure_1 = closure_8;
      const tmp8 = (function run() {
        return obj(...arguments);
      })();
      let closure_3 = tmp8;
      closure_8 = tmp8;
    }
  }
}
