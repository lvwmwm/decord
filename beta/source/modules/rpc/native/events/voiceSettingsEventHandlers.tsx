// Module ID: 15976
// Function ID: 15977
// Name: voiceSettingsEventHandlers
// Dependencies: [15977, 10222, 2]

// Module 15976 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 10222 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 15977 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
