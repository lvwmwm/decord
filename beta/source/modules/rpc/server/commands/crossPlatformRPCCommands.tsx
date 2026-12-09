// Module ID: 16286
// Function ID: 16287
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 16287, 16288, 16292, 16294, 16295, 16296, 16300, 16301, 16304, 16305, 16306, 16308, 16317, 16318, 16319, 16320, 16321, 16322, 16323, 16330, 16332, 16335, 16336, 16337, 16338, 16339, 16340, 16341, 16342, 16343, 16344, 2]

// Module 16286 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 16287 */;
import applicationDefault from "application" /* 16288 */;
import certifiedDevicesDefault from "certifiedDevices" /* 16292 */;
import channelsDefault from "channels" /* 16294 */;
import commands_configDefault from "commands/config" /* 16295 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 16296 */;
import contextDefault from "context" /* 16300 */;
import gameProfileDefault from "gameProfile" /* 16301 */;
import guildsDefault from "guilds" /* 16304 */;
import imagesDefault from "images" /* 16305 */;
import invitesDefault from "invites" /* 16306 */;
import linksDefault from "links" /* 16308 */;
import logsDefault from "logs" /* 16317 */;
import networkingDefault from "networking" /* 16318 */;
import providersDefault from "providers" /* 16319 */;
import relationshipsDefault from "relationships" /* 16320 */;
import setActivityDefault from "setActivity" /* 16321 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 16322 */;
import merged17Default from "merged17" /* 16323 */;
import subscriptionsDefault from "subscriptions" /* 16330 */;
import commands_userProfileDefault from "commands/userProfile" /* 16332 */;
import usersDefault from "users" /* 16335 */;
import userSettingsDefault from "userSettings" /* 16336 */;
import platformBehaviorsDefault from "platformBehaviors" /* 16337 */;
import soundboardDefault from "soundboard" /* 16338 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 16339 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 16340 */;
import conjureVoiceDefault from "conjureVoice" /* 16341 */;
import activitiesDefault from "activities" /* 16342 */;
import questsDefault from "quests" /* 16343 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 16344 */;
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
