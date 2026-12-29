// Module ID: 16928
// Function ID: 16929
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 16929, 16930, 16934, 16936, 16937, 16938, 16942, 16943, 16946, 16947, 16948, 16950, 16959, 16960, 16961, 16962, 16963, 16964, 16965, 16972, 16974, 16977, 16978, 16979, 16980, 16981, 16982, 16983, 16984, 16985, 16986, 2]

// Module 16928 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 16929 */;
import applicationDefault from "application" /* 16930 */;
import certifiedDevicesDefault from "certifiedDevices" /* 16934 */;
import channelsDefault from "channels" /* 16936 */;
import commands_configDefault from "commands/config" /* 16937 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 16938 */;
import contextDefault from "context" /* 16942 */;
import gameProfileDefault from "gameProfile" /* 16943 */;
import guildsDefault from "guilds" /* 16946 */;
import imagesDefault from "images" /* 16947 */;
import invitesDefault from "invites" /* 16948 */;
import linksDefault from "links" /* 16950 */;
import logsDefault from "logs" /* 16959 */;
import networkingDefault from "networking" /* 16960 */;
import providersDefault from "providers" /* 16961 */;
import relationshipsDefault from "relationships" /* 16962 */;
import setActivityDefault from "setActivity" /* 16963 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 16964 */;
import merged17Default from "merged17" /* 16965 */;
import subscriptionsDefault from "subscriptions" /* 16972 */;
import commands_userProfileDefault from "commands/userProfile" /* 16974 */;
import usersDefault from "users" /* 16977 */;
import userSettingsDefault from "userSettings" /* 16978 */;
import platformBehaviorsDefault from "platformBehaviors" /* 16979 */;
import soundboardDefault from "soundboard" /* 16980 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 16981 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 16982 */;
import conjureVoiceDefault from "conjureVoice" /* 16983 */;
import activitiesDefault from "activities" /* 16984 */;
import questsDefault from "quests" /* 16985 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 16986 */;
import size from "module_2" /* 2 */;

let CREATE_LOCAL_CLIP;
let END_LOCAL_CLIPS_SESSION;
let GET_LOCAL_CLIPS;
let READ_LOCAL_CLIP_VIDEO;
let REQUEST_LOCAL_CLIPS_ACCESS;
let SAVE_LOCAL_CLIP_EXPORT;
const RPCCommands = Constants.RPCCommands;
const obj = { [GET_LOCAL_CLIPS]: unavailableCommand.unsupportedCommand, [REQUEST_LOCAL_CLIPS_ACCESS]: unavailableCommand.unsupportedCommand, [READ_LOCAL_CLIP_VIDEO]: unavailableCommand.unsupportedCommand, [CREATE_LOCAL_CLIP]: unavailableCommand.unsupportedCommand, [END_LOCAL_CLIPS_SESSION]: unavailableCommand.unsupportedCommand, [SAVE_LOCAL_CLIP_EXPORT]: unavailableCommand.unsupportedCommand };
({ GET_LOCAL_CLIPS, REQUEST_LOCAL_CLIPS_ACCESS, READ_LOCAL_CLIP_VIDEO, CREATE_LOCAL_CLIP, END_LOCAL_CLIPS_SESSION, SAVE_LOCAL_CLIP_EXPORT } = RPCCommands);
const application = Object.assign(applicationDefault);
const certifiedDevices = Object.assign(certifiedDevicesDefault);
const channels = Object.assign(channelsDefault);
const config = Object.assign(commands_configDefault);
const confirmModal = Object.assign(commands_confirmModalDefault);
const context = Object.assign(contextDefault);
const gameProfile = Object.assign(gameProfileDefault);
const guilds = Object.assign(guildsDefault);
const images = Object.assign(imagesDefault);
const invites = Object.assign(invitesDefault);
const links = Object.assign(linksDefault);
const logs = Object.assign(logsDefault);
const networking = Object.assign(networkingDefault);
const providers = Object.assign(providersDefault);
const relationships = Object.assign(relationshipsDefault);
const setActivity = Object.assign(setActivityDefault);
const setOrientationLockState = Object.assign(setOrientationLockStateDefault);
const merged17 = Object.assign(merged17Default);
const subscriptions = Object.assign(subscriptionsDefault);
const userProfile = Object.assign(commands_userProfileDefault);
const users = Object.assign(usersDefault);
const userSettings = Object.assign(userSettingsDefault);
const platformBehaviors = Object.assign(platformBehaviorsDefault);
const soundboard = Object.assign(soundboardDefault);
const conjureDevicePermissions = Object.assign(commands_conjureDevicePermissionsDefault);
const conjureLivePreview = Object.assign(conjureLivePreviewDefault);
const conjureVoice = Object.assign(conjureVoiceDefault);
const activities = Object.assign(activitiesDefault);
const quests = Object.assign(questsDefault);
const voiceChannelChat = Object.assign(voiceChannelChatDefault);
const result = size.fileFinishedImporting("modules/rpc/server/commands/crossPlatformRPCCommands.tsx");

export const crossPlatformCommands = obj;
