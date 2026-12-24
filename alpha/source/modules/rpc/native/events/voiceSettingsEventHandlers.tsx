// Module ID: 16948
// Function ID: 16949
// Name: voiceSettingsEventHandlers
// Dependencies: [16949, 14758, 2]

// Module 16948 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14758 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16949 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
