// Module ID: 16632
// Function ID: 16633
// Name: voiceSettingsEventHandlers
// Dependencies: [16633, 14483, 2]

// Module 16632 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14483 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16633 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
