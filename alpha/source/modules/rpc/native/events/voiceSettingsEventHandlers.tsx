// Module ID: 17089
// Function ID: 17090
// Name: voiceSettingsEventHandlers
// Dependencies: [17090, 14923, 2]

// Module 17089 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14923 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 17090 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
