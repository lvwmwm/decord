// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 15909, 16, 9, 1244, 16103, 16104, 17, 16106, 20251, 21107, 21108, 21109, 21110, 21111, 21113, 21114, 21115, 21116, 21117, 21118, 21119, 21120, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16103 */;
import installSystrace from "installSystrace" /* 16104 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 15909 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79832 = () => {
  let closure_0 = GenerateInvite(f21166[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21166, arg0);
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
const f21156 = () => BackgroundSync(f21156[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79832);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21157 = () => TTITestAction(f21157[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79832);
}
const Disconnect = "Disconnect";
const f21158 = () => Disconnect(f21158[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79832);
const MarkAsRead = "MarkAsRead";
const f21159 = () => MarkAsRead(f21159[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79832);
const MuteAction = "MuteAction";
const f21160 = () => MuteAction(f21160[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79832);
const ToggleDeafen = "ToggleDeafen";
const f21161 = () => ToggleDeafen(f21161[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79832);
const ToggleSelfMute = "ToggleSelfMute";
const f21162 = () => ToggleSelfMute(f21162[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79832);
const DismissCallAction = "DismissCallAction";
const f21163 = () => DismissCallAction(f21163[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79832);
const DirectReply = "DirectReply";
const f21164 = () => DirectReply(f21164[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79832);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21165 = () => SelectVoiceChannel(f21165[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79832);
const GenerateInvite = "GenerateInvite";
const f21166 = () => GenerateInvite(f21166[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79832);
const result = size.fileFinishedImporting("index.native.tsx");
