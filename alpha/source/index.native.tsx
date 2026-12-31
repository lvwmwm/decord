// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16766, 16, 9, 1245, 16960, 16961, 17, 16963, 20700, 21571, 21573, 21574, 21575, 21576, 21578, 21579, 21580, 21581, 21582, 21583, 21584, 21585, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16960 */;
import installSystrace from "installSystrace" /* 16961 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16766 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81632 = () => {
  let closure_0 = GenerateInvite(f21631[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21631, arg0);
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
const f21621 = () => BackgroundSync(f21621[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81632);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21622 = () => TTITestAction(f21622[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81632);
}
const Disconnect = "Disconnect";
const f21623 = () => Disconnect(f21623[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81632);
const MarkAsRead = "MarkAsRead";
const f21624 = () => MarkAsRead(f21624[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81632);
const MuteAction = "MuteAction";
const f21625 = () => MuteAction(f21625[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81632);
const ToggleDeafen = "ToggleDeafen";
const f21626 = () => ToggleDeafen(f21626[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81632);
const ToggleSelfMute = "ToggleSelfMute";
const f21627 = () => ToggleSelfMute(f21627[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81632);
const DismissCallAction = "DismissCallAction";
const f21628 = () => DismissCallAction(f21628[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81632);
const DirectReply = "DirectReply";
const f21629 = () => DirectReply(f21629[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81632);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21630 = () => SelectVoiceChannel(f21630[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81632);
const GenerateInvite = "GenerateInvite";
const f21631 = () => GenerateInvite(f21631[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81632);
const result = size.fileFinishedImporting("index.native.tsx");
