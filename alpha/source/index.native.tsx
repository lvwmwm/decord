// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 15910, 16, 9, 1244, 16104, 16105, 17, 16107, 20258, 21114, 21115, 21116, 21117, 21118, 21120, 21121, 21122, 21123, 21124, 21125, 21126, 21127, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16104 */;
import installSystrace from "installSystrace" /* 16105 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 15910 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79839 = () => {
  let closure_0 = GenerateInvite(f21173[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21173, arg0);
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
const f21163 = () => BackgroundSync(f21163[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79839);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21164 = () => TTITestAction(f21164[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79839);
}
const Disconnect = "Disconnect";
const f21165 = () => Disconnect(f21165[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79839);
const MarkAsRead = "MarkAsRead";
const f21166 = () => MarkAsRead(f21166[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79839);
const MuteAction = "MuteAction";
const f21167 = () => MuteAction(f21167[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79839);
const ToggleDeafen = "ToggleDeafen";
const f21168 = () => ToggleDeafen(f21168[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79839);
const ToggleSelfMute = "ToggleSelfMute";
const f21169 = () => ToggleSelfMute(f21169[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79839);
const DismissCallAction = "DismissCallAction";
const f21170 = () => DismissCallAction(f21170[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79839);
const DirectReply = "DirectReply";
const f21171 = () => DirectReply(f21171[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79839);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21172 = () => SelectVoiceChannel(f21172[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79839);
const GenerateInvite = "GenerateInvite";
const f21173 = () => GenerateInvite(f21173[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79839);
const result = size.fileFinishedImporting("index.native.tsx");
