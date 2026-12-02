// Module ID: 15249
// Function ID: 15250
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5719, 15250, 9318, 2]

// Module 15249 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5719 */;
import Helpers from "Helpers" /* 9318 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15250 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
