// Module ID: 16936
// Function ID: 16937
// Name: voiceSettingsEventHandlers
// Dependencies: [16937, 14746, 2]

// Module 16936 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14746 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16937 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
