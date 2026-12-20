// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16482, 16, 9, 1245, 16676, 16677, 17, 16679, 20495, 21364, 21366, 21367, 21368, 21369, 21371, 21372, 21373, 21374, 21375, 21376, 21377, 21378, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16676 */;
import installSystrace from "installSystrace" /* 16677 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16482 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80726 = () => {
  let closure_0 = GenerateInvite(f21424[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21424, arg0);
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
const f21414 = () => BackgroundSync(f21414[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80726);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21415 = () => TTITestAction(f21415[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80726);
}
const Disconnect = "Disconnect";
const f21416 = () => Disconnect(f21416[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80726);
const MarkAsRead = "MarkAsRead";
const f21417 = () => MarkAsRead(f21417[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80726);
const MuteAction = "MuteAction";
const f21418 = () => MuteAction(f21418[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80726);
const ToggleDeafen = "ToggleDeafen";
const f21419 = () => ToggleDeafen(f21419[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80726);
const ToggleSelfMute = "ToggleSelfMute";
const f21420 = () => ToggleSelfMute(f21420[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80726);
const DismissCallAction = "DismissCallAction";
const f21421 = () => DismissCallAction(f21421[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80726);
const DirectReply = "DirectReply";
const f21422 = () => DirectReply(f21422[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80726);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21423 = () => SelectVoiceChannel(f21423[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80726);
const GenerateInvite = "GenerateInvite";
const f21424 = () => GenerateInvite(f21424[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80726);
const result = size.fileFinishedImporting("index.native.tsx");
