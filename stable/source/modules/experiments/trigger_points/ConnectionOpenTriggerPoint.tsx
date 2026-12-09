// Module ID: 15250
// Function ID: 15251
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5719, 15251, 9318, 2]

// Module 15250 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5719 */;
import Helpers from "Helpers" /* 9318 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15251 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
