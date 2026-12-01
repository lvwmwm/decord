// Module ID: 15887
// Function ID: 15888
// Name: NativeRPCImplementation
// Dependencies: [5045, 5068, 1239, 1192, 1232, 5101, 15888, 15946, 15947, 15948, 15950, 15951, 15952, 15954, 15955, 15967, 15968, 15969, 15971, 15973, 15974, 15975, 15976, 7640, 10214, 2]

// Module 15887 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7640 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 10214 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 15888 */;
import commands_activitiesDefault from "commands/activities" /* 15946 */;
import audioSessionDefault from "audioSession" /* 15947 */;
import authDefault from "auth" /* 15948 */;
import screenCaptureDefault from "screenCapture" /* 15950 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 15951 */;
import toastDefault from "toast" /* 15952 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 15954 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 15955 */;
import voiceSettingsDefault from "voiceSettings" /* 15967 */;
import userPopoutDefault from "userPopout" /* 15968 */;
import unsupportedDefault from "unsupported" /* 15969 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 15971 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 15974 */;
import screenCaptureEvents from "screenCaptureEvents" /* 15975 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 15976 */;
import AccessibilityStore from "AccessibilityStore" /* 5045 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5068 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1239 */;
import ThemeStore from "ThemeStore" /* 1192 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1232 */;
import StreamerModeStore from "StreamerModeStore" /* 5101 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 15973 */;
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
