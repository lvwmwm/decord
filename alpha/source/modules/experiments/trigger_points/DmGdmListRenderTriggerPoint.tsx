// Module ID: 17792
// Function ID: 17793
// Name: DmGdmListRenderTriggerPoint
// Dependencies: [5662, 9261, 2]

// Module 17792 (DmGdmListRenderTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5662 */;
import Helpers from "Helpers" /* 9261 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.DM_GDM_LIST_RENDER, { location: "dm/gdm list rendered" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/DmGdmListRenderTriggerPoint.tsx");

export const DmGdmListRenderTriggerPoint = commonTriggerPointConfiguration;
