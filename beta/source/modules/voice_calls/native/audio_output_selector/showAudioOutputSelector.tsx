// Module ID: 9503
// Function ID: 9504
// Name: showAudioOutputSelector
// Dependencies: [17, 9504, 1383, 5832, 9505, 2128, 2]
// Exports: showAudioOutputSelector

// Module 9503 (showAudioOutputSelector)
import react_native from "react-native" /* 17 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import VoicePanelHeaderConstants from "VoicePanelHeaderConstants" /* 9504 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2128);
const NativeModules = react_native.NativeModules;
let closure_4 = VoicePanelHeaderConstants.VOICE_PANEL_AUDIO_OUTPUT_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/voice_calls/native/audio_output_selector/showAudioOutputSelector.tsx");

export function showAudioOutputSelector(channelId, isConnectedToVoiceChannel) {
  const obj = PlatformUtils;
  const tmp2 = dependencyMap;
  if (obj.isAndroid()) {
    const obj3 = { channelId, isConnectedToVoiceChannel };
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(9505, tmp2.paths), closure_4, obj3);
  } else {
    const AudioRoutePicker = NativeModules.AudioRoutePicker;
    if (AudioRoutePicker != null) {
      AudioRoutePicker.showAudioPicker();
    }
  }
}
