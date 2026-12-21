// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16487, 16, 9, 1245, 16681, 16682, 17, 16684, 20501, 21370, 21372, 21373, 21374, 21375, 21377, 21378, 21379, 21380, 21381, 21382, 21383, 21384, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16681 */;
import installSystrace from "installSystrace" /* 16682 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16487 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80760 = () => {
  let closure_0 = GenerateInvite(f21430[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21430, arg0);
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
const f21420 = () => BackgroundSync(f21420[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80760);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21421 = () => TTITestAction(f21421[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80760);
}
const Disconnect = "Disconnect";
const f21422 = () => Disconnect(f21422[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80760);
const MarkAsRead = "MarkAsRead";
const f21423 = () => MarkAsRead(f21423[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80760);
const MuteAction = "MuteAction";
const f21424 = () => MuteAction(f21424[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80760);
const ToggleDeafen = "ToggleDeafen";
const f21425 = () => ToggleDeafen(f21425[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80760);
const ToggleSelfMute = "ToggleSelfMute";
const f21426 = () => ToggleSelfMute(f21426[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80760);
const DismissCallAction = "DismissCallAction";
const f21427 = () => DismissCallAction(f21427[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80760);
const DirectReply = "DirectReply";
const f21428 = () => DirectReply(f21428[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80760);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21429 = () => SelectVoiceChannel(f21429[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80760);
const GenerateInvite = "GenerateInvite";
const f21430 = () => GenerateInvite(f21430[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80760);
const result = size.fileFinishedImporting("index.native.tsx");
