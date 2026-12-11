// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 15697, 16, 9, 1243, 15891, 15892, 17, 15894, 19695, 20544, 20545, 20546, 20547, 20548, 20550, 20551, 20552, 20553, 20554, 20555, 20556, 20557, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 15891 */;
import installSystrace from "installSystrace" /* 15892 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 15697 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1243 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f78118 = () => {
  let closure_0 = GenerateInvite(f20603[12]).default;
  return (arg0) => closure_0(GenerateInvite, f20603, arg0);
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
const f20593 = () => BackgroundSync(f20593[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f78118);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f20594 = () => TTITestAction(f20594[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f78118);
}
const Disconnect = "Disconnect";
const f20595 = () => Disconnect(f20595[15]);
AppRegistry.registerHeadlessTask("Disconnect", f78118);
const MarkAsRead = "MarkAsRead";
const f20596 = () => MarkAsRead(f20596[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f78118);
const MuteAction = "MuteAction";
const f20597 = () => MuteAction(f20597[17]);
AppRegistry.registerHeadlessTask("MuteAction", f78118);
const ToggleDeafen = "ToggleDeafen";
const f20598 = () => ToggleDeafen(f20598[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f78118);
const ToggleSelfMute = "ToggleSelfMute";
const f20599 = () => ToggleSelfMute(f20599[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f78118);
const DismissCallAction = "DismissCallAction";
const f20600 = () => DismissCallAction(f20600[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f78118);
const DirectReply = "DirectReply";
const f20601 = () => DirectReply(f20601[21]);
AppRegistry.registerHeadlessTask("DirectReply", f78118);
const SelectVoiceChannel = "SelectVoiceChannel";
const f20602 = () => SelectVoiceChannel(f20602[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f78118);
const GenerateInvite = "GenerateInvite";
const f20603 = () => GenerateInvite(f20603[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f78118);
const result = size.fileFinishedImporting("index.native.tsx");
