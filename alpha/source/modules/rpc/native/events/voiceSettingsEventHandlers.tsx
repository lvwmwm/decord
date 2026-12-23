// Module ID: 16938
// Function ID: 16939
// Name: voiceSettingsEventHandlers
// Dependencies: [16939, 14748, 2]

// Module 16938 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14748 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16939 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
