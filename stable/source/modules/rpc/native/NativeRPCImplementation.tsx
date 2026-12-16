// Module ID: 16285
// Function ID: 16286
// Name: NativeRPCImplementation
// Dependencies: [5189, 5212, 1240, 1193, 1233, 5245, 16286, 16346, 16347, 16348, 16350, 16351, 16352, 16354, 16355, 16367, 16368, 16369, 16370, 16372, 16373, 16374, 16375, 7730, 14241, 2]

// Module 16285 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7730 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14241 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16286 */;
import commands_activitiesDefault from "commands/activities" /* 16346 */;
import audioSessionDefault from "audioSession" /* 16347 */;
import authDefault from "auth" /* 16348 */;
import screenCaptureDefault from "screenCapture" /* 16350 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16351 */;
import toastDefault from "toast" /* 16352 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16354 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16355 */;
import voiceSettingsDefault from "voiceSettings" /* 16367 */;
import userPopoutDefault from "userPopout" /* 16368 */;
import unsupportedDefault from "unsupported" /* 16369 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16370 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16373 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16374 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16375 */;
import AccessibilityStore from "AccessibilityStore" /* 5189 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5212 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5245 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16372 */;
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
