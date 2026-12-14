// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16169, 16, 9, 1244, 16363, 16364, 17, 16366, 20293, 21148, 21150, 21151, 21152, 21153, 21155, 21156, 21157, 21158, 21159, 21160, 21161, 21162, 2]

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

const f80015 = () => {
  let closure_0 = GenerateInvite(f21208[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21208, arg0);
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
const f21198 = () => BackgroundSync(f21198[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80015);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21199 = () => TTITestAction(f21199[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80015);
}
const Disconnect = "Disconnect";
const f21200 = () => Disconnect(f21200[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80015);
const MarkAsRead = "MarkAsRead";
const f21201 = () => MarkAsRead(f21201[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80015);
const MuteAction = "MuteAction";
const f21202 = () => MuteAction(f21202[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80015);
const ToggleDeafen = "ToggleDeafen";
const f21203 = () => ToggleDeafen(f21203[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80015);
const ToggleSelfMute = "ToggleSelfMute";
const f21204 = () => ToggleSelfMute(f21204[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80015);
const DismissCallAction = "DismissCallAction";
const f21205 = () => DismissCallAction(f21205[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80015);
const DirectReply = "DirectReply";
const f21206 = () => DirectReply(f21206[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80015);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21207 = () => SelectVoiceChannel(f21207[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80015);
const GenerateInvite = "GenerateInvite";
const f21208 = () => GenerateInvite(f21208[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80015);
const result = size.fileFinishedImporting("index.native.tsx");
