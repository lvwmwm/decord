// Module ID: 17774
// Function ID: 17775
// Name: QuestHomeOpenTriggerPoint
// Dependencies: [5824, 10509, 2]

// Module 17774 (QuestHomeOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5824 */;
import Helpers from "Helpers" /* 10509 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.QUEST_HOME_OPEN, { location: "open quest home" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/QuestHomeOpenTriggerPoint.tsx");

export const QuestHomeOpenTriggerPoint = commonTriggerPointConfiguration;
