// Module ID: 16859
// Function ID: 16860
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 16860, 16861, 16865, 16867, 16868, 16869, 16873, 16874, 16877, 16878, 16879, 16881, 16890, 16891, 16892, 16893, 16894, 16895, 16896, 16903, 16905, 16908, 16909, 16910, 16911, 16912, 16913, 16914, 16915, 16916, 16917, 2]

// Module 16859 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 16860 */;
import applicationDefault from "application" /* 16861 */;
import certifiedDevicesDefault from "certifiedDevices" /* 16865 */;
import channelsDefault from "channels" /* 16867 */;
import commands_configDefault from "commands/config" /* 16868 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 16869 */;
import contextDefault from "context" /* 16873 */;
import gameProfileDefault from "gameProfile" /* 16874 */;
import guildsDefault from "guilds" /* 16877 */;
import imagesDefault from "images" /* 16878 */;
import invitesDefault from "invites" /* 16879 */;
import linksDefault from "links" /* 16881 */;
import logsDefault from "logs" /* 16890 */;
import networkingDefault from "networking" /* 16891 */;
import providersDefault from "providers" /* 16892 */;
import relationshipsDefault from "relationships" /* 16893 */;
import setActivityDefault from "setActivity" /* 16894 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 16895 */;
import merged17Default from "merged17" /* 16896 */;
import subscriptionsDefault from "subscriptions" /* 16903 */;
import commands_userProfileDefault from "commands/userProfile" /* 16905 */;
import usersDefault from "users" /* 16908 */;
import userSettingsDefault from "userSettings" /* 16909 */;
import platformBehaviorsDefault from "platformBehaviors" /* 16910 */;
import soundboardDefault from "soundboard" /* 16911 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 16912 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 16913 */;
import conjureVoiceDefault from "conjureVoice" /* 16914 */;
import activitiesDefault from "activities" /* 16915 */;
import questsDefault from "quests" /* 16916 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 16917 */;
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
