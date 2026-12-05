// Module ID: 19650
// Function ID: 19651
// Name: OpenUserSettingsTriggerPoint
// Dependencies: [5606, 10231, 2]

// Module 19650 (OpenUserSettingsTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5606 */;
import Helpers from "Helpers" /* 10231 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_USER_SETTINGS, { location: "open user settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenUserSettingsTriggerPoint.tsx");

export const OpenUserSettingsTriggerPoint = commonTriggerPointConfiguration;
