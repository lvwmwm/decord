// Module ID: 16503
// Function ID: 16504
// Name: voiceSettingsEventHandlers
// Dependencies: [16504, 14357, 2]

// Module 16503 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14357 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16504 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
