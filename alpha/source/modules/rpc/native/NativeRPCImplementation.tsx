// Module ID: 16384
// Function ID: 16385
// Name: NativeRPCImplementation
// Dependencies: [5243, 5266, 1240, 1193, 1233, 5298, 16385, 16445, 16446, 16447, 16449, 16450, 16451, 16453, 16454, 16466, 16467, 16468, 16469, 16471, 16472, 16473, 16474, 7785, 14332, 2]

// Module 16384 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7785 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14332 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16385 */;
import commands_activitiesDefault from "commands/activities" /* 16445 */;
import audioSessionDefault from "audioSession" /* 16446 */;
import authDefault from "auth" /* 16447 */;
import screenCaptureDefault from "screenCapture" /* 16449 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16450 */;
import toastDefault from "toast" /* 16451 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16453 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16454 */;
import voiceSettingsDefault from "voiceSettings" /* 16466 */;
import userPopoutDefault from "userPopout" /* 16467 */;
import unsupportedDefault from "unsupported" /* 16468 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16469 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16472 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16473 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16474 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5266 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5298 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16471 */;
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
