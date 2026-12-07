// Module ID: 13998
// Function ID: 13999
// Name: OpenNitroTriggerPoint
// Dependencies: [5607, 10234, 2]

// Module 13998 (OpenNitroTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5607 */;
import Helpers from "Helpers" /* 10234 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_NITRO, { location: "open nitro tab/settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenNitroTriggerPoint.tsx");

export const OpenNitroTriggerPoint = commonTriggerPointConfiguration;
