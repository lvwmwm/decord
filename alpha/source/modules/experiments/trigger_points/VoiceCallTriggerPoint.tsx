// Module ID: 20571
// Function ID: 20572
// Name: VoiceCallTriggerPoint
// Dependencies: [5726, 10388, 20572, 19647, 20573, 20574, 15185, 2]

// Module 20571 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5726 */;
import Helpers from "Helpers" /* 10388 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15185 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19647 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20572 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20573 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20574 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
