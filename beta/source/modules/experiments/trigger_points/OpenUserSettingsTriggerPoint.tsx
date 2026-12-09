// Module ID: 19690
// Function ID: 19691
// Name: OpenUserSettingsTriggerPoint
// Dependencies: [5607, 10234, 2]

// Module 19690 (OpenUserSettingsTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5607 */;
import Helpers from "Helpers" /* 10234 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_USER_SETTINGS, { location: "open user settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenUserSettingsTriggerPoint.tsx");

export const OpenUserSettingsTriggerPoint = commonTriggerPointConfiguration;
