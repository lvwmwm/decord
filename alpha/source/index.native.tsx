// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16137, 16, 9, 1244, 16331, 16332, 17, 16334, 20225, 21081, 21083, 21084, 21085, 21086, 21088, 21089, 21090, 21091, 21092, 21093, 21094, 21095, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16331 */;
import installSystrace from "installSystrace" /* 16332 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16137 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79709 = () => {
  let closure_0 = GenerateInvite(f21141[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21141, arg0);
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
const f21131 = () => BackgroundSync(f21131[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79709);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21132 = () => TTITestAction(f21132[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79709);
}
const Disconnect = "Disconnect";
const f21133 = () => Disconnect(f21133[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79709);
const MarkAsRead = "MarkAsRead";
const f21134 = () => MarkAsRead(f21134[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79709);
const MuteAction = "MuteAction";
const f21135 = () => MuteAction(f21135[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79709);
const ToggleDeafen = "ToggleDeafen";
const f21136 = () => ToggleDeafen(f21136[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79709);
const ToggleSelfMute = "ToggleSelfMute";
const f21137 = () => ToggleSelfMute(f21137[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79709);
const DismissCallAction = "DismissCallAction";
const f21138 = () => DismissCallAction(f21138[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79709);
const DirectReply = "DirectReply";
const f21139 = () => DirectReply(f21139[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79709);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21140 = () => SelectVoiceChannel(f21140[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79709);
const GenerateInvite = "GenerateInvite";
const f21141 = () => GenerateInvite(f21141[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79709);
const result = size.fileFinishedImporting("index.native.tsx");
