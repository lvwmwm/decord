// Module ID: 20493
// Function ID: 20494
// Name: VoiceCallTriggerPoint
// Dependencies: [5730, 10387, 20494, 19566, 20495, 20496, 14996, 2]

// Module 20493 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5730 */;
import Helpers from "Helpers" /* 10387 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14996 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19566 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20494 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20495 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20496 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
