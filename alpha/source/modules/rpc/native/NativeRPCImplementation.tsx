// Module ID: 16507
// Function ID: 16508
// Name: NativeRPCImplementation
// Dependencies: [5311, 5334, 1241, 1194, 1234, 5366, 16508, 16568, 16569, 16570, 16572, 16573, 16574, 16576, 16577, 16589, 16590, 16591, 16592, 16594, 16595, 16596, 16597, 7856, 14440, 2]

// Module 16507 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7856 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14440 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16508 */;
import commands_activitiesDefault from "commands/activities" /* 16568 */;
import audioSessionDefault from "audioSession" /* 16569 */;
import authDefault from "auth" /* 16570 */;
import screenCaptureDefault from "screenCapture" /* 16572 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16573 */;
import toastDefault from "toast" /* 16574 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16576 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16577 */;
import voiceSettingsDefault from "voiceSettings" /* 16589 */;
import userPopoutDefault from "userPopout" /* 16590 */;
import unsupportedDefault from "unsupported" /* 16591 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16592 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16595 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16596 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16597 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5334 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5366 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16594 */;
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
