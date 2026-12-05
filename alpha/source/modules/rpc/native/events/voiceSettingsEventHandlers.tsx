// Module ID: 16317
// Function ID: 16318
// Name: voiceSettingsEventHandlers
// Dependencies: [16318, 14203, 2]

// Module 16317 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14203 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16318 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
