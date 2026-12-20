// Module ID: 16507
// Function ID: 16508
// Name: voiceSettingsEventHandlers
// Dependencies: [16508, 14363, 2]

// Module 16507 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14363 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16508 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
