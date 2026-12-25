// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16623, 16, 9, 1245, 16817, 16818, 17, 16820, 20639, 21509, 21511, 21512, 21513, 21514, 21516, 21517, 21518, 21519, 21520, 21521, 21522, 21523, 2]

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

const f81201 = () => {
  let closure_0 = GenerateInvite(f21569[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21569, arg0);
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
const f21559 = () => BackgroundSync(f21559[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81201);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21560 = () => TTITestAction(f21560[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81201);
}
const Disconnect = "Disconnect";
const f21561 = () => Disconnect(f21561[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81201);
const MarkAsRead = "MarkAsRead";
const f21562 = () => MarkAsRead(f21562[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81201);
const MuteAction = "MuteAction";
const f21563 = () => MuteAction(f21563[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81201);
const ToggleDeafen = "ToggleDeafen";
const f21564 = () => ToggleDeafen(f21564[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81201);
const ToggleSelfMute = "ToggleSelfMute";
const f21565 = () => ToggleSelfMute(f21565[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81201);
const DismissCallAction = "DismissCallAction";
const f21566 = () => DismissCallAction(f21566[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81201);
const DirectReply = "DirectReply";
const f21567 = () => DirectReply(f21567[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81201);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21568 = () => SelectVoiceChannel(f21568[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81201);
const GenerateInvite = "GenerateInvite";
const f21569 = () => GenerateInvite(f21569[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81201);
const result = size.fileFinishedImporting("index.native.tsx");
