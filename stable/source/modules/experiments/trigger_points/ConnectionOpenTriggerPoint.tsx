// Module ID: 15538
// Function ID: 15539
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5609, 15539, 10236, 2]

// Module 15538 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5609 */;
import Helpers from "Helpers" /* 10236 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15539 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
