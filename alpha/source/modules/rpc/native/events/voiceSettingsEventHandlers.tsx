// Module ID: 16949
// Function ID: 16950
// Name: voiceSettingsEventHandlers
// Dependencies: [16950, 14758, 2]

// Module 16949 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14758 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16950 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
