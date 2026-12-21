// Module ID: 17636
// Function ID: 17637
// Name: QuestHomeOpenTriggerPoint
// Dependencies: [5726, 10388, 2]

// Module 17636 (QuestHomeOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5726 */;
import Helpers from "Helpers" /* 10388 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.QUEST_HOME_OPEN, { location: "open quest home" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/QuestHomeOpenTriggerPoint.tsx");

export const QuestHomeOpenTriggerPoint = commonTriggerPointConfiguration;
