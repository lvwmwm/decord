// Module ID: 16821
// Function ID: 16822
// Name: voiceSettingsEventHandlers
// Dependencies: [16822, 14629, 2]

// Module 16821 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14629 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16822 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
