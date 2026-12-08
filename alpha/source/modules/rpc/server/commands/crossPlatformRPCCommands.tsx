// Module ID: 16298
// Function ID: 16299
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 16299, 16300, 16304, 16306, 16307, 16308, 16312, 16313, 16316, 16317, 16318, 16320, 16329, 16330, 16331, 16332, 16333, 16334, 16335, 16342, 16344, 16347, 16348, 16349, 16350, 16351, 16352, 16353, 16354, 16355, 16356, 2]

// Module 16298 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 16299 */;
import applicationDefault from "application" /* 16300 */;
import certifiedDevicesDefault from "certifiedDevices" /* 16304 */;
import channelsDefault from "channels" /* 16306 */;
import commands_configDefault from "commands/config" /* 16307 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 16308 */;
import contextDefault from "context" /* 16312 */;
import gameProfileDefault from "gameProfile" /* 16313 */;
import guildsDefault from "guilds" /* 16316 */;
import imagesDefault from "images" /* 16317 */;
import invitesDefault from "invites" /* 16318 */;
import linksDefault from "links" /* 16320 */;
import logsDefault from "logs" /* 16329 */;
import networkingDefault from "networking" /* 16330 */;
import providersDefault from "providers" /* 16331 */;
import relationshipsDefault from "relationships" /* 16332 */;
import setActivityDefault from "setActivity" /* 16333 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 16334 */;
import merged17Default from "merged17" /* 16335 */;
import subscriptionsDefault from "subscriptions" /* 16342 */;
import commands_userProfileDefault from "commands/userProfile" /* 16344 */;
import usersDefault from "users" /* 16347 */;
import userSettingsDefault from "userSettings" /* 16348 */;
import platformBehaviorsDefault from "platformBehaviors" /* 16349 */;
import soundboardDefault from "soundboard" /* 16350 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 16351 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 16352 */;
import conjureVoiceDefault from "conjureVoice" /* 16353 */;
import activitiesDefault from "activities" /* 16354 */;
import questsDefault from "quests" /* 16355 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 16356 */;
import size from "module_2" /* 2 */;

let GET_LOCAL_CLIPS;
let READ_LOCAL_CLIP_VIDEO;
let REQUEST_LOCAL_CLIPS_ACCESS;
const RPCCommands = Constants.RPCCommands;
const obj = { [GET_LOCAL_CLIPS]: unavailableCommand.unsupportedCommand, [REQUEST_LOCAL_CLIPS_ACCESS]: unavailableCommand.unsupportedCommand, [READ_LOCAL_CLIP_VIDEO]: unavailableCommand.unsupportedCommand };
({ GET_LOCAL_CLIPS, REQUEST_LOCAL_CLIPS_ACCESS, READ_LOCAL_CLIP_VIDEO } = RPCCommands);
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
