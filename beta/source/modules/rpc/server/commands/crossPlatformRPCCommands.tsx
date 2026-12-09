// Module ID: 16284
// Function ID: 16285
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 16285, 16286, 16290, 16292, 16293, 16294, 16298, 16299, 16302, 16303, 16304, 16306, 16315, 16316, 16317, 16318, 16319, 16320, 16321, 16328, 16330, 16333, 16334, 16335, 16336, 16337, 16338, 16339, 16340, 16341, 16342, 2]

// Module 16284 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 16285 */;
import applicationDefault from "application" /* 16286 */;
import certifiedDevicesDefault from "certifiedDevices" /* 16290 */;
import channelsDefault from "channels" /* 16292 */;
import commands_configDefault from "commands/config" /* 16293 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 16294 */;
import contextDefault from "context" /* 16298 */;
import gameProfileDefault from "gameProfile" /* 16299 */;
import guildsDefault from "guilds" /* 16302 */;
import imagesDefault from "images" /* 16303 */;
import invitesDefault from "invites" /* 16304 */;
import linksDefault from "links" /* 16306 */;
import logsDefault from "logs" /* 16315 */;
import networkingDefault from "networking" /* 16316 */;
import providersDefault from "providers" /* 16317 */;
import relationshipsDefault from "relationships" /* 16318 */;
import setActivityDefault from "setActivity" /* 16319 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 16320 */;
import merged17Default from "merged17" /* 16321 */;
import subscriptionsDefault from "subscriptions" /* 16328 */;
import commands_userProfileDefault from "commands/userProfile" /* 16330 */;
import usersDefault from "users" /* 16333 */;
import userSettingsDefault from "userSettings" /* 16334 */;
import platformBehaviorsDefault from "platformBehaviors" /* 16335 */;
import soundboardDefault from "soundboard" /* 16336 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 16337 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 16338 */;
import conjureVoiceDefault from "conjureVoice" /* 16339 */;
import activitiesDefault from "activities" /* 16340 */;
import questsDefault from "quests" /* 16341 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 16342 */;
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
