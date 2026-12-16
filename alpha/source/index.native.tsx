// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16260, 16, 9, 1245, 16454, 16455, 17, 16457, 20423, 21310, 21312, 21313, 21314, 21315, 21317, 21318, 21319, 21320, 21321, 21322, 21323, 21324, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16454 */;
import installSystrace from "installSystrace" /* 16455 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16260 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80416 = () => {
  let closure_0 = GenerateInvite(f21370[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21370, arg0);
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
const f21360 = () => BackgroundSync(f21360[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80416);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21361 = () => TTITestAction(f21361[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80416);
}
const Disconnect = "Disconnect";
const f21362 = () => Disconnect(f21362[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80416);
const MarkAsRead = "MarkAsRead";
const f21363 = () => MarkAsRead(f21363[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80416);
const MuteAction = "MuteAction";
const f21364 = () => MuteAction(f21364[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80416);
const ToggleDeafen = "ToggleDeafen";
const f21365 = () => ToggleDeafen(f21365[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80416);
const ToggleSelfMute = "ToggleSelfMute";
const f21366 = () => ToggleSelfMute(f21366[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80416);
const DismissCallAction = "DismissCallAction";
const f21367 = () => DismissCallAction(f21367[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80416);
const DirectReply = "DirectReply";
const f21368 = () => DirectReply(f21368[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80416);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21369 = () => SelectVoiceChannel(f21369[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80416);
const GenerateInvite = "GenerateInvite";
const f21370 = () => GenerateInvite(f21370[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80416);
const result = size.fileFinishedImporting("index.native.tsx");
