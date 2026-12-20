// Module ID: 16417
// Function ID: 16418
// Name: NativeRPCImplementation
// Dependencies: [5245, 5268, 1240, 1193, 1233, 5300, 16418, 16478, 16479, 16480, 16482, 16483, 16484, 16486, 16487, 16499, 16500, 16501, 16502, 16504, 16505, 16506, 16507, 7786, 14355, 2]

// Module 16417 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7786 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14355 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16418 */;
import commands_activitiesDefault from "commands/activities" /* 16478 */;
import audioSessionDefault from "audioSession" /* 16479 */;
import authDefault from "auth" /* 16480 */;
import screenCaptureDefault from "screenCapture" /* 16482 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16483 */;
import toastDefault from "toast" /* 16484 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16486 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16487 */;
import voiceSettingsDefault from "voiceSettings" /* 16499 */;
import userPopoutDefault from "userPopout" /* 16500 */;
import unsupportedDefault from "unsupported" /* 16501 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16502 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16505 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16506 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16507 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5268 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5300 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16504 */;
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
