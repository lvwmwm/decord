// Module ID: 16375
// Function ID: 16376
// Name: voiceSettingsEventHandlers
// Dependencies: [16376, 14249, 2]

// Module 16375 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14249 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16376 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
