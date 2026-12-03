// Module ID: 20252
// Function ID: 20253
// Name: VoiceCallTriggerPoint
// Dependencies: [5571, 10103, 20253, 19356, 20254, 20255, 14614, 2]

// Module 20252 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5571 */;
import Helpers from "Helpers" /* 10103 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14614 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19356 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20253 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20254 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20255 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
