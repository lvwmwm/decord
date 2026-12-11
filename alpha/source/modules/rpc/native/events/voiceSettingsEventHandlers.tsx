// Module ID: 16474
// Function ID: 16475
// Name: voiceSettingsEventHandlers
// Dependencies: [16475, 14340, 2]

// Module 16474 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14340 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16475 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
