// Module ID: 17474
// Function ID: 17475
// Name: QuestBarRenderedTriggerPoint
// Dependencies: [5745, 10397, 2]

// Module 17474 (QuestBarRenderedTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5745 */;
import Helpers from "Helpers" /* 10397 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.QUEST_BAR_RENDERED, { location: "quest bar rendered" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/QuestBarRenderedTriggerPoint.tsx");

export const QuestBarRenderedTriggerPoint = commonTriggerPointConfiguration;
