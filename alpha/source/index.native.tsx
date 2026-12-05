// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 15981, 16, 9, 1244, 16175, 16176, 17, 16178, 20026, 20876, 20877, 20878, 20879, 20880, 20882, 20883, 20884, 20885, 20886, 20887, 20888, 20889, 2]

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

const f78997 = () => {
  let closure_0 = GenerateInvite(f20935[12]).default;
  return (arg0) => closure_0(GenerateInvite, f20935, arg0);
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
const f20925 = () => BackgroundSync(f20925[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f78997);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f20926 = () => TTITestAction(f20926[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f78997);
}
const Disconnect = "Disconnect";
const f20927 = () => Disconnect(f20927[15]);
AppRegistry.registerHeadlessTask("Disconnect", f78997);
const MarkAsRead = "MarkAsRead";
const f20928 = () => MarkAsRead(f20928[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f78997);
const MuteAction = "MuteAction";
const f20929 = () => MuteAction(f20929[17]);
AppRegistry.registerHeadlessTask("MuteAction", f78997);
const ToggleDeafen = "ToggleDeafen";
const f20930 = () => ToggleDeafen(f20930[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f78997);
const ToggleSelfMute = "ToggleSelfMute";
const f20931 = () => ToggleSelfMute(f20931[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f78997);
const DismissCallAction = "DismissCallAction";
const f20932 = () => DismissCallAction(f20932[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f78997);
const DirectReply = "DirectReply";
const f20933 = () => DirectReply(f20933[21]);
AppRegistry.registerHeadlessTask("DirectReply", f78997);
const SelectVoiceChannel = "SelectVoiceChannel";
const f20934 = () => SelectVoiceChannel(f20934[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f78997);
const GenerateInvite = "GenerateInvite";
const f20935 = () => GenerateInvite(f20935[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f78997);
const result = size.fileFinishedImporting("index.native.tsx");
