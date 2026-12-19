// Module ID: 16727
// Function ID: 16728
// Name: NativeRPCImplementation
// Dependencies: [5300, 5323, 1241, 1194, 1234, 5500, 16728, 16788, 16789, 16790, 16792, 16793, 16794, 16796, 16797, 16805, 16806, 16807, 16808, 16810, 16811, 16812, 16813, 7856, 14575, 2]

// Module 16727 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7856 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14575 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16728 */;
import commands_activitiesDefault from "commands/activities" /* 16788 */;
import audioSessionDefault from "audioSession" /* 16789 */;
import authDefault from "auth" /* 16790 */;
import screenCaptureDefault from "screenCapture" /* 16792 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16793 */;
import toastDefault from "toast" /* 16794 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16796 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16797 */;
import voiceSettingsDefault from "voiceSettings" /* 16805 */;
import userPopoutDefault from "userPopout" /* 16806 */;
import unsupportedDefault from "unsupported" /* 16807 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16808 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16811 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16812 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16813 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5323 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5500 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16810 */;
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
