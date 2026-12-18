// Module ID: 14257
// Function ID: 14258
// Name: OpenNitroTriggerPoint
// Dependencies: [5754, 10415, 2]

// Module 14257 (OpenNitroTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5754 */;
import Helpers from "Helpers" /* 10415 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_NITRO, { location: "open nitro tab/settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenNitroTriggerPoint.tsx");

export const OpenNitroTriggerPoint = commonTriggerPointConfiguration;
