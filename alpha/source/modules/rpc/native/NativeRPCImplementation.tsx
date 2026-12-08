// Module ID: 16297
// Function ID: 16298
// Name: NativeRPCImplementation
// Dependencies: [5190, 5213, 1240, 1193, 1233, 5246, 16298, 16358, 16359, 16360, 16362, 16363, 16364, 16366, 16367, 16379, 16380, 16381, 16382, 16384, 16385, 16386, 16387, 7732, 14247, 2]

// Module 16297 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7732 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14247 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16298 */;
import commands_activitiesDefault from "commands/activities" /* 16358 */;
import audioSessionDefault from "audioSession" /* 16359 */;
import authDefault from "auth" /* 16360 */;
import screenCaptureDefault from "screenCapture" /* 16362 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16363 */;
import toastDefault from "toast" /* 16364 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16366 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16367 */;
import voiceSettingsDefault from "voiceSettings" /* 16379 */;
import userPopoutDefault from "userPopout" /* 16380 */;
import unsupportedDefault from "unsupported" /* 16381 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16382 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16385 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16386 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16387 */;
import AccessibilityStore from "AccessibilityStore" /* 5190 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5213 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5246 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16384 */;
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
