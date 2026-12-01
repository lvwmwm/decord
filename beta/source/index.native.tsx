// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 15640, 16, 9, 1243, 15834, 15835, 17, 15837, 19639, 20486, 20487, 20488, 20489, 20490, 20492, 20493, 20494, 20495, 20496, 20497, 20498, 20499, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 15834 */;
import installSystrace from "installSystrace" /* 15835 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 15640 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1243 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f77967 = () => {
  let closure_0 = GenerateInvite(f20545[12]).default;
  return (arg0) => closure_0(GenerateInvite, f20545, arg0);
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
const f20535 = () => BackgroundSync(f20535[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f77967);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f20536 = () => TTITestAction(f20536[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f77967);
}
const Disconnect = "Disconnect";
const f20537 = () => Disconnect(f20537[15]);
AppRegistry.registerHeadlessTask("Disconnect", f77967);
const MarkAsRead = "MarkAsRead";
const f20538 = () => MarkAsRead(f20538[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f77967);
const MuteAction = "MuteAction";
const f20539 = () => MuteAction(f20539[17]);
AppRegistry.registerHeadlessTask("MuteAction", f77967);
const ToggleDeafen = "ToggleDeafen";
const f20540 = () => ToggleDeafen(f20540[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f77967);
const ToggleSelfMute = "ToggleSelfMute";
const f20541 = () => ToggleSelfMute(f20541[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f77967);
const DismissCallAction = "DismissCallAction";
const f20542 = () => DismissCallAction(f20542[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f77967);
const DirectReply = "DirectReply";
const f20543 = () => DirectReply(f20543[21]);
AppRegistry.registerHeadlessTask("DirectReply", f77967);
const SelectVoiceChannel = "SelectVoiceChannel";
const f20544 = () => SelectVoiceChannel(f20544[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f77967);
const GenerateInvite = "GenerateInvite";
const f20545 = () => GenerateInvite(f20545[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f77967);
const result = size.fileFinishedImporting("index.native.tsx");
