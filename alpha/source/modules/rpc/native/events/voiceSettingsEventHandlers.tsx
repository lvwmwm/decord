// Module ID: 16813
// Function ID: 16814
// Name: voiceSettingsEventHandlers
// Dependencies: [16814, 14583, 2]

// Module 16813 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14583 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16814 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
