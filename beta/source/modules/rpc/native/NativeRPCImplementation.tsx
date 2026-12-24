// Module ID: 16858
// Function ID: 16859
// Name: NativeRPCImplementation
// Dependencies: [5397, 5420, 1241, 1194, 1234, 5597, 16859, 16919, 16920, 16921, 16923, 16924, 16925, 16927, 16928, 16929, 16930, 16931, 16933, 16934, 16935, 16936, 7954, 14738, 2]

// Module 16858 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7954 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14738 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16859 */;
import commands_activitiesDefault from "commands/activities" /* 16919 */;
import audioSessionDefault from "audioSession" /* 16920 */;
import authDefault from "auth" /* 16921 */;
import screenCaptureDefault from "screenCapture" /* 16923 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16924 */;
import toastDefault from "toast" /* 16925 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16927 */;
import voiceSettingsDefault from "voiceSettings" /* 16928 */;
import userPopoutDefault from "userPopout" /* 16929 */;
import unsupportedDefault from "unsupported" /* 16930 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16931 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16934 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16935 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16936 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5420 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5597 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16933 */;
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
