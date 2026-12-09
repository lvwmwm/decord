// Module ID: 16373
// Function ID: 16374
// Name: voiceSettingsEventHandlers
// Dependencies: [16374, 14247, 2]

// Module 16373 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14247 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16374 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
