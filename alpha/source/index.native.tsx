// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16745, 16, 9, 1245, 16939, 16940, 17, 16942, 20693, 21564, 21566, 21567, 21568, 21569, 21571, 21572, 21573, 21574, 21575, 21576, 21577, 21578, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16939 */;
import installSystrace from "installSystrace" /* 16940 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16745 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81595 = () => {
  let closure_0 = GenerateInvite(f21624[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21624, arg0);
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
const f21614 = () => BackgroundSync(f21614[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81595);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21615 = () => TTITestAction(f21615[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81595);
}
const Disconnect = "Disconnect";
const f21616 = () => Disconnect(f21616[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81595);
const MarkAsRead = "MarkAsRead";
const f21617 = () => MarkAsRead(f21617[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81595);
const MuteAction = "MuteAction";
const f21618 = () => MuteAction(f21618[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81595);
const ToggleDeafen = "ToggleDeafen";
const f21619 = () => ToggleDeafen(f21619[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81595);
const ToggleSelfMute = "ToggleSelfMute";
const f21620 = () => ToggleSelfMute(f21620[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81595);
const DismissCallAction = "DismissCallAction";
const f21621 = () => DismissCallAction(f21621[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81595);
const DirectReply = "DirectReply";
const f21622 = () => DirectReply(f21622[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81595);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21623 = () => SelectVoiceChannel(f21623[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81595);
const GenerateInvite = "GenerateInvite";
const f21624 = () => GenerateInvite(f21624[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81595);
const result = size.fileFinishedImporting("index.native.tsx");
