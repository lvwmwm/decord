// Module ID: 16927
// Function ID: 16928
// Name: NativeRPCImplementation
// Dependencies: [5399, 5422, 1241, 1194, 1234, 5600, 16928, 16988, 16989, 16990, 16992, 16993, 16994, 16996, 16997, 16998, 16999, 17000, 17002, 17003, 17004, 17005, 7958, 14817, 2]

// Module 16927 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7958 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14817 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16928 */;
import commands_activitiesDefault from "commands/activities" /* 16988 */;
import audioSessionDefault from "audioSession" /* 16989 */;
import authDefault from "auth" /* 16990 */;
import screenCaptureDefault from "screenCapture" /* 16992 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16993 */;
import toastDefault from "toast" /* 16994 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16996 */;
import voiceSettingsDefault from "voiceSettings" /* 16997 */;
import userPopoutDefault from "userPopout" /* 16998 */;
import unsupportedDefault from "unsupported" /* 16999 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 17000 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 17003 */;
import screenCaptureEvents from "screenCaptureEvents" /* 17004 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 17005 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5600 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 17002 */;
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
