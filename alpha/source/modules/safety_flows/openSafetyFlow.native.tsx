// Module ID: 20808
// Function ID: 20809
// Name: openSafetyFlow
// Dependencies: [5, 5029, 1071, 20809, 20217, 20306, 5754, 20248, 20810, 8156, 20811, 2124, 2]
// Exports: openSafetyFlow

// Module 20808 (openSafetyFlow)
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5029 */;
import size from "module_2" /* 2 */;

let c6;

let obj = function _openSafetyFlow() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_4;
    let obj14;
    let obj2;
    let obj5;
    let obj9;
    let requiredAction;
    function getInitialScreenForTask(task_type) {
      let UPDATE_APP;
      if (task_type.task_type === closure_1_0(task[3]).TaskType.AGE_VERIFICATION) {
        UPDATE_APP = tmp(tmp2[3]).SafetyFlowScreens.AGE_VERIFICATION;
      } else if (task_type.task_type === closure_1_0(task[3]).TaskType.PARENTAL_CONSENT_CONNECTION) {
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
    if (1 === c6) {
      if (arg0 === 1) {
        let c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        if (requiredAction == null) {
          requiredAction = closure_131_4.getAction();
        }
        if (requiredAction !== closure_131_5.REQUIRE_SAFETY_FLOWS) {
          const obj8 = { location: closure_131_0(closure_131_2[5]).LEGACY_REQUIRED_ACTIONS_LOCATION_NATIVE, requiredAction };
          const shouldUseSafetyFlowsForRequiredAction = closure_131_0(closure_131_2[4]).shouldUseSafetyFlowsForRequiredAction;
          const tmp85 = closure_131_0(closure_131_2[4]);
          if (!shouldUseSafetyFlowsForRequiredAction(obj8)) {
            const obj13 = closure_131_1(closure_131_2[6]);
            obj13.popWithKey(closure_131_0(closure_131_2[5]).SAFETY_FLOWS_MODAL_KEY);
          }
        }
        let c5 = 1;
        c6 = 3;
        c7 = 1;
        const obj10 = { value: obj14.settleAppStoreConsentReinstatement(), done: false };
        obj14 = closure_131_0(closure_131_2[7]);
        return obj10;
      }
    } else if (2 === c6) {
      c5 = 0;
      const pushLazy2 = closure_131_1(closure_131_2[6]).pushLazy;
      const obj11 = { task: null, initialScreen: closure_131_0(closure_131_2[3]).SafetyFlowScreens.ERROR };
      const tmp40 = closure_131_1(closure_131_2[6]);
      const tmp45 = closure_131_0(closure_131_2[11])(closure_131_2[10], closure_131_2.paths);
      pushLazy2(tmp45, obj11, closure_131_0(closure_131_2[5]).SAFETY_FLOWS_MODAL_KEY);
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
        const obj15 = { value: obj9.getCurrentTask(), done: false };
        obj9 = closure_131_0(closure_131_2[8]);
        return obj15;
      } else {
        c5 = 0;
        c7 = 3;
        return { value: "JSON", done: "JSON" };
      }
    } else {
      let task;
      if (4 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj16 = { value, done: true };
          return obj16;
        } else {
          task = value;
          if (null == task) {
            c5 = 0;
            c7 = 3;
            return { value: "JSON", done: "JSON" };
          } else {
            const obj20 = closure_131_0(closure_131_2[7]);
            if (!obj20.isAppStoreConsentReinstatementEnabledForSession()) {
              if (task.task_type === closure_131_0(closure_131_2[3]).TaskType.APP_STORE_PARENTAL_REVOCATION) {
                c6 = 5;
                c7 = 1;
                const obj17 = { value: obj5.settleAppStoreAgeSignalReport(), done: false };
                obj5 = closure_131_0(closure_131_2[9]);
                return obj17;
              }
            }
          }
        }
      } else if (5 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj18 = { value, done: true };
          return obj18;
        } else {
          c6 = 6;
          c7 = 1;
          const obj19 = { value: obj2.getCurrentTask(), done: false };
          obj2 = closure_131_0(closure_131_2[8]);
          return obj19;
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
        if (null == value) {
          c5 = 0;
          c7 = 3;
          return { value: "JSON", done: "JSON" };
        }
      }
      let initialScreen = getInitialScreenForTask(task);
      const pushLazy = closure_131_1(closure_131_2[6]).pushLazy;
      const obj21 = { task, initialScreen };
      const tmp22 = closure_131_1(closure_131_2[6]);
      const tmp27 = closure_131_0(closure_131_2[11])(closure_131_2[10], closure_131_2.paths);
      pushLazy(tmp27, obj21, closure_131_0(closure_131_2[5]).SAFETY_FLOWS_MODAL_KEY);
      c5 = 0;
    }
    await "JSON";
    initialScreen = tmp;
    task = tmp4;
    let obj6 = closure_0;
    if (closure_0 === undefined) {
      obj6 = {};
    }
    requiredAction = obj6.requiredAction;
    return "formatToPlainString";
  });
  return obj(...arguments);
};
const UserRequiredActions = Constants.UserRequiredActions;
const result = size.fileFinishedImporting("modules/safety_flows/openSafetyFlow.native.tsx");

export function openSafetyFlow() {
  return obj(...arguments);
}
