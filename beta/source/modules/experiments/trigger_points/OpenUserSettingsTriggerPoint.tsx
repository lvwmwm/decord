// Module ID: 19330
// Function ID: 19331
// Name: OpenUserSettingsTriggerPoint
// Dependencies: [5719, 9318, 2]

// Module 19330 (OpenUserSettingsTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5719 */;
import Helpers from "Helpers" /* 9318 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_USER_SETTINGS, { location: "open user settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenUserSettingsTriggerPoint.tsx");

export const OpenUserSettingsTriggerPoint = commonTriggerPointConfiguration;
