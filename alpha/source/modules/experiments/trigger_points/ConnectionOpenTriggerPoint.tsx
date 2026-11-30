// Module ID: 15191
// Function ID: 15192
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5662, 15192, 9261, 2]

// Module 15191 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5662 */;
import Helpers from "Helpers" /* 9261 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15192 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
