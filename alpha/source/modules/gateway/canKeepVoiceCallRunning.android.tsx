// Module ID: 15724
// Function ID: 15725
// Name: canKeepVoiceCallRunning
// Dependencies: [17, 1071, 1631, 9860, 2]
// Exports: default

// Module 15724 (canKeepVoiceCallRunning)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import DiscordAppStateDefault from "DiscordAppState" /* 9860 */;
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
