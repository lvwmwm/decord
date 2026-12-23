// Module ID: 16860
// Function ID: 16861
// Name: NativeRPCImplementation
// Dependencies: [5399, 5422, 1241, 1194, 1234, 5599, 16861, 16921, 16922, 16923, 16925, 16926, 16927, 16929, 16930, 16931, 16932, 16933, 16935, 16936, 16937, 16938, 7956, 14740, 2]

// Module 16860 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7956 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14740 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16861 */;
import commands_activitiesDefault from "commands/activities" /* 16921 */;
import audioSessionDefault from "audioSession" /* 16922 */;
import authDefault from "auth" /* 16923 */;
import screenCaptureDefault from "screenCapture" /* 16925 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16926 */;
import toastDefault from "toast" /* 16927 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16929 */;
import voiceSettingsDefault from "voiceSettings" /* 16930 */;
import userPopoutDefault from "userPopout" /* 16931 */;
import unsupportedDefault from "unsupported" /* 16932 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16933 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16936 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16937 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16938 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5599 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16935 */;
import size from "module_2" /* 2 */;

let items;
let items1;
const obj = {};
const merged = Object.assign(crossPlatformRPCCommands.crossPlatformCommands);
const activities = Object.assign(commands_activitiesDefault);
const audioSession = Object.assign(audioSessionDefault);
const auth = Object.assign(authDefault);
const screenCapture = Object.assign(screenCaptureDefault);
const setRunsInBackground = Object.assign(setRunsInBackgroundDefault);
const toast = Object.assign(toastDefault);
const frameRelaunchDeepLink = Object.assign(frameRelaunchDeepLinkDefault);
const voiceSettings = Object.assign(voiceSettingsDefault);
const userPopout = Object.assign(userPopoutDefault);
const unsupported = Object.assign(unsupportedDefault);
const obj2 = {};
Object.assign(crossPlatformRPCEventHandlersDefault);
const merged12 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged13 = Object.assign(screenCaptureEvents.screenCaptureEvents);
const merged14 = Object.assign(voiceSettingsEventHandlers.voiceSettingsEventHandlers);
const obj3 = {
  server: NativeRPCServerDefault,
  commands: obj,
  events: obj2,
  stores: items,
  transports: items1,
  registerTransportsForEmbeddedPlatform() {

  }
};
items = [ThemeStore, AccessibilityStore, UserSettingsProtoStore, ClientThemesBackgroundStore, CustomThemeMobileStore, StreamerModeStore];
items1 = [WebViewPostMessageTransportDefault];
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCImplementation.tsx");

export default obj3;
