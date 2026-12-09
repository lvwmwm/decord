// Module ID: 19764
// Function ID: 19765
// Name: OpenUserSettingsTriggerPoint
// Dependencies: [5624, 10257, 2]

// Module 19764 (OpenUserSettingsTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5624 */;
import Helpers from "Helpers" /* 10257 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_USER_SETTINGS, { location: "open user settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenUserSettingsTriggerPoint.tsx");

export const OpenUserSettingsTriggerPoint = commonTriggerPointConfiguration;
