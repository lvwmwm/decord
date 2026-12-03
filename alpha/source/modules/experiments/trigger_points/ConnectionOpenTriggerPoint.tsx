// Module ID: 15352
// Function ID: 15353
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5571, 15353, 10103, 2]

// Module 15352 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5571 */;
import Helpers from "Helpers" /* 10103 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15353 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
