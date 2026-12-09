// Module ID: 16325
// Function ID: 16326
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 16326, 16327, 16331, 16333, 16334, 16335, 16339, 16340, 16343, 16344, 16345, 16347, 16356, 16357, 16358, 16359, 16360, 16361, 16362, 16369, 16371, 16374, 16375, 16376, 16377, 16378, 16379, 16380, 16381, 16382, 16383, 2]

// Module 16325 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 16326 */;
import applicationDefault from "application" /* 16327 */;
import certifiedDevicesDefault from "certifiedDevices" /* 16331 */;
import channelsDefault from "channels" /* 16333 */;
import commands_configDefault from "commands/config" /* 16334 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 16335 */;
import contextDefault from "context" /* 16339 */;
import gameProfileDefault from "gameProfile" /* 16340 */;
import guildsDefault from "guilds" /* 16343 */;
import imagesDefault from "images" /* 16344 */;
import invitesDefault from "invites" /* 16345 */;
import linksDefault from "links" /* 16347 */;
import logsDefault from "logs" /* 16356 */;
import networkingDefault from "networking" /* 16357 */;
import providersDefault from "providers" /* 16358 */;
import relationshipsDefault from "relationships" /* 16359 */;
import setActivityDefault from "setActivity" /* 16360 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 16361 */;
import merged17Default from "merged17" /* 16362 */;
import subscriptionsDefault from "subscriptions" /* 16369 */;
import commands_userProfileDefault from "commands/userProfile" /* 16371 */;
import usersDefault from "users" /* 16374 */;
import userSettingsDefault from "userSettings" /* 16375 */;
import platformBehaviorsDefault from "platformBehaviors" /* 16376 */;
import soundboardDefault from "soundboard" /* 16377 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 16378 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 16379 */;
import conjureVoiceDefault from "conjureVoice" /* 16380 */;
import activitiesDefault from "activities" /* 16381 */;
import questsDefault from "quests" /* 16382 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 16383 */;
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
