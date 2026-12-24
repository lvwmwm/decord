// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16622, 16, 9, 1245, 16816, 16817, 17, 16819, 20638, 21508, 21510, 21511, 21512, 21513, 21515, 21516, 21517, 21518, 21519, 21520, 21521, 21522, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16816 */;
import installSystrace from "installSystrace" /* 16817 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16622 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81188 = () => {
  let closure_0 = GenerateInvite(f21568[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21568, arg0);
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
const f21558 = () => BackgroundSync(f21558[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81188);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21559 = () => TTITestAction(f21559[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81188);
}
const Disconnect = "Disconnect";
const f21560 = () => Disconnect(f21560[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81188);
const MarkAsRead = "MarkAsRead";
const f21561 = () => MarkAsRead(f21561[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81188);
const MuteAction = "MuteAction";
const f21562 = () => MuteAction(f21562[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81188);
const ToggleDeafen = "ToggleDeafen";
const f21563 = () => ToggleDeafen(f21563[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81188);
const ToggleSelfMute = "ToggleSelfMute";
const f21564 = () => ToggleSelfMute(f21564[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81188);
const DismissCallAction = "DismissCallAction";
const f21565 = () => DismissCallAction(f21565[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81188);
const DirectReply = "DirectReply";
const f21566 = () => DirectReply(f21566[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81188);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21567 = () => SelectVoiceChannel(f21567[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81188);
const GenerateInvite = "GenerateInvite";
const f21568 = () => GenerateInvite(f21568[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81188);
const result = size.fileFinishedImporting("index.native.tsx");
