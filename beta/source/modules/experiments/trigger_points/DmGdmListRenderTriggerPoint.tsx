// Module ID: 18203
// Function ID: 18204
// Name: DmGdmListRenderTriggerPoint
// Dependencies: [5609, 10236, 2]

// Module 18203 (DmGdmListRenderTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5609 */;
import Helpers from "Helpers" /* 10236 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.DM_GDM_LIST_RENDER, { location: "dm/gdm list rendered" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/DmGdmListRenderTriggerPoint.tsx");

export const DmGdmListRenderTriggerPoint = commonTriggerPointConfiguration;
