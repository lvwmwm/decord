// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16422, 16, 9, 1245, 16616, 16617, 17, 16619, 20536, 21400, 21402, 21403, 21404, 21405, 21407, 21408, 21409, 21410, 21411, 21412, 21413, 21414, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16616 */;
import installSystrace from "installSystrace" /* 16617 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16422 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80787 = () => {
  let closure_0 = GenerateInvite(f21460[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21460, arg0);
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
const f21450 = () => BackgroundSync(f21450[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80787);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21451 = () => TTITestAction(f21451[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80787);
}
const Disconnect = "Disconnect";
const f21452 = () => Disconnect(f21452[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80787);
const MarkAsRead = "MarkAsRead";
const f21453 = () => MarkAsRead(f21453[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80787);
const MuteAction = "MuteAction";
const f21454 = () => MuteAction(f21454[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80787);
const ToggleDeafen = "ToggleDeafen";
const f21455 = () => ToggleDeafen(f21455[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80787);
const ToggleSelfMute = "ToggleSelfMute";
const f21456 = () => ToggleSelfMute(f21456[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80787);
const DismissCallAction = "DismissCallAction";
const f21457 = () => DismissCallAction(f21457[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80787);
const DirectReply = "DirectReply";
const f21458 = () => DirectReply(f21458[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80787);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21459 = () => SelectVoiceChannel(f21459[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80787);
const GenerateInvite = "GenerateInvite";
const f21460 = () => GenerateInvite(f21460[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80787);
const result = size.fileFinishedImporting("index.native.tsx");
