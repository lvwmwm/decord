// Module ID: 16505
// Function ID: 16506
// Name: NativeRPCImplementation
// Dependencies: [5311, 5334, 1241, 1194, 1234, 5366, 16506, 16566, 16567, 16568, 16570, 16571, 16572, 16574, 16575, 16587, 16588, 16589, 16590, 16592, 16593, 16594, 16595, 7856, 14438, 2]

// Module 16505 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7856 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14438 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16506 */;
import commands_activitiesDefault from "commands/activities" /* 16566 */;
import audioSessionDefault from "audioSession" /* 16567 */;
import authDefault from "auth" /* 16568 */;
import screenCaptureDefault from "screenCapture" /* 16570 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16571 */;
import toastDefault from "toast" /* 16572 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16574 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16575 */;
import voiceSettingsDefault from "voiceSettings" /* 16587 */;
import userPopoutDefault from "userPopout" /* 16588 */;
import unsupportedDefault from "unsupported" /* 16589 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16590 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16593 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16594 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16595 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5334 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5366 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16592 */;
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
