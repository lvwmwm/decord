// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 15841, 16, 9, 1243, 16035, 16036, 17, 16038, 20182, 21035, 21036, 21037, 21038, 21039, 21041, 21042, 21043, 21044, 21045, 21046, 21047, 21048, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16035 */;
import installSystrace from "installSystrace" /* 16036 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 15841 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1243 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79635 = () => {
  let closure_0 = GenerateInvite(f21094[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21094, arg0);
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
const f21084 = () => BackgroundSync(f21084[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79635);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21085 = () => TTITestAction(f21085[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79635);
}
const Disconnect = "Disconnect";
const f21086 = () => Disconnect(f21086[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79635);
const MarkAsRead = "MarkAsRead";
const f21087 = () => MarkAsRead(f21087[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79635);
const MuteAction = "MuteAction";
const f21088 = () => MuteAction(f21088[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79635);
const ToggleDeafen = "ToggleDeafen";
const f21089 = () => ToggleDeafen(f21089[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79635);
const ToggleSelfMute = "ToggleSelfMute";
const f21090 = () => ToggleSelfMute(f21090[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79635);
const DismissCallAction = "DismissCallAction";
const f21091 = () => DismissCallAction(f21091[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79635);
const DirectReply = "DirectReply";
const f21092 = () => DirectReply(f21092[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79635);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21093 = () => SelectVoiceChannel(f21093[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79635);
const GenerateInvite = "GenerateInvite";
const f21094 = () => GenerateInvite(f21094[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79635);
const result = size.fileFinishedImporting("index.native.tsx");
