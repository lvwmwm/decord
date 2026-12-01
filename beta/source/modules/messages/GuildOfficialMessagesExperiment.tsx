// Module ID: 7628
// Function ID: 7629
// Name: GuildOfficialMessagesExperiment
// Dependencies: [6045, 2]

// Module 7628 (GuildOfficialMessagesExperiment)
import createExperiment from "module_6045" /* 6045 */;
import size from "module_2" /* 2 */;

let items;
const obj = { kind: "guild", id: "2026-03_guild_official_messages", label: "Guild Official Messages", defaultConfig: { enabled: false }, treatments: items };
items = [{ id: 1, label: "Enable official messages", config: { enabled: true } }];
const experiment = createExperiment.createExperiment(obj);
const result = size.fileFinishedImporting("modules/messages/GuildOfficialMessagesExperiment.tsx");

export default experiment;
