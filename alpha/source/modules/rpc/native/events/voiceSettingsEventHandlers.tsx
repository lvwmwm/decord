// Module ID: 16387
// Function ID: 16388
// Name: voiceSettingsEventHandlers
// Dependencies: [16388, 14255, 2]

// Module 16387 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14255 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16388 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
