// Module ID: 16156
// Function ID: 16157
// Name: NativeRPCImplementation
// Dependencies: [5219, 5242, 1240, 1193, 1233, 5275, 16157, 16216, 16217, 16218, 16220, 16221, 16222, 16224, 16225, 16237, 16238, 16239, 16240, 16242, 16243, 16244, 16245, 7754, 14130, 2]

// Module 16156 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7754 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14130 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16157 */;
import commands_activitiesDefault from "commands/activities" /* 16216 */;
import audioSessionDefault from "audioSession" /* 16217 */;
import authDefault from "auth" /* 16218 */;
import screenCaptureDefault from "screenCapture" /* 16220 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16221 */;
import toastDefault from "toast" /* 16222 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16224 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16225 */;
import voiceSettingsDefault from "voiceSettings" /* 16237 */;
import userPopoutDefault from "userPopout" /* 16238 */;
import unsupportedDefault from "unsupported" /* 16239 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16240 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16243 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16244 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16245 */;
import AccessibilityStore from "AccessibilityStore" /* 5219 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5242 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5275 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16242 */;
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
