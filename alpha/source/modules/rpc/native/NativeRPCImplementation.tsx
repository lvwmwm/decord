// Module ID: 16546
// Function ID: 16547
// Name: NativeRPCImplementation
// Dependencies: [5316, 5339, 1241, 1194, 1234, 5371, 16547, 16607, 16608, 16609, 16611, 16612, 16613, 16615, 16616, 16624, 16625, 16626, 16627, 16629, 16630, 16631, 16632, 7871, 14475, 2]

// Module 16546 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7871 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14475 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16547 */;
import commands_activitiesDefault from "commands/activities" /* 16607 */;
import audioSessionDefault from "audioSession" /* 16608 */;
import authDefault from "auth" /* 16609 */;
import screenCaptureDefault from "screenCapture" /* 16611 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16612 */;
import toastDefault from "toast" /* 16613 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16615 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16616 */;
import voiceSettingsDefault from "voiceSettings" /* 16624 */;
import userPopoutDefault from "userPopout" /* 16625 */;
import unsupportedDefault from "unsupported" /* 16626 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16627 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16630 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16631 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16632 */;
import AccessibilityStore from "AccessibilityStore" /* 5316 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5339 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5371 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16629 */;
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
