// Module ID: 16755
// Function ID: 16756
// Name: voiceSettingsEventHandlers
// Dependencies: [16756, 14514, 2]

// Module 16755 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14514 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16756 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
