// Module ID: 16352
// Function ID: 16353
// Name: conjureServerWidgetConsent
// Dependencies: [5, 8025, 11028, 1392, 11035, 16353, 8029, 11029, 11032, 8068, 1114, 11031, 4499, 1245, 15461, 6042, 8070, 1384, 2]
// Exports: addOwnConjureWidgetToProfile, getConjureServerWidgetConsentRequest, isLoadedProfile, isTurningOnConjureServerWidget

// Module 16352 (conjureServerWidgetConsent)
import intl2 from "intl" /* 1114 */;
import URLUtilsDefault from "URLUtils" /* 1384 */;
import ConjurePlatformUtilsDefault from "ConjurePlatformUtils" /* 8068 */;
import UserWidgetLimits from "UserWidgetLimits" /* 11031 */;
import WidgetActionCreatorsDefault from "WidgetActionCreators" /* 11032 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserProfileStore from "UserProfileStore" /* 8025 */;
import WidgetStore from "WidgetStore" /* 11028 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureServerWidgetStore from "ConjureServerWidgetStore" /* 11035 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c8, c9, closure_6, currentUser, project_id;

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
          return { value: "JSON", done: null };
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
              return { value: "JSON", done: null };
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
      function isOwnProfileLoaded() {
        currentUser = currentUser.getCurrentUser();
        let id;
        if (currentUser != null) {
          id = currentUser.id;
        }
        let tmp3 = null != id;
        if (tmp3) {
          userProfile = userProfile.getUserProfile(id);
          tmp3 = null != userProfile && null == userProfile.fetchError;
        }
        return tmp3;
      }
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let flag;
          c2 = 2;
          let tmp3 = c3;
          if (0 === c3) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              return { value, done: true };
            } else {
              const self4 = this;
              const self3 = this;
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
                  const tmp23Result = require("WidgetUtils");
                  addWidgetToPendingResult = tmp23Result.addWidgetToPending(applicationWidget);
                }
                c2 = 3;
                return { value: addWidgetToPendingResult, done: true };
              } else if (isOwnProfileLoaded()) {
                const tmp23Result3 = require("WidgetUtils");
                const savedWidgets = tmp23Result3.getSavedWidgets();
                const found = savedWidgets.filter((getUniqueKey) => {
                  const uniqueKey = getUniqueKey.getUniqueKey();
                  return uniqueKey !== applicationWidget.getUniqueKey();
                });
                const tmp23Result4 = require("WidgetUtils");
                flag = !tmp23Result4.isWidgetLimitReached(found);
                const isWidgetLimitReachedResult = tmp23Result4.isWidgetLimitReached(found);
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
              } else {
                const _Error = Error;
                const self = this;
                const self2 = this;
                const error = new Error("The profile has not loaded");
                throw error;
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
        } catch (tmp18) {
          c2 = 3;
          throw tmp18;
        }
      }
    })();
  });
  return obj(...arguments);
};
function showWidgetLimitToast() {
  let PnKwcR;
  let formatToPlainString;
  let obj2;
  obj = { text: formatToPlainString(PnKwcR, obj2), variant: "critical" };
  const showToast = ConjurePlatformUtilsDefault.showToast;
  ConjurePlatformUtilsDefault;
  const intl = intl2.intl;
  formatToPlainString = intl.formatToPlainString;
  obj2 = { maxWidgets: UserWidgetLimits.USER_WIDGETS_MAX_LENGTH };
  PnKwcR = intl2.t.PnKwcR;
  showToast(obj);
}
obj = function _addOwnConjureWidgetToProfile() {
  obj = _asyncToGenerator(async (value) => {
    let c4 = 0;
    let c5 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      let intl;
      if (c5 === 2) {
        c5 = 3;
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
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp4;
              value = false;
              c3 = 1;
              c4 = 2;
              c5 = 1;
              const obj4 = { value: addConjureWidgetToProfile(value), done: false };
              return obj4;
            }
          } else if (1 === c4) {
            c3 = 0;
            const obj5 = { text: intl.string(closure_130_1(closure_130_2[12]).to9Sp4), variant: "critical" };
            const showToast = closure_130_1(closure_130_2[9]).showToast;
            closure_130_1(closure_130_2[9]);
            intl = closure_130_0(closure_130_2[10]).intl;
            showToast(obj5);
            c5 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            return { value, done: true };
          } else {
            c3 = 0;
            const tmp6 = value;
            if (!tmp6) {
              closure_130_12();
            }
            c5 = 3;
            return { value, done: true };
          }
        } catch (tmp19) {
          if (0 === c3) {
            c5 = 3;
            throw tmp19;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _exchangeAndAdd() {
  obj = _asyncToGenerator(async (arg0, value, arg2, arg3) => {
    let intl;
    let obj3;
    function exchangeConsentCode() {
      return closure_1_8(...arguments);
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
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "JSON", done: null };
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
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_5 = tmp;
            let closure_4 = tmp4;
            closure_0 = closure_1;
            closure_1 = closure_3;
            closure_2 = false;
            c7 = 1;
            c8 = 2;
            c9 = 1;
            const obj6 = { value: exchangeConsentCode(closure_0, closure_2), done: false };
            return obj6;
          }
        } else if (1 === c8) {
          c7 = 0;
          const obj7 = { text: intl.string(closure_133_1(closure_133_2[12]).to9Sp4), variant: "critical" };
          const showToast = closure_133_1(closure_133_2[9]).showToast;
          const tmp29 = closure_133_1(closure_133_2[9]);
          intl = closure_133_0(closure_133_2[10]).intl;
          showToast(obj7);
          c9 = 3;
          const obj8 = { value: undefined, done: true };
          return obj8;
        } else if (2 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            c9 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            c8 = 3;
            c9 = 1;
            const obj10 = { value: closure_133_10(closure_0), done: false };
            return obj10;
          }
        } else {
          if (3 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              c9 = 3;
              const obj11 = { value, done: true };
              return obj11;
            } else {
              closure_2 = value;
              c7 = 0;
              const tmp47 = closure_2;
              if (tmp47) {
                c7 = 2;
                if (closure_1 != null) {
                  closure_1();
                }
                c7 = 0;
              } else {
                closure_133_12();
                c9 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else if (4 === c8) {
            c7 = 0;
            closure_3 = closure_6;
            const obj2 = closure_133_1(closure_133_2[13]);
            obj2.captureException(closure_3);
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            obj = { value, done: true };
            return obj;
          }
          c8 = 5;
          c9 = 1;
          const obj12 = { value: obj3.refreshApplicationWidget(closure_0), done: false };
          obj3 = closure_133_0(closure_133_2[14]);
          return obj12;
        }
      } catch (tmp39) {
        closure_6 = tmp39;
        if (0 === c7) {
          c9 = 3;
          throw tmp39;
        } else if (1 === tmp41) {
          c8 = 1;
        } else {
          c8 = 4;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _finishTurnOn() {
  obj = _asyncToGenerator(async (arg0, value, arg2, arg3) => {
    function exchangeAndAdd() {
      return closure_1_14(...arguments);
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
        return { value: "JSON", done: null };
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
          closure_133_9.delete(closure_0);
          throw closure_6;
        } else if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 0;
          closure_133_9.delete(closure_0);
          c9 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c7 = 0;
          closure_133_9.delete(closure_0);
        }
        c9 = 3;
        return { value: "JSON", done: null };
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

export function isTurningOnConjureServerWidget(application_id) {
  return set.has(application_id);
}
export function isLoadedProfile(userProfile) {
  return null != userProfile && null == userProfile.fetchError;
}
export { addConjureWidgetToProfile };
export function addOwnConjureWidgetToProfile() {
  return obj(...arguments);
}
export function getConjureServerWidgetConsentRequest(clientId, arg1, arg2) {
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
            return closure_1_15(...arguments);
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
