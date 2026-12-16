// Module ID: 16597
// Function ID: 16598
// Name: voiceSettingsEventHandlers
// Dependencies: [16598, 14448, 2]

// Module 16597 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14448 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16598 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
