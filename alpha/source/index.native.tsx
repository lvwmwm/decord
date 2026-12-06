// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 15981, 16, 9, 1244, 16175, 16176, 17, 16178, 20027, 20878, 20879, 20880, 20881, 20882, 20884, 20885, 20886, 20887, 20888, 20889, 20890, 20891, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16175 */;
import installSystrace from "installSystrace" /* 16176 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 15981 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79003 = () => {
  let closure_0 = GenerateInvite(f20937[12]).default;
  return (arg0) => closure_0(GenerateInvite, f20937, arg0);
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
const f20927 = () => BackgroundSync(f20927[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79003);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f20928 = () => TTITestAction(f20928[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79003);
}
const Disconnect = "Disconnect";
const f20929 = () => Disconnect(f20929[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79003);
const MarkAsRead = "MarkAsRead";
const f20930 = () => MarkAsRead(f20930[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79003);
const MuteAction = "MuteAction";
const f20931 = () => MuteAction(f20931[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79003);
const ToggleDeafen = "ToggleDeafen";
const f20932 = () => ToggleDeafen(f20932[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79003);
const ToggleSelfMute = "ToggleSelfMute";
const f20933 = () => ToggleSelfMute(f20933[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79003);
const DismissCallAction = "DismissCallAction";
const f20934 = () => DismissCallAction(f20934[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79003);
const DirectReply = "DirectReply";
const f20935 = () => DirectReply(f20935[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79003);
const SelectVoiceChannel = "SelectVoiceChannel";
const f20936 = () => SelectVoiceChannel(f20936[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79003);
const GenerateInvite = "GenerateInvite";
const f20937 = () => GenerateInvite(f20937[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79003);
const result = size.fileFinishedImporting("index.native.tsx");
