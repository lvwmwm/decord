// Module ID: 15622
// Function ID: 15623
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5658, 15623, 10292, 2]

// Module 15622 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5658 */;
import Helpers from "Helpers" /* 10292 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15623 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
