// Module ID: 19701
// Function ID: 19702
// Name: OpenUserSettingsTriggerPoint
// Dependencies: [5609, 10236, 2]

// Module 19701 (OpenUserSettingsTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5609 */;
import Helpers from "Helpers" /* 10236 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_USER_SETTINGS, { location: "open user settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenUserSettingsTriggerPoint.tsx");

export const OpenUserSettingsTriggerPoint = commonTriggerPointConfiguration;
