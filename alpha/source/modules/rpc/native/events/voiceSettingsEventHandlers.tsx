// Module ID: 16374
// Function ID: 16375
// Name: voiceSettingsEventHandlers
// Dependencies: [16375, 14247, 2]

// Module 16374 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14247 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16375 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
