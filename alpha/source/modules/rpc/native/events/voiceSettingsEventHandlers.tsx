// Module ID: 16456
// Function ID: 16457
// Name: voiceSettingsEventHandlers
// Dependencies: [16457, 14323, 2]

// Module 16456 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14323 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16457 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
