// Module ID: 20264
// Function ID: 20265
// Name: VoiceCallTriggerPoint
// Dependencies: [5658, 10292, 20265, 19351, 20266, 20267, 14868, 2]

// Module 20264 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5658 */;
import Helpers from "Helpers" /* 10292 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14868 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19351 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20265 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20266 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20267 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
