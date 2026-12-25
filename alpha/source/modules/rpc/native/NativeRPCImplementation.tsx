// Module ID: 16871
// Function ID: 16872
// Name: NativeRPCImplementation
// Dependencies: [5399, 5422, 1241, 1194, 1234, 5599, 16872, 16932, 16933, 16934, 16936, 16937, 16938, 16940, 16941, 16942, 16943, 16944, 16946, 16947, 16948, 16949, 7957, 14750, 2]

// Module 16871 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7957 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14750 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16872 */;
import commands_activitiesDefault from "commands/activities" /* 16932 */;
import audioSessionDefault from "audioSession" /* 16933 */;
import authDefault from "auth" /* 16934 */;
import screenCaptureDefault from "screenCapture" /* 16936 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16937 */;
import toastDefault from "toast" /* 16938 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16940 */;
import voiceSettingsDefault from "voiceSettings" /* 16941 */;
import userPopoutDefault from "userPopout" /* 16942 */;
import unsupportedDefault from "unsupported" /* 16943 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16944 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16947 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16948 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16949 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5599 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16946 */;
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
const voiceSettings = Object.assign(voiceSettingsDefault);
const userPopout = Object.assign(userPopoutDefault);
const unsupported = Object.assign(unsupportedDefault);
const obj2 = {};
Object.assign(crossPlatformRPCEventHandlersDefault);
const merged12 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged13 = Object.assign(screenCaptureEvents.screenCaptureEvents);
const merged14 = Object.assign(voiceSettingsEventHandlers.voiceSettingsEventHandlers);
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
