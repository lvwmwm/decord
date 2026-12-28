// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16631, 16, 9, 1245, 16825, 16826, 17, 16828, 20645, 21516, 21518, 21519, 21520, 21521, 21523, 21524, 21525, 21526, 21527, 21528, 21529, 21530, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16825 */;
import installSystrace from "installSystrace" /* 16826 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16631 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81283 = () => {
  let closure_0 = GenerateInvite(f21576[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21576, arg0);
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
const f21566 = () => BackgroundSync(f21566[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81283);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21567 = () => TTITestAction(f21567[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81283);
}
const Disconnect = "Disconnect";
const f21568 = () => Disconnect(f21568[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81283);
const MarkAsRead = "MarkAsRead";
const f21569 = () => MarkAsRead(f21569[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81283);
const MuteAction = "MuteAction";
const f21570 = () => MuteAction(f21570[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81283);
const ToggleDeafen = "ToggleDeafen";
const f21571 = () => ToggleDeafen(f21571[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81283);
const ToggleSelfMute = "ToggleSelfMute";
const f21572 = () => ToggleSelfMute(f21572[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81283);
const DismissCallAction = "DismissCallAction";
const f21573 = () => DismissCallAction(f21573[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81283);
const DirectReply = "DirectReply";
const f21574 = () => DirectReply(f21574[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81283);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21575 = () => SelectVoiceChannel(f21575[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81283);
const GenerateInvite = "GenerateInvite";
const f21576 = () => GenerateInvite(f21576[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81283);
const result = size.fileFinishedImporting("index.native.tsx");
