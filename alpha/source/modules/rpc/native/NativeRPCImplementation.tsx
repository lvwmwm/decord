// Module ID: 16669
// Function ID: 16670
// Name: NativeRPCImplementation
// Dependencies: [5328, 5351, 1241, 1194, 1234, 5528, 16670, 16730, 16731, 16732, 16734, 16735, 16736, 16738, 16739, 16747, 16748, 16749, 16750, 16752, 16753, 16754, 16755, 7884, 14506, 2]

// Module 16669 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7884 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14506 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16670 */;
import commands_activitiesDefault from "commands/activities" /* 16730 */;
import audioSessionDefault from "audioSession" /* 16731 */;
import authDefault from "auth" /* 16732 */;
import screenCaptureDefault from "screenCapture" /* 16734 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16735 */;
import toastDefault from "toast" /* 16736 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16738 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16739 */;
import voiceSettingsDefault from "voiceSettings" /* 16747 */;
import userPopoutDefault from "userPopout" /* 16748 */;
import unsupportedDefault from "unsupported" /* 16749 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16750 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16753 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16754 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16755 */;
import AccessibilityStore from "AccessibilityStore" /* 5328 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5351 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5528 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16752 */;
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
