// Module ID: 16366
// Function ID: 16367
// Name: NativeRPCImplementation
// Dependencies: [5239, 5262, 1240, 1193, 1233, 5294, 16367, 16427, 16428, 16429, 16431, 16432, 16433, 16435, 16436, 16448, 16449, 16450, 16451, 16453, 16454, 16455, 16456, 7780, 14315, 2]

// Module 16366 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7780 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14315 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16367 */;
import commands_activitiesDefault from "commands/activities" /* 16427 */;
import audioSessionDefault from "audioSession" /* 16428 */;
import authDefault from "auth" /* 16429 */;
import screenCaptureDefault from "screenCapture" /* 16431 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16432 */;
import toastDefault from "toast" /* 16433 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16435 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16436 */;
import voiceSettingsDefault from "voiceSettings" /* 16448 */;
import userPopoutDefault from "userPopout" /* 16449 */;
import unsupportedDefault from "unsupported" /* 16450 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16451 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16454 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16455 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16456 */;
import AccessibilityStore from "AccessibilityStore" /* 5239 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5262 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5294 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16453 */;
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
