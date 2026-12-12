// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16165, 16, 9, 1244, 16359, 16360, 17, 16362, 20272, 21127, 21129, 21130, 21131, 21132, 21134, 21135, 21136, 21137, 21138, 21139, 21140, 21141, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16359 */;
import installSystrace from "installSystrace" /* 16360 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16165 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79922 = () => {
  let closure_0 = GenerateInvite(f21187[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21187, arg0);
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
const f21177 = () => BackgroundSync(f21177[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79922);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21178 = () => TTITestAction(f21178[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79922);
}
const Disconnect = "Disconnect";
const f21179 = () => Disconnect(f21179[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79922);
const MarkAsRead = "MarkAsRead";
const f21180 = () => MarkAsRead(f21180[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79922);
const MuteAction = "MuteAction";
const f21181 = () => MuteAction(f21181[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79922);
const ToggleDeafen = "ToggleDeafen";
const f21182 = () => ToggleDeafen(f21182[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79922);
const ToggleSelfMute = "ToggleSelfMute";
const f21183 = () => ToggleSelfMute(f21183[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79922);
const DismissCallAction = "DismissCallAction";
const f21184 = () => DismissCallAction(f21184[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79922);
const DirectReply = "DirectReply";
const f21185 = () => DirectReply(f21185[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79922);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21186 = () => SelectVoiceChannel(f21186[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79922);
const GenerateInvite = "GenerateInvite";
const f21187 = () => GenerateInvite(f21187[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79922);
const result = size.fileFinishedImporting("index.native.tsx");
