// Module ID: 18216
// Function ID: 18217
// Name: DmGdmListRenderTriggerPoint
// Dependencies: [5610, 10244, 2]

// Module 18216 (DmGdmListRenderTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5610 */;
import Helpers from "Helpers" /* 10244 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.DM_GDM_LIST_RENDER, { location: "dm/gdm list rendered" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/DmGdmListRenderTriggerPoint.tsx");

export const DmGdmListRenderTriggerPoint = commonTriggerPointConfiguration;
