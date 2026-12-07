// Module ID: 16284
// Function ID: 16285
// Name: NativeRPCImplementation
// Dependencies: [5187, 5210, 1240, 1193, 1233, 5243, 16285, 16345, 16346, 16347, 16349, 16350, 16351, 16353, 16354, 16366, 16367, 16368, 16369, 16371, 16372, 16373, 16374, 7728, 14239, 2]

// Module 16284 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7728 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14239 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16285 */;
import commands_activitiesDefault from "commands/activities" /* 16345 */;
import audioSessionDefault from "audioSession" /* 16346 */;
import authDefault from "auth" /* 16347 */;
import screenCaptureDefault from "screenCapture" /* 16349 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16350 */;
import toastDefault from "toast" /* 16351 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16353 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16354 */;
import voiceSettingsDefault from "voiceSettings" /* 16366 */;
import userPopoutDefault from "userPopout" /* 16367 */;
import unsupportedDefault from "unsupported" /* 16368 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16369 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16372 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16373 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16374 */;
import AccessibilityStore from "AccessibilityStore" /* 5187 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5210 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5243 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16371 */;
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
const pictureInPictureInteractive = Object.assign(pictureInPictureInteractiveDefault);
const voiceSettings = Object.assign(voiceSettingsDefault);
const userPopout = Object.assign(userPopoutDefault);
const unsupported = Object.assign(unsupportedDefault);
const obj2 = {};
Object.assign(crossPlatformRPCEventHandlersDefault);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(screenCaptureEvents.screenCaptureEvents);
const merged15 = Object.assign(voiceSettingsEventHandlers.voiceSettingsEventHandlers);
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
