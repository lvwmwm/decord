// Module ID: 16413
// Function ID: 16414
// Name: NativeRPCImplementation
// Dependencies: [5245, 5268, 1240, 1193, 1233, 5300, 16414, 16474, 16475, 16476, 16478, 16479, 16480, 16482, 16483, 16495, 16496, 16497, 16498, 16500, 16501, 16502, 16503, 7786, 14349, 2]

// Module 16413 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7786 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14349 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16414 */;
import commands_activitiesDefault from "commands/activities" /* 16474 */;
import audioSessionDefault from "audioSession" /* 16475 */;
import authDefault from "auth" /* 16476 */;
import screenCaptureDefault from "screenCapture" /* 16478 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16479 */;
import toastDefault from "toast" /* 16480 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16482 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16483 */;
import voiceSettingsDefault from "voiceSettings" /* 16495 */;
import userPopoutDefault from "userPopout" /* 16496 */;
import unsupportedDefault from "unsupported" /* 16497 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16498 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16501 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16502 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16503 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5268 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5300 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16500 */;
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
