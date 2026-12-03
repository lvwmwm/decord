// Module ID: 17015
// Function ID: 17016
// Name: QuestBarRenderedTriggerPoint
// Dependencies: [5571, 10103, 2]

// Module 17015 (QuestBarRenderedTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5571 */;
import Helpers from "Helpers" /* 10103 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.QUEST_BAR_RENDERED, { location: "quest bar rendered" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/QuestBarRenderedTriggerPoint.tsx");

export const QuestBarRenderedTriggerPoint = commonTriggerPointConfiguration;
