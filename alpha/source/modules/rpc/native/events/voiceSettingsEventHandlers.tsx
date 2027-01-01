// Module ID: 17103
// Function ID: 17104
// Name: voiceSettingsEventHandlers
// Dependencies: [17104, 14936, 2]

// Module 17103 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14936 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 17104 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
