// Module ID: 20097
// Function ID: 20098
// Name: VoiceCallTriggerPoint
// Dependencies: [5606, 10231, 20098, 19194, 20099, 20100, 14747, 2]

// Module 20097 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5606 */;
import Helpers from "Helpers" /* 10231 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14747 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19194 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20098 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20099 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20100 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
