// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16682, 16, 9, 1245, 16876, 16877, 17, 16879, 20668, 21538, 21540, 21541, 21542, 21543, 21545, 21546, 21547, 21548, 21549, 21550, 21551, 21552, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16876 */;
import installSystrace from "installSystrace" /* 16877 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16682 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81435 = () => {
  let closure_0 = GenerateInvite(f21598[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21598, arg0);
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
const f21588 = () => BackgroundSync(f21588[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81435);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21589 = () => TTITestAction(f21589[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81435);
}
const Disconnect = "Disconnect";
const f21590 = () => Disconnect(f21590[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81435);
const MarkAsRead = "MarkAsRead";
const f21591 = () => MarkAsRead(f21591[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81435);
const MuteAction = "MuteAction";
const f21592 = () => MuteAction(f21592[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81435);
const ToggleDeafen = "ToggleDeafen";
const f21593 = () => ToggleDeafen(f21593[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81435);
const ToggleSelfMute = "ToggleSelfMute";
const f21594 = () => ToggleSelfMute(f21594[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81435);
const DismissCallAction = "DismissCallAction";
const f21595 = () => DismissCallAction(f21595[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81435);
const DirectReply = "DirectReply";
const f21596 = () => DirectReply(f21596[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81435);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21597 = () => SelectVoiceChannel(f21597[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81435);
const GenerateInvite = "GenerateInvite";
const f21598 = () => GenerateInvite(f21598[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81435);
const result = size.fileFinishedImporting("index.native.tsx");
