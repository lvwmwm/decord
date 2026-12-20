// Module ID: 16816
// Function ID: 16817
// Name: voiceSettingsEventHandlers
// Dependencies: [16817, 14584, 2]

// Module 16816 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14584 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16817 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
