// Module ID: 21436
// Function ID: 21437
// Name: openSafetyFlow
// Dependencies: [5, 5244, 1071, 21437, 15706, 20883, 5973, 20824, 21438, 21439, 2128, 2]
// Exports: openSafetyFlow

// Module 21436 (openSafetyFlow)
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5244 */;
import size from "module_2" /* 2 */;

let c6, c7;

let obj = function _openSafetyFlow() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let obj7;
    function getInitialScreenForTask(task_type) {
      let UPDATE_APP;
      if (task_type.task_type === closure_1_0(task[3]).TaskType.PARENTAL_CONSENT_CONNECTION) {
        UPDATE_APP = tmp(tmp2[3]).SafetyFlowScreens.PARENTAL_CONSENT_CONNECTION;
      } else if (task_type.task_type === closure_1_0(task[3]).TaskType.APP_STORE_PARENTAL_REVOCATION) {
        UPDATE_APP = tmp(tmp2[3]).SafetyFlowScreens.APP_STORE_PARENTAL_REVOCATION;
      } else if (null != closure_1_0(task[3]).TASK_TYPE_TO_SCREENS[task_type.task_type]) {
        UPDATE_APP = tmp(tmp2[3]).SafetyFlowScreens.OVERVIEW;
      } else {
        UPDATE_APP = tmp(tmp2[3]).SafetyFlowScreens.UPDATE_APP;
      }
      return UPDATE_APP;
    }
    let closure_0 = arg0;
    if (c7 === 2) {
      c7 = 3;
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
      let c5;
      try {
        let initialScreen;
        let task;
        let requiredAction;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            initialScreen = tmp;
            task = tmp4;
            requiredAction = undefined;
            if (closure_0 === undefined) {
              const obj5 = {};
            }
            requiredAction = undefined;
            task = undefined;
            initialScreen = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "formatToPlainString", done: null };
          }
        } else {
          if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              if (requiredAction == null) {
                requiredAction = closure_131_4.getAction();
              }
              if (requiredAction !== closure_131_5.REQUIRE_SAFETY_FLOWS) {
                const obj9 = { location: closure_131_0(closure_131_2[5]).LEGACY_REQUIRED_ACTIONS_LOCATION_NATIVE, requiredAction };
                const shouldUseSafetyFlowsForRequiredAction = closure_131_0(closure_131_2[4]).shouldUseSafetyFlowsForRequiredAction;
                const tmp70 = closure_131_0(closure_131_2[4]);
                if (!shouldUseSafetyFlowsForRequiredAction(obj9)) {
                  const obj6 = closure_131_1(closure_131_2[6]);
                  obj6.popWithKey(closure_131_0(closure_131_2[5]).SAFETY_FLOWS_MODAL_KEY);
                }
              }
              c5 = 1;
              c6 = 3;
              c7 = 1;
              const obj10 = { value: obj7.settleAppStoreConsentReinstatement(), done: false };
              obj7 = closure_131_0(closure_131_2[7]);
              return obj10;
            }
          } else if (2 === c6) {
            c5 = 0;
            const pushLazy = closure_131_1(closure_131_2[6]).pushLazy;
            const obj11 = { task: null, initialScreen: closure_131_0(closure_131_2[3]).SafetyFlowScreens.ERROR };
            const tmp12 = closure_131_1(closure_131_2[6]);
            const tmp17 = closure_131_0(closure_131_2[10])(closure_131_2[9], closure_131_2.paths);
            pushLazy(tmp17, obj11, closure_131_0(closure_131_2[5]).SAFETY_FLOWS_MODAL_KEY);
          } else if (3 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              const obj12 = { value, done: true };
              return obj12;
            } else if (value) {
              c6 = 4;
              c7 = 1;
              const obj13 = { value: obj2.getCurrentTask(), done: false };
              obj2 = closure_131_0(closure_131_2[8]);
              return obj13;
            } else {
              c5 = 0;
              c7 = 3;
              return { value: "JSON", done: null };
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            task = value;
            if (null == task) {
              c5 = 0;
              c7 = 3;
              return { value: "JSON", done: null };
            } else {
              initialScreen = getInitialScreenForTask(task);
              const pushLazy2 = closure_131_1(closure_131_2[6]).pushLazy;
              const obj14 = { task, initialScreen };
              const tmp53 = closure_131_1(closure_131_2[6]);
              const tmp58 = closure_131_0(closure_131_2[10])(closure_131_2[9], closure_131_2.paths);
              pushLazy2(tmp58, obj14, closure_131_0(closure_131_2[5]).SAFETY_FLOWS_MODAL_KEY);
              c5 = 0;
            }
          }
          c7 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp39) {
        let closure_4 = tmp39;
        if (0 === c5) {
          c7 = 3;
          throw tmp39;
        } else {
          c6 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const UserRequiredActions = Constants.UserRequiredActions;
const result = size.fileFinishedImporting("modules/safety_flows/openSafetyFlow.native.tsx");

export function openSafetyFlow() {
  return obj(...arguments);
}
