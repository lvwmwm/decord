// Module ID: 20216
// Function ID: 20217
// Name: VoiceCallTriggerPoint
// Dependencies: [5624, 10257, 20217, 19304, 20218, 20219, 14825, 2]

// Module 20216 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5624 */;
import Helpers from "Helpers" /* 10257 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14825 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19304 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20217 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20218 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20219 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
