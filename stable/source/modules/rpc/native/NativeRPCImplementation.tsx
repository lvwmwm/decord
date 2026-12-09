// Module ID: 15944
// Function ID: 15945
// Name: NativeRPCImplementation
// Dependencies: [5102, 5125, 1239, 1192, 1232, 5158, 15945, 16003, 16004, 16005, 16007, 16008, 16009, 16011, 16012, 16024, 16025, 16026, 16028, 16030, 16031, 16032, 16033, 7697, 10272, 2]

// Module 15944 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7697 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 10272 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 15945 */;
import commands_activitiesDefault from "commands/activities" /* 16003 */;
import audioSessionDefault from "audioSession" /* 16004 */;
import authDefault from "auth" /* 16005 */;
import screenCaptureDefault from "screenCapture" /* 16007 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16008 */;
import toastDefault from "toast" /* 16009 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16011 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16012 */;
import voiceSettingsDefault from "voiceSettings" /* 16024 */;
import userPopoutDefault from "userPopout" /* 16025 */;
import unsupportedDefault from "unsupported" /* 16026 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16028 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16031 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16032 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16033 */;
import AccessibilityStore from "AccessibilityStore" /* 5102 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5125 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1239 */;
import ThemeStore from "ThemeStore" /* 1192 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1232 */;
import StreamerModeStore from "StreamerModeStore" /* 5158 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16030 */;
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
