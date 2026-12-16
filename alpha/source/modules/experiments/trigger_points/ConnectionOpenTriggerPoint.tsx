// Module ID: 15756
// Function ID: 15757
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5730, 15757, 10387, 2]

// Module 15756 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5730 */;
import Helpers from "Helpers" /* 10387 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15757 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
