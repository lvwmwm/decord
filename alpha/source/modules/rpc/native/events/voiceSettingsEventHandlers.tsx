// Module ID: 16595
// Function ID: 16596
// Name: voiceSettingsEventHandlers
// Dependencies: [16596, 14446, 2]

// Module 16595 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14446 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16596 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
