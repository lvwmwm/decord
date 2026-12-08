// Module ID: 19709
// Function ID: 19710
// Name: OpenUserSettingsTriggerPoint
// Dependencies: [5610, 10244, 2]

// Module 19709 (OpenUserSettingsTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5610 */;
import Helpers from "Helpers" /* 10244 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_USER_SETTINGS, { location: "open user settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenUserSettingsTriggerPoint.tsx");

export const OpenUserSettingsTriggerPoint = commonTriggerPointConfiguration;
