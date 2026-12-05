// Module ID: 15492
// Function ID: 15493
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5606, 15493, 10231, 2]

// Module 15492 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5606 */;
import Helpers from "Helpers" /* 10231 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15493 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
