// Module ID: 16102
// Function ID: 16103
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5822, 16103, 10503, 2]

// Module 16102 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5822 */;
import Helpers from "Helpers" /* 10503 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 16103 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
