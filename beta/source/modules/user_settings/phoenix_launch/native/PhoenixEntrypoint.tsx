// Module ID: 17395
// Function ID: 17396
// Name: PhoenixEntrypoint
// Dependencies: [16358, 17396, 17399, 17394, 2]
// Exports: useIsPhoenixEntrypointVisible

// Module 17395 (PhoenixEntrypoint)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 16358 */;
import PhoenixSwitchEntrypointExperimentDefault from "PhoenixSwitchEntrypointExperiment" /* 17394 */;
import PhoenixLaunchState from "PhoenixLaunchState" /* 17396 */;
import PhoenixRolloutExperimentDefault from "PhoenixRolloutExperiment" /* 17399 */;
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
  const obj3 = PhoenixRolloutExperimentDefault;
  const obj4 = { location: PhoenixSetting };
  const tmp3 = null != obj3.useConfig(obj4, { autoTrackExposure: false }).forcedClient;
  const useConfig = PhoenixSwitchEntrypointExperimentDefault.useConfig;
  const obj5 = { location: PhoenixSetting };
  PhoenixSwitchEntrypointExperimentDefault;
  if (flag) {
    flag = !staffOrDeveloperSettingPredicate;
  }
  if (flag) {
    flag = isPhoenixInstalled;
  }
  if (flag) {
    flag = !tmp3;
  }
  let tmp5 = !tmp3;
  const enabled = useConfig(obj5, { autoTrackExposure: flag }).enabled;
  if (!tmp3) {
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
