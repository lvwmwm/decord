// Module ID: 14226
// Function ID: 14227
// Name: OpenNitroTriggerPoint
// Dependencies: [5745, 10397, 2]

// Module 14226 (OpenNitroTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5745 */;
import Helpers from "Helpers" /* 10397 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_NITRO, { location: "open nitro tab/settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenNitroTriggerPoint.tsx");

export const OpenNitroTriggerPoint = commonTriggerPointConfiguration;
