// Module ID: 20240
// Function ID: 20241
// Name: OpenUserSettingsTriggerPoint
// Dependencies: [5822, 10503, 2]

// Module 20240 (OpenUserSettingsTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5822 */;
import Helpers from "Helpers" /* 10503 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_USER_SETTINGS, { location: "open user settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenUserSettingsTriggerPoint.tsx");

export const OpenUserSettingsTriggerPoint = commonTriggerPointConfiguration;
