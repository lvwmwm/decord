// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16038, 16, 9, 1244, 16232, 16233, 17, 16235, 20075, 20926, 20928, 20929, 20930, 20931, 20933, 20934, 20935, 20936, 20937, 20938, 20939, 20940, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16232 */;
import installSystrace from "installSystrace" /* 16233 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16038 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79122 = () => {
  let closure_0 = GenerateInvite(f20986[12]).default;
  return (arg0) => closure_0(GenerateInvite, f20986, arg0);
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
const f20976 = () => BackgroundSync(f20976[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79122);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f20977 = () => TTITestAction(f20977[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79122);
}
const Disconnect = "Disconnect";
const f20978 = () => Disconnect(f20978[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79122);
const MarkAsRead = "MarkAsRead";
const f20979 = () => MarkAsRead(f20979[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79122);
const MuteAction = "MuteAction";
const f20980 = () => MuteAction(f20980[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79122);
const ToggleDeafen = "ToggleDeafen";
const f20981 = () => ToggleDeafen(f20981[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79122);
const ToggleSelfMute = "ToggleSelfMute";
const f20982 = () => ToggleSelfMute(f20982[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79122);
const DismissCallAction = "DismissCallAction";
const f20983 = () => DismissCallAction(f20983[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79122);
const DirectReply = "DirectReply";
const f20984 = () => DirectReply(f20984[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79122);
const SelectVoiceChannel = "SelectVoiceChannel";
const f20985 = () => SelectVoiceChannel(f20985[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79122);
const GenerateInvite = "GenerateInvite";
const f20986 = () => GenerateInvite(f20986[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79122);
const result = size.fileFinishedImporting("index.native.tsx");
