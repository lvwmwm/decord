// Module ID: 16418
// Function ID: 16419
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 16419, 16420, 16424, 16426, 16427, 16428, 16432, 16433, 16436, 16437, 16438, 16440, 16449, 16450, 16451, 16452, 16453, 16454, 16455, 16462, 16464, 16467, 16468, 16469, 16470, 16471, 16472, 16473, 16474, 16475, 16476, 2]

// Module 16418 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 16419 */;
import applicationDefault from "application" /* 16420 */;
import certifiedDevicesDefault from "certifiedDevices" /* 16424 */;
import channelsDefault from "channels" /* 16426 */;
import commands_configDefault from "commands/config" /* 16427 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 16428 */;
import contextDefault from "context" /* 16432 */;
import gameProfileDefault from "gameProfile" /* 16433 */;
import guildsDefault from "guilds" /* 16436 */;
import imagesDefault from "images" /* 16437 */;
import invitesDefault from "invites" /* 16438 */;
import linksDefault from "links" /* 16440 */;
import logsDefault from "logs" /* 16449 */;
import networkingDefault from "networking" /* 16450 */;
import providersDefault from "providers" /* 16451 */;
import relationshipsDefault from "relationships" /* 16452 */;
import setActivityDefault from "setActivity" /* 16453 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 16454 */;
import merged17Default from "merged17" /* 16455 */;
import subscriptionsDefault from "subscriptions" /* 16462 */;
import commands_userProfileDefault from "commands/userProfile" /* 16464 */;
import usersDefault from "users" /* 16467 */;
import userSettingsDefault from "userSettings" /* 16468 */;
import platformBehaviorsDefault from "platformBehaviors" /* 16469 */;
import soundboardDefault from "soundboard" /* 16470 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 16471 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 16472 */;
import conjureVoiceDefault from "conjureVoice" /* 16473 */;
import activitiesDefault from "activities" /* 16474 */;
import questsDefault from "quests" /* 16475 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 16476 */;
import size from "module_2" /* 2 */;

let CREATE_LOCAL_CLIP;
let END_LOCAL_CLIPS_SESSION;
let GET_LOCAL_CLIPS;
let READ_LOCAL_CLIP_VIDEO;
let REQUEST_LOCAL_CLIPS_ACCESS;
const RPCCommands = Constants.RPCCommands;
const obj = { [GET_LOCAL_CLIPS]: unavailableCommand.unsupportedCommand, [REQUEST_LOCAL_CLIPS_ACCESS]: unavailableCommand.unsupportedCommand, [READ_LOCAL_CLIP_VIDEO]: unavailableCommand.unsupportedCommand, [CREATE_LOCAL_CLIP]: unavailableCommand.unsupportedCommand, [END_LOCAL_CLIPS_SESSION]: unavailableCommand.unsupportedCommand };
({ GET_LOCAL_CLIPS, REQUEST_LOCAL_CLIPS_ACCESS, READ_LOCAL_CLIP_VIDEO, CREATE_LOCAL_CLIP, END_LOCAL_CLIPS_SESSION } = RPCCommands);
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
