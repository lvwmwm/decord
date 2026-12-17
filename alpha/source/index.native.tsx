// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16299, 16, 9, 1245, 16493, 16494, 17, 16496, 20452, 21354, 21356, 21357, 21358, 21359, 21361, 21362, 21363, 21364, 21365, 21366, 21367, 21368, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16493 */;
import installSystrace from "installSystrace" /* 16494 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16299 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80598 = () => {
  let closure_0 = GenerateInvite(f21414[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21414, arg0);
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
const f21404 = () => BackgroundSync(f21404[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80598);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21405 = () => TTITestAction(f21405[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80598);
}
const Disconnect = "Disconnect";
const f21406 = () => Disconnect(f21406[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80598);
const MarkAsRead = "MarkAsRead";
const f21407 = () => MarkAsRead(f21407[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80598);
const MuteAction = "MuteAction";
const f21408 = () => MuteAction(f21408[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80598);
const ToggleDeafen = "ToggleDeafen";
const f21409 = () => ToggleDeafen(f21409[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80598);
const ToggleSelfMute = "ToggleSelfMute";
const f21410 = () => ToggleSelfMute(f21410[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80598);
const DismissCallAction = "DismissCallAction";
const f21411 = () => DismissCallAction(f21411[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80598);
const DirectReply = "DirectReply";
const f21412 = () => DirectReply(f21412[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80598);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21413 = () => SelectVoiceChannel(f21413[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80598);
const GenerateInvite = "GenerateInvite";
const f21414 = () => GenerateInvite(f21414[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80598);
const result = size.fileFinishedImporting("index.native.tsx");
