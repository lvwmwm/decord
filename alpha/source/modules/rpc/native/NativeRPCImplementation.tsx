// Module ID: 16088
// Function ID: 16089
// Name: NativeRPCImplementation
// Dependencies: [5155, 5178, 1239, 1192, 1232, 5211, 16089, 16148, 16149, 16150, 16152, 16153, 16154, 16156, 16157, 16169, 16170, 16171, 16172, 16174, 16175, 16176, 16177, 7689, 14065, 2]

// Module 16088 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7689 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14065 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16089 */;
import commands_activitiesDefault from "commands/activities" /* 16148 */;
import audioSessionDefault from "audioSession" /* 16149 */;
import authDefault from "auth" /* 16150 */;
import screenCaptureDefault from "screenCapture" /* 16152 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16153 */;
import toastDefault from "toast" /* 16154 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16156 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16157 */;
import voiceSettingsDefault from "voiceSettings" /* 16169 */;
import userPopoutDefault from "userPopout" /* 16170 */;
import unsupportedDefault from "unsupported" /* 16171 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16172 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16175 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16176 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16177 */;
import AccessibilityStore from "AccessibilityStore" /* 5155 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5178 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1239 */;
import ThemeStore from "ThemeStore" /* 1192 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1232 */;
import StreamerModeStore from "StreamerModeStore" /* 5211 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16174 */;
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
