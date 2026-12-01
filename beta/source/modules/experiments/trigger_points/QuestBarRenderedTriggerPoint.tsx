// Module ID: 16792
// Function ID: 16793
// Name: QuestBarRenderedTriggerPoint
// Dependencies: [5662, 9261, 2]

// Module 16792 (QuestBarRenderedTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5662 */;
import Helpers from "Helpers" /* 9261 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.QUEST_BAR_RENDERED, { location: "quest bar rendered" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/QuestBarRenderedTriggerPoint.tsx");

export const QuestBarRenderedTriggerPoint = commonTriggerPointConfiguration;
