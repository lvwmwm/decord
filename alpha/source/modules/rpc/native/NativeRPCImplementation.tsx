// Module ID: 17025
// Function ID: 17026
// Name: NativeRPCImplementation
// Dependencies: [5399, 5422, 1241, 1194, 1234, 5600, 17026, 17086, 17087, 17088, 17090, 17091, 17092, 17094, 17095, 17096, 17097, 17098, 17100, 17101, 17102, 17103, 7960, 14928, 2]

// Module 17025 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7960 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14928 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 17026 */;
import commands_activitiesDefault from "commands/activities" /* 17086 */;
import audioSessionDefault from "audioSession" /* 17087 */;
import authDefault from "auth" /* 17088 */;
import screenCaptureDefault from "screenCapture" /* 17090 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 17091 */;
import toastDefault from "toast" /* 17092 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 17094 */;
import voiceSettingsDefault from "voiceSettings" /* 17095 */;
import userPopoutDefault from "userPopout" /* 17096 */;
import unsupportedDefault from "unsupported" /* 17097 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 17098 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 17101 */;
import screenCaptureEvents from "screenCaptureEvents" /* 17102 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 17103 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5600 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 17100 */;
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
