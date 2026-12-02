// Module ID: 16033
// Function ID: 16034
// Name: voiceSettingsEventHandlers
// Dependencies: [16034, 10279, 2]

// Module 16033 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 10279 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16034 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
