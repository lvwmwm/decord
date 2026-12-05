// Module ID: 12229
// Function ID: 12230
// Name: renderComponents
// Dependencies: [19, 21, 2122, 12230, 12231, 12234, 12237, 12238, 12240, 12241, 12288, 12289, 12290, 12292, 2]

// Module 12229 (renderComponents)
import Fragment from "Fragment" /* 21 */;
import Server from "Server" /* 2122 */;
import ActionRowLayoutComponentDefault from "ActionRowLayoutComponent" /* 12230 */;
import StringSelectActionComponentDefault from "StringSelectActionComponent" /* 12231 */;
import TextInputActionComponentDefault from "TextInputActionComponent" /* 12234 */;
import SearchableSelectActionComponentDefault from "SearchableSelectActionComponent" /* 12237 */;
import TextDisplayComponentDefault from "TextDisplayComponent" /* 12238 */;
import LabelLayoutComponentDefault from "LabelLayoutComponent" /* 12240 */;
import FileUploadActionComponentDefault from "FileUploadActionComponent" /* 12241 */;
import RadioGroupActionComponentDefault from "RadioGroupActionComponent" /* 12288 */;
import CheckboxGroupActionComponentDefault from "CheckboxGroupActionComponent" /* 12289 */;
import CheckboxActionComponentDefault from "CheckboxActionComponent" /* 12290 */;
import MenuActionItemComponentDefault from "MenuActionItemComponent" /* 12292 */;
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
    return <tmp67 key={arg1} renderComponents={renderComponents} />;
  } else if (Server.ComponentType.STRING_SELECT === type) {
    StringSelectActionComponentDefault;
    const merged1 = Object.assign(component);
    return <tmp61 key={arg1} />;
  } else if (Server.ComponentType.TEXT_INPUT === type) {
    TextInputActionComponentDefault;
    const merged2 = Object.assign(component);
    return <tmp55 key={arg1} />;
  } else {
    if (Server.ComponentType.USER_SELECT !== type) {
      if (Server.ComponentType.ROLE_SELECT !== type) {
        if (Server.ComponentType.MENTIONABLE_SELECT !== type) {
          if (Server.ComponentType.CHANNEL_SELECT !== type) {
            if (Server.ComponentType.TEXT_DISPLAY === type) {
              TextDisplayComponentDefault;
              const merged3 = Object.assign(component);
              return <tmp43 key={arg1} />;
            } else if (Server.ComponentType.LABEL === type) {
              LabelLayoutComponentDefault;
              const merged4 = Object.assign(component);
              return <tmp36 key={arg1} renderComponent={renderComponent} />;
            } else if (Server.ComponentType.FILE_UPLOAD === type) {
              FileUploadActionComponentDefault;
              const merged5 = Object.assign(component);
              return <tmp30 key={arg1} />;
            } else if (Server.ComponentType.RADIO_GROUP === type) {
              RadioGroupActionComponentDefault;
              const merged6 = Object.assign(component);
              return <tmp24 key={arg1} />;
            } else if (Server.ComponentType.CHECKBOX_GROUP === type) {
              CheckboxGroupActionComponentDefault;
              const merged7 = Object.assign(component);
              return <tmp18 key={arg1} />;
            } else if (Server.ComponentType.CHECKBOX === type) {
              CheckboxActionComponentDefault;
              const merged8 = Object.assign(component);
              return <tmp12 key={arg1} />;
            } else if (Server.ComponentType.COLLAPSIBLE === type) {
              return null;
            } else if (Server.ComponentType.MENU_ACTION_ITEM === type) {
              MenuActionItemComponentDefault;
              const merged9 = Object.assign(component);
              return <tmp5 key={arg1} />;
            }
          }
        }
      }
    }
    SearchableSelectActionComponentDefault;
    const merged10 = Object.assign(component);
    return <tmp49 key={arg1} />;
  }
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/interaction_components/native/renderComponents.tsx");

export { renderComponents };
