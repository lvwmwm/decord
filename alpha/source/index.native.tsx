// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 15639, 16, 9, 1242, 15833, 15834, 17, 15836, 19638, 20485, 20486, 20487, 20488, 20489, 20491, 20492, 20493, 20494, 20495, 20496, 20497, 20498, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 15833 */;
import installSystrace from "installSystrace" /* 15834 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 15639 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f77958 = () => {
  let closure_0 = GenerateInvite(f20544[12]).default;
  return (arg0) => closure_0(GenerateInvite, f20544, arg0);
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
const f20534 = () => BackgroundSync(f20534[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f77958);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f20535 = () => TTITestAction(f20535[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f77958);
}
const Disconnect = "Disconnect";
const f20536 = () => Disconnect(f20536[15]);
AppRegistry.registerHeadlessTask("Disconnect", f77958);
const MarkAsRead = "MarkAsRead";
const f20537 = () => MarkAsRead(f20537[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f77958);
const MuteAction = "MuteAction";
const f20538 = () => MuteAction(f20538[17]);
AppRegistry.registerHeadlessTask("MuteAction", f77958);
const ToggleDeafen = "ToggleDeafen";
const f20539 = () => ToggleDeafen(f20539[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f77958);
const ToggleSelfMute = "ToggleSelfMute";
const f20540 = () => ToggleSelfMute(f20540[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f77958);
const DismissCallAction = "DismissCallAction";
const f20541 = () => DismissCallAction(f20541[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f77958);
const DirectReply = "DirectReply";
const f20542 = () => DirectReply(f20542[21]);
AppRegistry.registerHeadlessTask("DirectReply", f77958);
const SelectVoiceChannel = "SelectVoiceChannel";
const f20543 = () => SelectVoiceChannel(f20543[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f77958);
const GenerateInvite = "GenerateInvite";
const f20544 = () => GenerateInvite(f20544[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f77958);
const result = size.fileFinishedImporting("index.native.tsx");
