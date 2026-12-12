// Module ID: 16502
// Function ID: 16503
// Name: voiceSettingsEventHandlers
// Dependencies: [16503, 14357, 2]

// Module 16502 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14357 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16503 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
