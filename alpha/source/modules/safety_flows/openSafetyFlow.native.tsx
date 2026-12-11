// Module ID: 21014
// Function ID: 21015
// Name: openSafetyFlow
// Dependencies: [5, 5084, 1071, 21015, 20419, 20509, 5809, 20450, 21016, 8221, 21017, 2125, 2]
// Exports: openSafetyFlow

// Module 21014 (openSafetyFlow)
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5084 */;
import size from "module_2" /* 2 */;

let c6, c7;

let obj = function _openSafetyFlow() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj14;
    let obj2;
    let obj5;
    let obj9;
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
        return { value: "IconComponent", done: "IconComponent" };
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
              const obj6 = {};
            }
            requiredAction = undefined;
            task = undefined;
            initialScreen = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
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
              c5 = 1;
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
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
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
                  return { value: "IconComponent", done: "IconComponent" };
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
                return { value: "IconComponent", done: "IconComponent" };
              }
            }
            initialScreen = getInitialScreenForTask(task);
            const pushLazy = closure_131_1(closure_131_2[6]).pushLazy;
            const obj21 = { task, initialScreen };
            const tmp22 = closure_131_1(closure_131_2[6]);
            const tmp27 = closure_131_0(closure_131_2[11])(closure_131_2[10], closure_131_2.paths);
            pushLazy(tmp27, obj21, closure_131_0(closure_131_2[5]).SAFETY_FLOWS_MODAL_KEY);
            c5 = 0;
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp67) {
        let closure_4 = tmp67;
        if (0 === c5) {
          c7 = 3;
          throw tmp67;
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
