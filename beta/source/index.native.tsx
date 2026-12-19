// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16169, 16, 9, 1244, 16363, 16364, 17, 16366, 20291, 21146, 21148, 21149, 21150, 21151, 21153, 21154, 21155, 21156, 21157, 21158, 21159, 21160, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16363 */;
import installSystrace from "installSystrace" /* 16364 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16169 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80012 = () => {
  let closure_0 = GenerateInvite(f21206[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21206, arg0);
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
const f21196 = () => BackgroundSync(f21196[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80012);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21197 = () => TTITestAction(f21197[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80012);
}
const Disconnect = "Disconnect";
const f21198 = () => Disconnect(f21198[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80012);
const MarkAsRead = "MarkAsRead";
const f21199 = () => MarkAsRead(f21199[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80012);
const MuteAction = "MuteAction";
const f21200 = () => MuteAction(f21200[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80012);
const ToggleDeafen = "ToggleDeafen";
const f21201 = () => ToggleDeafen(f21201[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80012);
const ToggleSelfMute = "ToggleSelfMute";
const f21202 = () => ToggleSelfMute(f21202[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80012);
const DismissCallAction = "DismissCallAction";
const f21203 = () => DismissCallAction(f21203[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80012);
const DirectReply = "DirectReply";
const f21204 = () => DirectReply(f21204[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80012);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21205 = () => SelectVoiceChannel(f21205[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80012);
const GenerateInvite = "GenerateInvite";
const f21206 = () => GenerateInvite(f21206[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80012);
const result = size.fileFinishedImporting("index.native.tsx");
