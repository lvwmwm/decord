// Module ID: 17026
// Function ID: 17027
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 17027, 17028, 17032, 17034, 17035, 17036, 17040, 17041, 17044, 17045, 17046, 17048, 17057, 17058, 17059, 17060, 17061, 17062, 17063, 17070, 17072, 17075, 17076, 17077, 17078, 17079, 17080, 17081, 17082, 17083, 17084, 2]

// Module 17026 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 17027 */;
import applicationDefault from "application" /* 17028 */;
import certifiedDevicesDefault from "certifiedDevices" /* 17032 */;
import channelsDefault from "channels" /* 17034 */;
import commands_configDefault from "commands/config" /* 17035 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 17036 */;
import contextDefault from "context" /* 17040 */;
import gameProfileDefault from "gameProfile" /* 17041 */;
import guildsDefault from "guilds" /* 17044 */;
import imagesDefault from "images" /* 17045 */;
import invitesDefault from "invites" /* 17046 */;
import linksDefault from "links" /* 17048 */;
import logsDefault from "logs" /* 17057 */;
import networkingDefault from "networking" /* 17058 */;
import providersDefault from "providers" /* 17059 */;
import relationshipsDefault from "relationships" /* 17060 */;
import setActivityDefault from "setActivity" /* 17061 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 17062 */;
import merged17Default from "merged17" /* 17063 */;
import subscriptionsDefault from "subscriptions" /* 17070 */;
import commands_userProfileDefault from "commands/userProfile" /* 17072 */;
import usersDefault from "users" /* 17075 */;
import userSettingsDefault from "userSettings" /* 17076 */;
import platformBehaviorsDefault from "platformBehaviors" /* 17077 */;
import soundboardDefault from "soundboard" /* 17078 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 17079 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 17080 */;
import conjureVoiceDefault from "conjureVoice" /* 17081 */;
import activitiesDefault from "activities" /* 17082 */;
import questsDefault from "quests" /* 17083 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 17084 */;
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
