// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16119, 16, 9, 1244, 16313, 16314, 17, 16316, 20194, 21049, 21051, 21052, 21053, 21054, 21056, 21057, 21058, 21059, 21060, 21061, 21062, 21063, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16313 */;
import installSystrace from "installSystrace" /* 16314 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16119 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79589 = () => {
  let closure_0 = GenerateInvite(f21109[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21109, arg0);
};
const polyfillsEnd = TTITracker.default.imports.polyfillsEnd;
polyfillsEnd.record();
const sentryEnd = TTITracker.default.imports.sentryEnd;
sentryEnd.record();
if (isTTITest.isTTITest) {
  installSystrace.installSystrace();
}
const AppRegistry = react_native.AppRegistry;
AppRegistry.registerComponent("Discord", () => require("App").default);
const runnable = AppRegistry.getRunnable("Discord");
AppRegistry.registerRunnable("Discord", () => {
  let args;
  _require = [...arguments];
  return require("executeRunnable").default("Main", () => {
    closure_2(...closure_0);
  });
});
AppRegistry.registerComponent("Share", () => require("AppShare").default);
const runnable2 = AppRegistry.getRunnable("Share");
AppRegistry.registerRunnable("Share", () => {
  let args;
  _require = [...arguments];
  return require("executeRunnable").default("Share", () => closure_3(...closure_0));
});
const BackgroundSync = "BackgroundSync";
const f21099 = () => BackgroundSync(f21099[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79589);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21100 = () => TTITestAction(f21100[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79589);
}
const Disconnect = "Disconnect";
const f21101 = () => Disconnect(f21101[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79589);
const MarkAsRead = "MarkAsRead";
const f21102 = () => MarkAsRead(f21102[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79589);
const MuteAction = "MuteAction";
const f21103 = () => MuteAction(f21103[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79589);
const ToggleDeafen = "ToggleDeafen";
const f21104 = () => ToggleDeafen(f21104[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79589);
const ToggleSelfMute = "ToggleSelfMute";
const f21105 = () => ToggleSelfMute(f21105[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79589);
const DismissCallAction = "DismissCallAction";
const f21106 = () => DismissCallAction(f21106[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79589);
const DirectReply = "DirectReply";
const f21107 = () => DirectReply(f21107[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79589);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21108 = () => SelectVoiceChannel(f21108[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79589);
const GenerateInvite = "GenerateInvite";
const f21109 = () => GenerateInvite(f21109[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79589);
const result = size.fileFinishedImporting("index.native.tsx");
