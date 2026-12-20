// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16170, 16, 9, 1244, 16364, 16365, 17, 16367, 20292, 21147, 21149, 21150, 21151, 21152, 21154, 21155, 21156, 21157, 21158, 21159, 21160, 21161, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16364 */;
import installSystrace from "installSystrace" /* 16365 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16170 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80015 = () => {
  let closure_0 = GenerateInvite(f21207[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21207, arg0);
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
const f21197 = () => BackgroundSync(f21197[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80015);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21198 = () => TTITestAction(f21198[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80015);
}
const Disconnect = "Disconnect";
const f21199 = () => Disconnect(f21199[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80015);
const MarkAsRead = "MarkAsRead";
const f21200 = () => MarkAsRead(f21200[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80015);
const MuteAction = "MuteAction";
const f21201 = () => MuteAction(f21201[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80015);
const ToggleDeafen = "ToggleDeafen";
const f21202 = () => ToggleDeafen(f21202[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80015);
const ToggleSelfMute = "ToggleSelfMute";
const f21203 = () => ToggleSelfMute(f21203[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80015);
const DismissCallAction = "DismissCallAction";
const f21204 = () => DismissCallAction(f21204[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80015);
const DirectReply = "DirectReply";
const f21205 = () => DirectReply(f21205[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80015);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21206 = () => SelectVoiceChannel(f21206[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80015);
const GenerateInvite = "GenerateInvite";
const f21207 = () => GenerateInvite(f21207[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80015);
const result = size.fileFinishedImporting("index.native.tsx");
