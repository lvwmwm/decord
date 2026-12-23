// Module ID: 13621
// Function ID: 13622
// Name: ApplicationCommandValidationUtils
// Dependencies: [12925, 13622, 2]
// Exports: getFirstInvalidOption, validateOptionContentForSend

// Module 13621 (ApplicationCommandValidationUtils)
import ApplicationCommandOptionValueParser from "ApplicationCommandOptionValueParser" /* 12925 */;
import application_commands_ApplicationCommandValidationUtils from "application_commands/ApplicationCommandValidationUtils" /* 13622 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_commands/native/ApplicationCommandValidationUtils.tsx");

export function validateOptionContentForSend(activeCommand, channel, content) {
  content = content.content;
  let tmp = content;
  if (null != content) {
    tmp = content;
    if (0 !== content.length) {
      const obj2 = {};
      obj2[content.option.name] = content;
      const obj = ApplicationCommandOptionValueParser;
      tmp = obj.parseOptionValuesForSend(channel, activeCommand, obj2)[content.option.name];
    }
  }
  const obj3 = { content: tmp };
  const prop = application_commands_ApplicationCommandValidationUtils.validateOptionContent;
  application_commands_ApplicationCommandValidationUtils;
  const merged = Object.assign(content);
  return prop(obj3);
}
export function getFirstInvalidOption(activeCommand, first2) {
  const options = activeCommand.options;
  if (null == options) {
    return null;
  } else {
    for (const item10010 of options) {
      let tmp4 = first2[item10010.name];
      let tmp3 = item10010;
      if (item10010.required) {
        if (null == tmp4) {
          obj.return();
          return item10010;
        }
      }
      if (null != tmp4) {
        if (!tmp4.success) {
          obj.return();
          return tmp3;
        }
      }
      continue;
    }
    return null;
  }
}
