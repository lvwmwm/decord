// Module ID: 14192
// Function ID: 14193
// Name: OpenNitroTriggerPoint
// Dependencies: [5730, 10387, 2]

// Module 14192 (OpenNitroTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5730 */;
import Helpers from "Helpers" /* 10387 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_NITRO, { location: "open nitro tab/settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenNitroTriggerPoint.tsx");

export const OpenNitroTriggerPoint = commonTriggerPointConfiguration;
