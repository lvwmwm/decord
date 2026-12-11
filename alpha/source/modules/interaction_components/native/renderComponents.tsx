// Module ID: 12406
// Function ID: 12407
// Name: renderComponents
// Dependencies: [19, 21, 2123, 12407, 12408, 12411, 12414, 12415, 12417, 12418, 12465, 12466, 12467, 12469, 12472, 2]

// Module 12406 (renderComponents)
import Fragment from "Fragment" /* 21 */;
import Server from "Server" /* 2123 */;
import ActionRowLayoutComponentDefault from "ActionRowLayoutComponent" /* 12407 */;
import StringSelectActionComponentDefault from "StringSelectActionComponent" /* 12408 */;
import TextInputActionComponentDefault from "TextInputActionComponent" /* 12411 */;
import SearchableSelectActionComponentDefault from "SearchableSelectActionComponent" /* 12414 */;
import TextDisplayComponentDefault from "TextDisplayComponent" /* 12415 */;
import LabelLayoutComponentDefault from "LabelLayoutComponent" /* 12417 */;
import FileUploadActionComponentDefault from "FileUploadActionComponent" /* 12418 */;
import RadioGroupActionComponentDefault from "RadioGroupActionComponent" /* 12465 */;
import CheckboxGroupActionComponentDefault from "CheckboxGroupActionComponent" /* 12466 */;
import CheckboxActionComponentDefault from "CheckboxActionComponent" /* 12467 */;
import MenuActionItemComponentDefault from "MenuActionItemComponent" /* 12469 */;
import ColorPickerActionComponentDefault from "ColorPickerActionComponent" /* 12472 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

function renderComponents(components) {
  return components.map((item, index) => renderComponent(item, index.toString()));
}
function renderComponent(component, arg1) {
  const type = component.type;
  if (Server.ComponentType.ACTION_ROW === type) {
    ActionRowLayoutComponentDefault;
    const merged = Object.assign(component);
    return <tmp73 key={arg1} renderComponents={renderComponents} />;
  } else if (Server.ComponentType.STRING_SELECT === type) {
    StringSelectActionComponentDefault;
    const merged1 = Object.assign(component);
    return <tmp67 key={arg1} />;
  } else if (Server.ComponentType.TEXT_INPUT === type) {
    TextInputActionComponentDefault;
    const merged2 = Object.assign(component);
    return <tmp61 key={arg1} />;
  } else {
    if (Server.ComponentType.USER_SELECT !== type) {
      if (Server.ComponentType.ROLE_SELECT !== type) {
        if (Server.ComponentType.MENTIONABLE_SELECT !== type) {
          if (Server.ComponentType.CHANNEL_SELECT !== type) {
            if (Server.ComponentType.TEXT_DISPLAY === type) {
              TextDisplayComponentDefault;
              const merged3 = Object.assign(component);
              return <tmp49 key={arg1} />;
            } else if (Server.ComponentType.LABEL === type) {
              LabelLayoutComponentDefault;
              const merged4 = Object.assign(component);
              return <tmp42 key={arg1} renderComponent={renderComponent} />;
            } else if (Server.ComponentType.FILE_UPLOAD === type) {
              FileUploadActionComponentDefault;
              const merged5 = Object.assign(component);
              return <tmp36 key={arg1} />;
            } else if (Server.ComponentType.RADIO_GROUP === type) {
              RadioGroupActionComponentDefault;
              const merged6 = Object.assign(component);
              return <tmp30 key={arg1} />;
            } else if (Server.ComponentType.CHECKBOX_GROUP === type) {
              CheckboxGroupActionComponentDefault;
              const merged7 = Object.assign(component);
              return <tmp24 key={arg1} />;
            } else if (Server.ComponentType.CHECKBOX === type) {
              CheckboxActionComponentDefault;
              const merged8 = Object.assign(component);
              return <tmp18 key={arg1} />;
            } else if (Server.ComponentType.COLLAPSIBLE === type) {
              return null;
            } else if (Server.ComponentType.MENU_ACTION_ITEM === type) {
              MenuActionItemComponentDefault;
              const merged9 = Object.assign(component);
              return <tmp11 key={arg1} />;
            } else if (Server.ComponentType.COLOR_PICKER === type) {
              ColorPickerActionComponentDefault;
              const merged10 = Object.assign(component);
              return <tmp5 key={arg1} />;
            }
          }
        }
      }
    }
    SearchableSelectActionComponentDefault;
    const merged11 = Object.assign(component);
    return <tmp55 key={arg1} />;
  }
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/interaction_components/native/renderComponents.tsx");

export { renderComponents };
