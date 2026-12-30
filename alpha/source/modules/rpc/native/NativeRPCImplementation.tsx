// Module ID: 16990
// Function ID: 16991
// Name: NativeRPCImplementation
// Dependencies: [5399, 5422, 1241, 1194, 1234, 5600, 16991, 17051, 17052, 17053, 17055, 17056, 17057, 17059, 17060, 17061, 17062, 17063, 17065, 17066, 17067, 17068, 7960, 14834, 2]

// Module 16990 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7960 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14834 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16991 */;
import commands_activitiesDefault from "commands/activities" /* 17051 */;
import audioSessionDefault from "audioSession" /* 17052 */;
import authDefault from "auth" /* 17053 */;
import screenCaptureDefault from "screenCapture" /* 17055 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 17056 */;
import toastDefault from "toast" /* 17057 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 17059 */;
import voiceSettingsDefault from "voiceSettings" /* 17060 */;
import userPopoutDefault from "userPopout" /* 17061 */;
import unsupportedDefault from "unsupported" /* 17062 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 17063 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 17066 */;
import screenCaptureEvents from "screenCaptureEvents" /* 17067 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 17068 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5600 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 17065 */;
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
