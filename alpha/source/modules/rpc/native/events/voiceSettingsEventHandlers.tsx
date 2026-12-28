// Module ID: 16957
// Function ID: 16958
// Name: voiceSettingsEventHandlers
// Dependencies: [16958, 14762, 2]

// Module 16957 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14762 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16958 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
