// Module ID: 16246
// Function ID: 16247
// Name: voiceSettingsEventHandlers
// Dependencies: [16247, 14139, 2]

// Module 16246 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14139 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16247 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
