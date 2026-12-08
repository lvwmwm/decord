// Module ID: 14006
// Function ID: 14007
// Name: OpenNitroTriggerPoint
// Dependencies: [5610, 10244, 2]

// Module 14006 (OpenNitroTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5610 */;
import Helpers from "Helpers" /* 10244 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_NITRO, { location: "open nitro tab/settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenNitroTriggerPoint.tsx");

export const OpenNitroTriggerPoint = commonTriggerPointConfiguration;
