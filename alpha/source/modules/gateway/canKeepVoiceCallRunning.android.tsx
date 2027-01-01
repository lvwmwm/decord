// Module ID: 16368
// Function ID: 16369
// Name: canKeepVoiceCallRunning
// Dependencies: [17, 1071, 1634, 10064, 2]
// Exports: default

// Module 16368 (canKeepVoiceCallRunning)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import DiscordAppStateDefault from "DiscordAppState" /* 10064 */;
import size from "module_2" /* 2 */;

const NativeModules = react_native.NativeModules;
const AppStates = Constants.AppStates;
const result = size.fileFinishedImporting("modules/gateway/canKeepVoiceCallRunning.android.tsx");

export default function canKeepVoiceCallRunning() {
  let canRunVoiceCallResult;
  const ForegroundServiceModule = NativeModules.ForegroundServiceModule;
  let canRunVoiceCall;
  if (ForegroundServiceModule != null) {
    canRunVoiceCall = ForegroundServiceModule.canRunVoiceCall;
  }
  if (typeof canRunVoiceCall === "function") {
    canRunVoiceCallResult = canRunVoiceCall();
  } else {
    const obj2 = MetaQuestUtils;
    const isMetaQuestResult = obj2.isMetaQuest();
    canRunVoiceCallResult = !isMetaQuestResult;
    if (isMetaQuestResult) {
      const obj = DiscordAppStateDefault;
      canRunVoiceCallResult = obj.getState() !== AppStates.BACKGROUND;
    }
  }
  return canRunVoiceCallResult;
};
