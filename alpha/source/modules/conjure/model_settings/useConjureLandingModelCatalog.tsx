// Module ID: 19301
// Function ID: 19302
// Name: useConjureLandingModelCatalog
// Dependencies: [5, 19, 1390, 7944, 1071, 19302, 572, 1288, 504, 2]
// Exports: default

// Module 19301 (useConjureLandingModelCatalog)
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1288 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1390 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 7944 */;
import ConjureLandingModelChoices_mod from "ConjureLandingModelChoices" /* 19302 */;
import Dispatcher from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

let c5, c6, closure_3, currentUser;

let ConjureLandingModelChoices;
let obj = function _loadConjureLandingModelCatalog() {
  let constants;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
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
      let c4;
      try {
        let body;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            body = undefined;
            c4 = 2;
            const HTTP = HTTPUtils.HTTP;
            const obj4 = { url: constants.CONJURE_MODEL_SETTINGS, rejectWithError: true };
            c5 = 3;
            c6 = 1;
            const obj5 = { value: HTTP.get(obj4), done: false };
            return obj5;
          }
        } else if (1 === c5) {
          c4 = 0;
          const tmp25 = closure_3;
          if (closure_130_10 === closure_0) {
            let c9 = null;
          }
          throw tmp25;
        } else {
          if (2 === c5) {
            c4 = 1;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            if (closure_130_10 === closure_0) {
              c9 = null;
            }
            c6 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            body = value.body;
            if (closure_130_10 !== closure_0) {
              c4 = 0;
              if (closure_130_10 === closure_0) {
                c9 = null;
              }
              c6 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              const obj7 = { type: "CONJURE_MODEL_CATALOG_SET", catalog: body };
              obj = closure_130_1(closure_130_2[6]);
              obj.dispatch(obj7);
              c4 = 1;
            }
          }
          c4 = 0;
          if (closure_130_10 === closure_0) {
            c9 = null;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp33) {
        closure_3 = tmp33;
        if (0 === c4) {
          c6 = 3;
          throw tmp33;
        } else if (1 === tmp35) {
          c5 = 1;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const Endpoints = Constants.Endpoints;
obj = { tiers: ConjureLandingModelChoices.CONJURE_LANDING_TIER_SEATS, choices: ConjureLandingModelChoices.landingModelChoices() };
ConjureLandingModelChoices = ConjureLandingModelChoices_mod;
let closure_9 = null;
let closure_10 = 0;
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_10 = closure_10 + 1;
  closure_9 = null;
});
const result = size.fileFinishedImporting("modules/conjure/model_settings/useConjureLandingModelCatalog.tsx");

export default function useConjureLandingModelCatalog() {
  let landingCatalog;
  let stateFromStores;
  obj = stateFromStores(504);
  const items = [UserStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    let tmp2 = true === isStaffResult;
    if (!tmp2) {
      let isStaffPersonalResult;
      if (currentUser != null) {
        isStaffPersonalResult = currentUser.isStaffPersonal();
      }
      tmp2 = true === isStaffPersonalResult;
    }
    return tmp2;
  });
  const items1 = [ConjureModelSettingsStore];
  const obj2 = stateFromStores(504);
  let stateFromStores1 = obj2.useStateFromStores(items1, () => landingCatalog.getLandingCatalog());
  const items2 = [stateFromStores, stateFromStores1];
  const effect = react.useEffect(() => {
    function loadConjureLandingModelCatalog() {
      return closure_1_11(...arguments);
    }
    const tmp = stateFromStores && null == stateFromStores1;
    if (tmp) {
      const tmp6 = null == ConjureModelSettingsStore.getLandingCatalog() && null == closure_9;
      if (tmp6) {
        closure_9 = loadConjureLandingModelCatalog(closure_10);
      }
    }
  }, items2);
  if (!stateFromStores) {
    stateFromStores1 = obj;
  }
  return stateFromStores1;
};
