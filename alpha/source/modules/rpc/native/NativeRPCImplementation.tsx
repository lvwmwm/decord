// Module ID: 16228
// Function ID: 16229
// Name: NativeRPCImplementation
// Dependencies: [5187, 5210, 1240, 1193, 1233, 5243, 16229, 16288, 16289, 16290, 16292, 16293, 16294, 16296, 16297, 16309, 16310, 16311, 16312, 16314, 16315, 16316, 16317, 7727, 14195, 2]

// Module 16228 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7727 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14195 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16229 */;
import commands_activitiesDefault from "commands/activities" /* 16288 */;
import audioSessionDefault from "audioSession" /* 16289 */;
import authDefault from "auth" /* 16290 */;
import screenCaptureDefault from "screenCapture" /* 16292 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16293 */;
import toastDefault from "toast" /* 16294 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16296 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16297 */;
import voiceSettingsDefault from "voiceSettings" /* 16309 */;
import userPopoutDefault from "userPopout" /* 16310 */;
import unsupportedDefault from "unsupported" /* 16311 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16312 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16315 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16316 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16317 */;
import AccessibilityStore from "AccessibilityStore" /* 5187 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5210 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5243 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16314 */;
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
