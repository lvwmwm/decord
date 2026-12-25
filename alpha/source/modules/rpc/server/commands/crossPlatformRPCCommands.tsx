// Module ID: 16872
// Function ID: 16873
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 16873, 16874, 16878, 16880, 16881, 16882, 16886, 16887, 16890, 16891, 16892, 16894, 16903, 16904, 16905, 16906, 16907, 16908, 16909, 16916, 16918, 16921, 16922, 16923, 16924, 16925, 16926, 16927, 16928, 16929, 16930, 2]

// Module 16872 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 16873 */;
import applicationDefault from "application" /* 16874 */;
import certifiedDevicesDefault from "certifiedDevices" /* 16878 */;
import channelsDefault from "channels" /* 16880 */;
import commands_configDefault from "commands/config" /* 16881 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 16882 */;
import contextDefault from "context" /* 16886 */;
import gameProfileDefault from "gameProfile" /* 16887 */;
import guildsDefault from "guilds" /* 16890 */;
import imagesDefault from "images" /* 16891 */;
import invitesDefault from "invites" /* 16892 */;
import linksDefault from "links" /* 16894 */;
import logsDefault from "logs" /* 16903 */;
import networkingDefault from "networking" /* 16904 */;
import providersDefault from "providers" /* 16905 */;
import relationshipsDefault from "relationships" /* 16906 */;
import setActivityDefault from "setActivity" /* 16907 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 16908 */;
import merged17Default from "merged17" /* 16909 */;
import subscriptionsDefault from "subscriptions" /* 16916 */;
import commands_userProfileDefault from "commands/userProfile" /* 16918 */;
import usersDefault from "users" /* 16921 */;
import userSettingsDefault from "userSettings" /* 16922 */;
import platformBehaviorsDefault from "platformBehaviors" /* 16923 */;
import soundboardDefault from "soundboard" /* 16924 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 16925 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 16926 */;
import conjureVoiceDefault from "conjureVoice" /* 16927 */;
import activitiesDefault from "activities" /* 16928 */;
import questsDefault from "quests" /* 16929 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 16930 */;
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
