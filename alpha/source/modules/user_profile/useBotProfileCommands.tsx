// Module ID: 14978
// Function ID: 14979
// Name: useBotProfileCommands
// Dependencies: [19, 11361, 2125, 2]
// Exports: default

// Module 14978 (useBotProfileCommands)
import ApplicationCommandQueryApiAll from "ApplicationCommandQueryApi" /* 11361 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let type;

const result = size.fileFinishedImporting("modules/user_profile/useBotProfileCommands.tsx");

export default function useBotProfileCommands(channel, arg1, arg2) {
  let items;
  const obj = ApplicationCommandQueryApiAll;
  const accessibleCommandsForApplication = obj.useAccessibleCommandsForApplication(channel, arg1, arg2);
  const commands = accessibleCommandsForApplication.commands;
  const obj2 = {
    application: accessibleCommandsForApplication.application,
    commands: react.useMemo(() => {
      let found;
      const arr = commands;
      if (commands != null) {
        found = arr.filter((nsfw) => {
          let tmp = true !== nsfw.nsfw;
          if (tmp) {
            const options = nsfw.options;
            let found;
            if (options != null) {
              found = options.find((type) => {
                type = type.type;
                const tmp3 = type === closure_1_0(closure_1_2[2]).ApplicationCommandOptionType.SUB_COMMAND || type === closure_1_0(closure_1_2[2]).ApplicationCommandOptionType.SUB_COMMAND_GROUP;
                return tmp3;
              });
            }
            tmp = null == found;
          }
          return tmp;
        });
      }
      return found;
    }, items)
  };
  items = [commands];
  return obj2;
};
