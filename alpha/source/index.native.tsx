// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16050, 16, 9, 1244, 16244, 16245, 17, 16247, 20090, 20941, 20943, 20944, 20945, 20946, 20948, 20949, 20950, 20951, 20952, 20953, 20954, 20955, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16244 */;
import installSystrace from "installSystrace" /* 16245 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16050 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79174 = () => {
  let closure_0 = GenerateInvite(f21001[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21001, arg0);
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
const f20991 = () => BackgroundSync(f20991[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79174);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f20992 = () => TTITestAction(f20992[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79174);
}
const Disconnect = "Disconnect";
const f20993 = () => Disconnect(f20993[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79174);
const MarkAsRead = "MarkAsRead";
const f20994 = () => MarkAsRead(f20994[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79174);
const MuteAction = "MuteAction";
const f20995 = () => MuteAction(f20995[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79174);
const ToggleDeafen = "ToggleDeafen";
const f20996 = () => ToggleDeafen(f20996[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79174);
const ToggleSelfMute = "ToggleSelfMute";
const f20997 = () => ToggleSelfMute(f20997[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79174);
const DismissCallAction = "DismissCallAction";
const f20998 = () => DismissCallAction(f20998[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79174);
const DirectReply = "DirectReply";
const f20999 = () => DirectReply(f20999[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79174);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21000 = () => SelectVoiceChannel(f21000[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79174);
const GenerateInvite = "GenerateInvite";
const f21001 = () => GenerateInvite(f21001[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79174);
const result = size.fileFinishedImporting("index.native.tsx");
