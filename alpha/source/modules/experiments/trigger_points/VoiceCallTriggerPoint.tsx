// Module ID: 20693
// Function ID: 20694
// Name: VoiceCallTriggerPoint
// Dependencies: [5824, 10505, 20694, 19762, 20695, 20696, 15303, 2]

// Module 20693 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5824 */;
import Helpers from "Helpers" /* 10505 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 15303 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19762 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20694 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20695 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20696 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
