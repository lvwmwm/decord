// Module ID: 17619
// Function ID: 17620
// Name: PhoenixEntrypoint
// Dependencies: [16577, 17620, 17618, 2]
// Exports: useIsPhoenixEntrypointVisible

// Module 17619 (PhoenixEntrypoint)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 16577 */;
import PhoenixSwitchEntrypointExperimentDefault from "PhoenixSwitchEntrypointExperiment" /* 17618 */;
import PhoenixLaunchState from "PhoenixLaunchState" /* 17620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixEntrypoint.tsx");

export function useIsPhoenixEntrypointVisible(PhoenixSetting, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const obj = useIsStaffOrDeveloperSettingPredicate;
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
