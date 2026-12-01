// Module ID: 19707
// Function ID: 19708
// Name: VoiceCallTriggerPoint
// Dependencies: [5662, 9261, 19708, 18820, 19709, 19710, 14489, 2]

// Module 19707 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5662 */;
import Helpers from "Helpers" /* 9261 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14489 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 18820 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 19708 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 19709 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 19710 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
