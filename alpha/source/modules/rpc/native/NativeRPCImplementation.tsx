// Module ID: 16324
// Function ID: 16325
// Name: NativeRPCImplementation
// Dependencies: [5205, 5228, 1240, 1193, 1233, 5260, 16325, 16385, 16386, 16387, 16389, 16390, 16391, 16393, 16394, 16406, 16407, 16408, 16409, 16411, 16412, 16413, 16414, 7746, 14271, 2]

// Module 16324 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7746 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14271 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16325 */;
import commands_activitiesDefault from "commands/activities" /* 16385 */;
import audioSessionDefault from "audioSession" /* 16386 */;
import authDefault from "auth" /* 16387 */;
import screenCaptureDefault from "screenCapture" /* 16389 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16390 */;
import toastDefault from "toast" /* 16391 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16393 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16394 */;
import voiceSettingsDefault from "voiceSettings" /* 16406 */;
import userPopoutDefault from "userPopout" /* 16407 */;
import unsupportedDefault from "unsupported" /* 16408 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16409 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16412 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16413 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16414 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5228 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5260 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16411 */;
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
