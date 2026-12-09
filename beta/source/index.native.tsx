// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16036, 16, 9, 1244, 16230, 16231, 17, 16233, 20066, 20917, 20919, 20920, 20921, 20922, 20924, 20925, 20926, 20927, 20928, 20929, 20930, 20931, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16230 */;
import installSystrace from "installSystrace" /* 16231 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16036 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79064 = () => {
  let closure_0 = GenerateInvite(f20977[12]).default;
  return (arg0) => closure_0(GenerateInvite, f20977, arg0);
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
const f20967 = () => BackgroundSync(f20967[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79064);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f20968 = () => TTITestAction(f20968[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79064);
}
const Disconnect = "Disconnect";
const f20969 = () => Disconnect(f20969[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79064);
const MarkAsRead = "MarkAsRead";
const f20970 = () => MarkAsRead(f20970[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79064);
const MuteAction = "MuteAction";
const f20971 = () => MuteAction(f20971[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79064);
const ToggleDeafen = "ToggleDeafen";
const f20972 = () => ToggleDeafen(f20972[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79064);
const ToggleSelfMute = "ToggleSelfMute";
const f20973 = () => ToggleSelfMute(f20973[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79064);
const DismissCallAction = "DismissCallAction";
const f20974 = () => DismissCallAction(f20974[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79064);
const DirectReply = "DirectReply";
const f20975 = () => DirectReply(f20975[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79064);
const SelectVoiceChannel = "SelectVoiceChannel";
const f20976 = () => SelectVoiceChannel(f20976[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79064);
const GenerateInvite = "GenerateInvite";
const f20977 = () => GenerateInvite(f20977[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79064);
const result = size.fileFinishedImporting("index.native.tsx");
