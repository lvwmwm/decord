// Module ID: 15979
// Function ID: 15980
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5726, 15980, 10388, 2]

// Module 15979 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5726 */;
import Helpers from "Helpers" /* 10388 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15980 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
