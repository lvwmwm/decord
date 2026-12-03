// Module ID: 16909
// Function ID: 16910
// Name: QuestHomeOpenTriggerPoint
// Dependencies: [5571, 10103, 2]

// Module 16909 (QuestHomeOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5571 */;
import Helpers from "Helpers" /* 10103 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.QUEST_HOME_OPEN, { location: "open quest home" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/QuestHomeOpenTriggerPoint.tsx");

export const QuestHomeOpenTriggerPoint = commonTriggerPointConfiguration;
