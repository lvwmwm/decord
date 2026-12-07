// Module ID: 15537
// Function ID: 15538
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5607, 15538, 10234, 2]

// Module 15537 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5607 */;
import Helpers from "Helpers" /* 10234 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15538 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
