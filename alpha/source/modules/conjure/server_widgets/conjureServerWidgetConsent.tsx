// Module ID: 15722
// Function ID: 15723
// Name: conjureServerWidgetConsent
// Dependencies: [5, 14832, 15711, 15723, 7790, 14837, 14840, 1113, 4338, 14839, 1244, 14948, 5823, 7831, 1382, 2]
// Exports: getConjureServerWidgetConsentRequest, isTurningOnConjureServerWidget

// Module 15722 (conjureServerWidgetConsent)
import URLUtilsDefault from "URLUtils" /* 1382 */;
import WidgetActionCreatorsDefault from "WidgetActionCreators" /* 14840 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import WidgetStore from "WidgetStore" /* 14832 */;
import ConjureServerWidgetStore from "ConjureServerWidgetStore" /* 15711 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c8, c9, closure_6, project_id;

let obj = function _exchangeConsentCode() {
  obj = _asyncToGenerator(async (project_id, code) => {
    let c3 = 0;
    let c4 = 0;
    return (async function(arg0, value) {
      let obj4;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              project_id = undefined;
              const _fetch = fetch;
              const _HermesInternal2 = HermesInternal;
              const request = { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(obj4) };
              const _JSON = JSON;
              obj4 = { project_id, code };
              const obj5 = require("conjureWorkerOrigin");
              const combined = "" + obj5.getConjureWorkerOrigin() + "/agent/widget-consent";
              c3 = 1;
              c4 = 1;
              const obj6 = { value: fetch(combined, request), done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            return { value, done: true };
          } else {
            project_id = value;
            if (project_id.ok) {
              c4 = 3;
              return { value: "JSON", done: "JSON" };
            } else {
              const _Error = Error;
              const _HermesInternal = HermesInternal;
              const self = this;
              const self2 = this;
              const error = new Error("widget consent failed (" + project_id.status + ")");
              throw error;
            }
          }
        } catch (tmp12) {
          c4 = 3;
          throw tmp12;
        }
      }
    })();
  });
  return obj(...arguments);
};
function addConjureWidgetToProfile() {
  return obj(...arguments);
}
obj = function _addConjureWidgetToProfile() {
  obj = _asyncToGenerator(async (applicationId) => {
    let c3 = 0;
    let c2 = 0;
    return (async function(arg0, value) {
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          let flag;
          c2 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              return { value, done: true };
            } else {
              const self2 = this;
              const self = this;
              const obj4 = { applicationId };
              const applicationWidget = new require("UserProfileApplicationWidgetTypes").ApplicationWidget(obj4);
              const obj11 = WidgetStore;
              if (WidgetStore.hasPendingChanges()) {
                const pendingWidgets = obj11.getPendingWidgets();
                closure_1 = pendingWidgets;
                if (pendingWidgets == null) {
                  closure_1 = [];
                }
                let addWidgetToPendingResult = closure_1.some((getUniqueKey) => {
                  const uniqueKey = getUniqueKey.getUniqueKey();
                  return uniqueKey === applicationWidget.getUniqueKey();
                });
                if (!addWidgetToPendingResult) {
                  const tmp20Result = require("WidgetUtils");
                  addWidgetToPendingResult = tmp20Result.addWidgetToPending(applicationWidget);
                }
                c2 = 3;
                return { value: addWidgetToPendingResult, done: true };
              } else {
                const tmp20Result3 = require("WidgetUtils");
                const savedWidgets = tmp20Result3.getSavedWidgets();
                const found = savedWidgets.filter((getUniqueKey) => {
                  const uniqueKey = getUniqueKey.getUniqueKey();
                  return uniqueKey !== applicationWidget.getUniqueKey();
                });
                const tmp20Result4 = require("WidgetUtils");
                flag = !tmp20Result4.isWidgetLimitReached(found);
                const isWidgetLimitReachedResult = tmp20Result4.isWidgetLimitReached(found);
                if (flag) {
                  const items = [applicationWidget];
                  const savePendingWidgets = WidgetActionCreatorsDefault.savePendingWidgets;
                  WidgetActionCreatorsDefault;
                  HermesBuiltin.arraySpread(items, found, 1);
                  c3 = 1;
                  c2 = 1;
                  const obj6 = { value: savePendingWidgets(items), done: false };
                  return obj6;
                }
              }
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else {
            flag = true;
            if (arg0 === 2) {
              c2 = 3;
              return { value, done: true };
            }
          }
          c2 = 3;
          return { value: flag, done: true };
        } catch (tmp15) {
          c2 = 3;
          throw tmp15;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _exchangeAndAdd() {
  obj = _asyncToGenerator(async (arg0, value, arg2, arg3) => {
    let PnKwcR;
    let c3;
    let c4;
    let formatToPlainString;
    let intl2;
    let obj14;
    let obj5;
    function exchangeConsentCode() {
      return closure_1_6(...arguments);
    }
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    let closure_3 = arg3;
    if (c9 === 2) {
      c9 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      let c7;
      try {
        let closure_5;
        c9 = 2;
        if (0 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_4 = tmp4;
            c3 = undefined;
            c4 = undefined;
            ({ onTurnedOn: c3, showToast: c4 } = closure_3);
            closure_5 = undefined;
            c8 = 1;
            c9 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_5 = false;
            c7 = 1;
            c8 = 3;
            c9 = 1;
            const obj7 = { value: exchangeConsentCode(closure_0, closure_2), done: false };
            return obj7;
          }
        } else if (2 === c8) {
          c7 = 0;
          const obj8 = { text: intl2.string(closure_133_1(closure_133_2[8]).to9Sp4), variant: "critical" };
          intl2 = closure_133_0(closure_133_2[7]).intl;
          c4(obj8);
          c9 = 3;
          const obj9 = { value: undefined, done: true };
          return obj9;
        } else if (3 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            c9 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            c8 = 4;
            c9 = 1;
            const obj11 = { value: closure_133_8(closure_1), done: false };
            return obj11;
          }
        } else {
          if (4 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              c9 = 3;
              const obj12 = { value, done: true };
              return obj12;
            } else {
              closure_5 = value;
              c7 = 0;
              const tmp55 = closure_5;
              if (tmp55) {
                c7 = 2;
                if (c3 != null) {
                  c3();
                }
                c7 = 0;
              } else {
                const obj13 = { text: formatToPlainString(PnKwcR, obj14), variant: "critical" };
                const intl = closure_133_0(closure_133_2[7]).intl;
                formatToPlainString = intl.formatToPlainString;
                obj14 = { maxWidgets: closure_133_0(closure_133_2[9]).USER_WIDGETS_MAX_LENGTH };
                PnKwcR = closure_133_0(closure_133_2[7]).t.PnKwcR;
                c4(obj13);
                c9 = 3;
                return { value: "JSON", done: "JSON" };
              }
            }
          } else if (5 === c8) {
            c7 = 0;
            const obj2 = closure_133_1(closure_133_2[10]);
            obj2.captureException(closure_6);
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            obj = { value, done: true };
            return obj;
          }
          c8 = 6;
          c9 = 1;
          const obj15 = { value: obj5.refreshApplicationWidget(closure_1), done: false };
          obj5 = closure_133_0(closure_133_2[11]);
          return obj15;
        }
      } catch (tmp47) {
        closure_6 = tmp47;
        if (0 === c7) {
          c9 = 3;
          throw tmp47;
        } else if (1 === tmp49) {
          c8 = 2;
        } else {
          c8 = 5;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _finishTurnOn() {
  obj = _asyncToGenerator(async (arg0, value, arg2, arg3) => {
    function exchangeAndAdd() {
      return closure_1_10(...arguments);
    }
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    let closure_3 = arg3;
    if (c9 === 2) {
      c9 = 3;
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
      let c7;
      try {
        c9 = 2;
        if (0 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_5 = tmp;
            let closure_4 = tmp4;
            closure_0 = closure_1;
            if (!set.has(closure_1)) {
              set.add(closure_1);
              c7 = 1;
              c8 = 2;
              c9 = 1;
              const obj4 = { value: exchangeAndAdd(closure_0, closure_1, closure_2, closure_3), done: false };
              return obj4;
            }
          }
        } else if (1 === c8) {
          c7 = 0;
          closure_133_7.delete(closure_0);
          throw closure_6;
        } else if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 0;
          closure_133_7.delete(closure_0);
          c9 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c7 = 0;
          closure_133_7.delete(closure_0);
        }
        c9 = 3;
        return { value: "JSON", done: "JSON" };
      } catch (tmp28) {
        closure_6 = tmp28;
        if (0 === c7) {
          c9 = 3;
          throw tmp28;
        } else {
          c8 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const set = new Set();
const result = size.fileFinishedImporting("modules/conjure/server_widgets/conjureServerWidgetConsent.tsx");

export function isTurningOnConjureServerWidget(arg0) {
  return set.has(arg0);
}
export { addConjureWidgetToProfile };
export function getConjureServerWidgetConsentRequest(clientId, arg1) {
  let id;
  let items;
  _require = clientId;
  let closure_1 = arg1;
  let tmp = arg2;
  if (arg2 === undefined) {
    const project = ConjureServerWidgetStore.getProject(clientId);
    id = undefined;
    if (project != null) {
      id = project.id;
    }
    tmp = id;
  }
  id = tmp;
  let tmp6 = null;
  if (null != tmp) {
    obj = {
      clientId,
      scopes: items,
      responseType: "code",
      redirectUri: "https://127.0.0.1",
      integrationType: require("ApplicationIntegrationType").ApplicationIntegrationType.GUILD_INSTALL,
      callback(location) {
          function finishTurnOn() {
            return closure_1_11(...arguments);
          }
          let str = location.location;
          const toURLSafe = URLUtilsDefault.toURLSafe;
          URLUtilsDefault;
          if (str == null) {
            str = "";
          }
          const toURLSafeResult = toURLSafe(str);
          let value;
          if (toURLSafeResult != null) {
            const searchParams = toURLSafeResult.searchParams;
            value = searchParams.get("code");
          }
          if (null != value) {
            finishTurnOn(id, clientId, value, closure_1);
          }
          return true;
        }
    };
    items = [require("OAuth2Scopes").OAuth2Scopes.IDENTIFY, require("OAuth2Scopes").OAuth2Scopes.APPLICATION_IDENTITIES_WRITE];
    tmp6 = obj;
  }
  return tmp6;
}
