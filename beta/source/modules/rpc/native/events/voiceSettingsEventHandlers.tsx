// Module ID: 15975
// Function ID: 15976
// Name: voiceSettingsEventHandlers
// Dependencies: [15976, 10222, 2]

// Module 15975 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 10222 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 15976 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
