// Module ID: 16245
// Function ID: 16246
// Name: voiceSettingsEventHandlers
// Dependencies: [16246, 14138, 2]

// Module 16245 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14138 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16246 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
