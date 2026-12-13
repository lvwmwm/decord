// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16166, 16, 9, 1244, 16360, 16361, 17, 16363, 20280, 21135, 21137, 21138, 21139, 21140, 21142, 21143, 21144, 21145, 21146, 21147, 21148, 21149, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16360 */;
import installSystrace from "installSystrace" /* 16361 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16166 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79964 = () => {
  let closure_0 = GenerateInvite(f21195[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21195, arg0);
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
const f21185 = () => BackgroundSync(f21185[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79964);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21186 = () => TTITestAction(f21186[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79964);
}
const Disconnect = "Disconnect";
const f21187 = () => Disconnect(f21187[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79964);
const MarkAsRead = "MarkAsRead";
const f21188 = () => MarkAsRead(f21188[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79964);
const MuteAction = "MuteAction";
const f21189 = () => MuteAction(f21189[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79964);
const ToggleDeafen = "ToggleDeafen";
const f21190 = () => ToggleDeafen(f21190[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79964);
const ToggleSelfMute = "ToggleSelfMute";
const f21191 = () => ToggleSelfMute(f21191[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79964);
const DismissCallAction = "DismissCallAction";
const f21192 = () => DismissCallAction(f21192[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79964);
const DirectReply = "DirectReply";
const f21193 = () => DirectReply(f21193[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79964);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21194 = () => SelectVoiceChannel(f21194[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79964);
const GenerateInvite = "GenerateInvite";
const f21195 = () => GenerateInvite(f21195[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79964);
const result = size.fileFinishedImporting("index.native.tsx");
