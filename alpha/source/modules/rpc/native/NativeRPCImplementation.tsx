// Module ID: 16157
// Function ID: 16158
// Name: NativeRPCImplementation
// Dependencies: [5219, 5242, 1240, 1193, 1233, 5275, 16158, 16217, 16218, 16219, 16221, 16222, 16223, 16225, 16226, 16238, 16239, 16240, 16241, 16243, 16244, 16245, 16246, 7756, 14131, 2]

// Module 16157 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7756 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14131 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16158 */;
import commands_activitiesDefault from "commands/activities" /* 16217 */;
import audioSessionDefault from "audioSession" /* 16218 */;
import authDefault from "auth" /* 16219 */;
import screenCaptureDefault from "screenCapture" /* 16221 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16222 */;
import toastDefault from "toast" /* 16223 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16225 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16226 */;
import voiceSettingsDefault from "voiceSettings" /* 16238 */;
import userPopoutDefault from "userPopout" /* 16239 */;
import unsupportedDefault from "unsupported" /* 16240 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16241 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16244 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16245 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16246 */;
import AccessibilityStore from "AccessibilityStore" /* 5219 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5242 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5275 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16243 */;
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
