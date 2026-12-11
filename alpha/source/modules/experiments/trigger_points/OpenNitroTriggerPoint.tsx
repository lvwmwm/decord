// Module ID: 14070
// Function ID: 14071
// Name: OpenNitroTriggerPoint
// Dependencies: [5658, 10292, 2]

// Module 14070 (OpenNitroTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5658 */;
import Helpers from "Helpers" /* 10292 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_NITRO, { location: "open nitro tab/settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenNitroTriggerPoint.tsx");

export const OpenNitroTriggerPoint = commonTriggerPointConfiguration;
