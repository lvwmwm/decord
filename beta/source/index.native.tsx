// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16610, 16, 9, 1245, 16804, 16805, 17, 16807, 20620, 21491, 21493, 21494, 21495, 21496, 21498, 21499, 21500, 21501, 21502, 21503, 21504, 21505, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16804 */;
import installSystrace from "installSystrace" /* 16805 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16610 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81094 = () => {
  let closure_0 = GenerateInvite(f21551[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21551, arg0);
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
const f21541 = () => BackgroundSync(f21541[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81094);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21542 = () => TTITestAction(f21542[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81094);
}
const Disconnect = "Disconnect";
const f21543 = () => Disconnect(f21543[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81094);
const MarkAsRead = "MarkAsRead";
const f21544 = () => MarkAsRead(f21544[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81094);
const MuteAction = "MuteAction";
const f21545 = () => MuteAction(f21545[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81094);
const ToggleDeafen = "ToggleDeafen";
const f21546 = () => ToggleDeafen(f21546[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81094);
const ToggleSelfMute = "ToggleSelfMute";
const f21547 = () => ToggleSelfMute(f21547[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81094);
const DismissCallAction = "DismissCallAction";
const f21548 = () => DismissCallAction(f21548[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81094);
const DirectReply = "DirectReply";
const f21549 = () => DirectReply(f21549[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81094);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21550 = () => SelectVoiceChannel(f21550[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81094);
const GenerateInvite = "GenerateInvite";
const f21551 = () => GenerateInvite(f21551[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81094);
const result = size.fileFinishedImporting("index.native.tsx");
