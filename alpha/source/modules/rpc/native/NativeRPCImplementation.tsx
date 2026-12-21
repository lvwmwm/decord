// Module ID: 16735
// Function ID: 16736
// Name: NativeRPCImplementation
// Dependencies: [5300, 5323, 1241, 1194, 1234, 5500, 16736, 16796, 16797, 16798, 16800, 16801, 16802, 16804, 16805, 16813, 16814, 16815, 16816, 16818, 16819, 16820, 16821, 7856, 14621, 2]

// Module 16735 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7856 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14621 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16736 */;
import commands_activitiesDefault from "commands/activities" /* 16796 */;
import audioSessionDefault from "audioSession" /* 16797 */;
import authDefault from "auth" /* 16798 */;
import screenCaptureDefault from "screenCapture" /* 16800 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16801 */;
import toastDefault from "toast" /* 16802 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16804 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16805 */;
import voiceSettingsDefault from "voiceSettings" /* 16813 */;
import userPopoutDefault from "userPopout" /* 16814 */;
import unsupportedDefault from "unsupported" /* 16815 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16816 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16819 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16820 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16821 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5323 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5500 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16818 */;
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
