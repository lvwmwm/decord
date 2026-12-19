// Module ID: 20563
// Function ID: 20564
// Name: VoiceCallTriggerPoint
// Dependencies: [5726, 10388, 20564, 19639, 20565, 20566, 15137, 2]

// Module 20563 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5726 */;
import Helpers from "Helpers" /* 10388 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15137 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19639 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20564 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20565 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20566 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
