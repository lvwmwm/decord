// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16258, 16, 9, 1245, 16452, 16453, 17, 16455, 20418, 21305, 21307, 21308, 21309, 21310, 21312, 21313, 21314, 21315, 21316, 21317, 21318, 21319, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16452 */;
import installSystrace from "installSystrace" /* 16453 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16258 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80388 = () => {
  let closure_0 = GenerateInvite(f21365[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21365, arg0);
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
const f21355 = () => BackgroundSync(f21355[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80388);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21356 = () => TTITestAction(f21356[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80388);
}
const Disconnect = "Disconnect";
const f21357 = () => Disconnect(f21357[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80388);
const MarkAsRead = "MarkAsRead";
const f21358 = () => MarkAsRead(f21358[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80388);
const MuteAction = "MuteAction";
const f21359 = () => MuteAction(f21359[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80388);
const ToggleDeafen = "ToggleDeafen";
const f21360 = () => ToggleDeafen(f21360[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80388);
const ToggleSelfMute = "ToggleSelfMute";
const f21361 = () => ToggleSelfMute(f21361[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80388);
const DismissCallAction = "DismissCallAction";
const f21362 = () => DismissCallAction(f21362[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80388);
const DirectReply = "DirectReply";
const f21363 = () => DirectReply(f21363[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80388);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21364 = () => SelectVoiceChannel(f21364[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80388);
const GenerateInvite = "GenerateInvite";
const f21365 = () => GenerateInvite(f21365[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80388);
const result = size.fileFinishedImporting("index.native.tsx");
