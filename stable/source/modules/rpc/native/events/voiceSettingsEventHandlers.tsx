// Module ID: 16506
// Function ID: 16507
// Name: voiceSettingsEventHandlers
// Dependencies: [16507, 14362, 2]

// Module 16506 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14362 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16507 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
