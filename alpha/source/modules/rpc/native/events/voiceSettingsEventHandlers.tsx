// Module ID: 16177
// Function ID: 16178
// Name: voiceSettingsEventHandlers
// Dependencies: [16178, 14073, 2]

// Module 16177 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14073 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16178 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
