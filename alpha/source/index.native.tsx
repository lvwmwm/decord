// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16479, 16, 9, 1245, 16673, 16674, 17, 16676, 20493, 21362, 21364, 21365, 21366, 21367, 21369, 21370, 21371, 21372, 21373, 21374, 21375, 21376, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16673 */;
import installSystrace from "installSystrace" /* 16674 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16479 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80711 = () => {
  let closure_0 = GenerateInvite(f21422[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21422, arg0);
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
const f21412 = () => BackgroundSync(f21412[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80711);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21413 = () => TTITestAction(f21413[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80711);
}
const Disconnect = "Disconnect";
const f21414 = () => Disconnect(f21414[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80711);
const MarkAsRead = "MarkAsRead";
const f21415 = () => MarkAsRead(f21415[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80711);
const MuteAction = "MuteAction";
const f21416 = () => MuteAction(f21416[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80711);
const ToggleDeafen = "ToggleDeafen";
const f21417 = () => ToggleDeafen(f21417[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80711);
const ToggleSelfMute = "ToggleSelfMute";
const f21418 = () => ToggleSelfMute(f21418[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80711);
const DismissCallAction = "DismissCallAction";
const f21419 = () => DismissCallAction(f21419[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80711);
const DirectReply = "DirectReply";
const f21420 = () => DirectReply(f21420[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80711);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21421 = () => SelectVoiceChannel(f21421[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80711);
const GenerateInvite = "GenerateInvite";
const f21422 = () => GenerateInvite(f21422[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80711);
const result = size.fileFinishedImporting("index.native.tsx");
