// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16623, 16, 9, 1245, 16817, 16818, 17, 16820, 20640, 21510, 21512, 21513, 21514, 21515, 21517, 21518, 21519, 21520, 21521, 21522, 21523, 21524, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16817 */;
import installSystrace from "installSystrace" /* 16818 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16623 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81206 = () => {
  let closure_0 = GenerateInvite(f21570[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21570, arg0);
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
const f21560 = () => BackgroundSync(f21560[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81206);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21561 = () => TTITestAction(f21561[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81206);
}
const Disconnect = "Disconnect";
const f21562 = () => Disconnect(f21562[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81206);
const MarkAsRead = "MarkAsRead";
const f21563 = () => MarkAsRead(f21563[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81206);
const MuteAction = "MuteAction";
const f21564 = () => MuteAction(f21564[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81206);
const ToggleDeafen = "ToggleDeafen";
const f21565 = () => ToggleDeafen(f21565[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81206);
const ToggleSelfMute = "ToggleSelfMute";
const f21566 = () => ToggleSelfMute(f21566[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81206);
const DismissCallAction = "DismissCallAction";
const f21567 = () => DismissCallAction(f21567[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81206);
const DirectReply = "DirectReply";
const f21568 = () => DirectReply(f21568[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81206);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21569 = () => SelectVoiceChannel(f21569[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81206);
const GenerateInvite = "GenerateInvite";
const f21570 = () => GenerateInvite(f21570[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81206);
const result = size.fileFinishedImporting("index.native.tsx");
