// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16612, 16, 9, 1245, 16806, 16807, 17, 16809, 20623, 21494, 21496, 21497, 21498, 21499, 21501, 21502, 21503, 21504, 21505, 21506, 21507, 21508, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16806 */;
import installSystrace from "installSystrace" /* 16807 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16612 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81113 = () => {
  let closure_0 = GenerateInvite(f21554[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21554, arg0);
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
const f21544 = () => BackgroundSync(f21544[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81113);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21545 = () => TTITestAction(f21545[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81113);
}
const Disconnect = "Disconnect";
const f21546 = () => Disconnect(f21546[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81113);
const MarkAsRead = "MarkAsRead";
const f21547 = () => MarkAsRead(f21547[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81113);
const MuteAction = "MuteAction";
const f21548 = () => MuteAction(f21548[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81113);
const ToggleDeafen = "ToggleDeafen";
const f21549 = () => ToggleDeafen(f21549[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81113);
const ToggleSelfMute = "ToggleSelfMute";
const f21550 = () => ToggleSelfMute(f21550[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81113);
const DismissCallAction = "DismissCallAction";
const f21551 = () => DismissCallAction(f21551[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81113);
const DirectReply = "DirectReply";
const f21552 = () => DirectReply(f21552[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81113);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21553 = () => SelectVoiceChannel(f21553[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81113);
const GenerateInvite = "GenerateInvite";
const f21554 = () => GenerateInvite(f21554[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81113);
const result = size.fileFinishedImporting("index.native.tsx");
