// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16780, 16, 9, 1245, 16974, 16975, 17, 16977, 20706, 21577, 21579, 21580, 21581, 21582, 21584, 21585, 21586, 21587, 21588, 21589, 21590, 21591, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16974 */;
import installSystrace from "installSystrace" /* 16975 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16780 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81695 = () => {
  let closure_0 = GenerateInvite(f21637[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21637, arg0);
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
const f21627 = () => BackgroundSync(f21627[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81695);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21628 = () => TTITestAction(f21628[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81695);
}
const Disconnect = "Disconnect";
const f21629 = () => Disconnect(f21629[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81695);
const MarkAsRead = "MarkAsRead";
const f21630 = () => MarkAsRead(f21630[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81695);
const MuteAction = "MuteAction";
const f21631 = () => MuteAction(f21631[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81695);
const ToggleDeafen = "ToggleDeafen";
const f21632 = () => ToggleDeafen(f21632[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81695);
const ToggleSelfMute = "ToggleSelfMute";
const f21633 = () => ToggleSelfMute(f21633[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81695);
const DismissCallAction = "DismissCallAction";
const f21634 = () => DismissCallAction(f21634[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81695);
const DirectReply = "DirectReply";
const f21635 = () => DirectReply(f21635[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81695);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21636 = () => SelectVoiceChannel(f21636[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81695);
const GenerateInvite = "GenerateInvite";
const f21637 = () => GenerateInvite(f21637[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81695);
const result = size.fileFinishedImporting("index.native.tsx");
