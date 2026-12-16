// Module ID: 15754
// Function ID: 15755
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5730, 15755, 10385, 2]

// Module 15754 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5730 */;
import Helpers from "Helpers" /* 10385 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15755 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
