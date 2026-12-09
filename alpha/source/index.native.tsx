// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16077, 16, 9, 1244, 16271, 16272, 17, 16274, 20146, 21001, 21003, 21004, 21005, 21006, 21008, 21009, 21010, 21011, 21012, 21013, 21014, 21015, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16271 */;
import installSystrace from "installSystrace" /* 16272 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16077 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79438 = () => {
  let closure_0 = GenerateInvite(f21061[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21061, arg0);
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
const f21051 = () => BackgroundSync(f21051[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79438);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21052 = () => TTITestAction(f21052[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79438);
}
const Disconnect = "Disconnect";
const f21053 = () => Disconnect(f21053[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79438);
const MarkAsRead = "MarkAsRead";
const f21054 = () => MarkAsRead(f21054[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79438);
const MuteAction = "MuteAction";
const f21055 = () => MuteAction(f21055[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79438);
const ToggleDeafen = "ToggleDeafen";
const f21056 = () => ToggleDeafen(f21056[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79438);
const ToggleSelfMute = "ToggleSelfMute";
const f21057 = () => ToggleSelfMute(f21057[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79438);
const DismissCallAction = "DismissCallAction";
const f21058 = () => DismissCallAction(f21058[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79438);
const DirectReply = "DirectReply";
const f21059 = () => DirectReply(f21059[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79438);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21060 = () => SelectVoiceChannel(f21060[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79438);
const GenerateInvite = "GenerateInvite";
const f21061 = () => GenerateInvite(f21061[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79438);
const result = size.fileFinishedImporting("index.native.tsx");
