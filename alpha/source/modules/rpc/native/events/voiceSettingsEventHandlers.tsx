// Module ID: 16414
// Function ID: 16415
// Name: voiceSettingsEventHandlers
// Dependencies: [16415, 14279, 2]

// Module 16414 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14279 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16415 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
