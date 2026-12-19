// Module ID: 14258
// Function ID: 14259
// Name: PhoenixEntrypoint
// Dependencies: [5, 9820, 14259, 14260, 14264, 2]
// Exports: getIsPhoenixEntrypointVisible, useIsPhoenixEntrypointVisible

// Module 14258 (PhoenixEntrypoint)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 14259 */;
import PhoenixLaunchState from "PhoenixLaunchState" /* 14260 */;
import PhoenixSwitchEntrypointExperimentDefault from "PhoenixSwitchEntrypointExperiment" /* 14264 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import DeveloperExperimentStore from "DeveloperExperimentStore" /* 9820 */;
import size from "module_2" /* 2 */;

let closure_3, closure_4, obj6;

function shouldTrackSwitchExposure(arg0, isStaffOrDeveloper) {
  const isInstalled = arg0 && !isStaffOrDeveloper.isStaffOrDeveloper && isStaffOrDeveloper.isInstalled && !isStaffOrDeveloper.isRolloutForced;
  return isInstalled;
}
function isEntrypointVisible(isRolloutForced, arg1) {
  let tmp = !isRolloutForced.isRolloutForced && isRolloutForced.isInstalled;
  if (tmp) {
    tmp = isRolloutForced.isStaffOrDeveloper || arg1;
  }
  return tmp;
}
let obj = function _getIsPhoenixEntrypointVisible() {
  obj = _asyncToGenerator(async (_location) => {
    let closure_1 = arg1;
    let c5 = 0;
    let c6 = 0;
    const iter = (async (arg0, value) => {
      let obj4;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          let flag;
          let closure_2;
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
              closure_3 = tmp;
              flag = closure_1;
              if (closure_1 === undefined) {
                flag = false;
              }
              closure_2 = undefined;
              c5 = 1;
              c6 = 1;
              return { value: "formatToPlainString", done: true };
            }
          } else if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              c5 = 2;
              c6 = 1;
              obj6 = { isStaffOrDeveloper: closure_132_4.isDeveloper };
              const obj7 = { value: obj4.getPhoenixInstallState(), done: false };
              obj4 = closure_132_0(closure_132_2[3]);
              return obj7;
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            return { value, done: true };
          } else {
            const merged = Object.assign(value);
            closure_2 = obj6;
            const obj9 = { location: _location };
            const obj10 = { autoTrackExposure: closure_132_5(flag, closure_2) };
            const getConfig = closure_132_1(closure_132_2[4]).getConfig;
            closure_132_1(closure_132_2[4]);
            c6 = 3;
            obj = { value: closure_132_6(closure_2, getConfig(obj9, obj10).enabled), done: true };
            return obj;
          }
        } catch (tmp10) {
          c6 = 3;
          throw tmp10;
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixEntrypoint.tsx");

export function useIsPhoenixEntrypointVisible(PhoenixSetting, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  obj = useIsStaffOrDeveloperSettingPredicate;
  let staffOrDeveloperSettingPredicate = obj.useStaffOrDeveloperSettingPredicate();
  const obj2 = PhoenixLaunchState;
  const isPhoenixInstalled = obj2.useIsPhoenixInstalled();
  const obj3 = PhoenixLaunchState;
  const isPhoenixRolloutForced = obj3.useIsPhoenixRolloutForced();
  const useConfig = PhoenixSwitchEntrypointExperimentDefault.useConfig;
  const obj4 = { location: PhoenixSetting };
  PhoenixSwitchEntrypointExperimentDefault;
  if (flag) {
    flag = !staffOrDeveloperSettingPredicate;
  }
  if (flag) {
    flag = isPhoenixInstalled;
  }
  if (flag) {
    flag = !isPhoenixRolloutForced;
  }
  let tmp5 = !isPhoenixRolloutForced;
  const enabled = useConfig(obj4, { autoTrackExposure: flag }).enabled;
  if (!isPhoenixRolloutForced) {
    tmp5 = isPhoenixInstalled;
  }
  if (tmp5) {
    if (!staffOrDeveloperSettingPredicate) {
      staffOrDeveloperSettingPredicate = enabled;
    }
    tmp5 = staffOrDeveloperSettingPredicate;
  }
  return tmp5;
}
export function getIsPhoenixEntrypointVisible() {
  return obj(...arguments);
}
