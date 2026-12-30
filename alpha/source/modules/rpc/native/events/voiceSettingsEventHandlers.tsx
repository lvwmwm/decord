// Module ID: 17068
// Function ID: 17069
// Name: voiceSettingsEventHandlers
// Dependencies: [17069, 14842, 2]

// Module 17068 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14842 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 17069 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
