// Module ID: 8867
// Function ID: 8868
// Dependencies: [8857, 5195, 8853, 8868]

// Module 8867
import normalizeColor from "normalizeColor" /* 8853 */;
import _mod8857 from "module_8857" /* 8857 */;
import _mod8868 from "module_8868" /* 8868 */;
import "module_5195";
import module_5195_mod from "module_5195" /* 5195 */;

let items1;
let module_5195;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5195.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5195.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5195.bool, spellCheck: module_5195.bool, autoFocus: module_5195.bool, allowFontScaling: module_5195.bool, maxFontSizeMultiplier: module_5195.number, editable: module_5195.bool, keyboardType: module_5195.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5195.oneOf(["default", "light", "dark"]), returnKeyType: module_5195.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5195.string, maxLength: module_5195.number, numberOfLines: module_5195.number, disableFullscreenUI: module_5195.bool, enablesReturnKeyAutomatically: module_5195.bool, multiline: module_5195.bool, textBreakStrategy: module_5195.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5195.func, onFocus: module_5195.func, onChange: module_5195.func, onChangeText: module_5195.func, onContentSizeChange: module_5195.func, onTextInput: module_5195.func, onEndEditing: module_5195.func, onSelectionChange: module_5195.func, onSubmitEditing: module_5195.func, onKeyPress: module_5195.func, onLayout: module_5195.func, onScroll: module_5195.func, placeholder: module_5195.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5195.bool, secureTextEntry: module_5195.bool, selectionColor: normalizeColor, selection: module_5195.shape(obj2), value: module_5195.string, defaultValue: module_5195.string, clearButtonMode: module_5195.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5195.bool, selectTextOnFocus: module_5195.bool, blurOnSubmit: module_5195.bool, style: _mod8868.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5195.string, inlineImagePadding: module_5195.number, rejectResponderTermination: module_5195.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5195.bool, contextMenuHidden: module_5195.bool, inputAccessoryViewID: module_5195.string, textContentType: module_5195.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5195.bool };
const module_8857 = Object.assign(_mod8857);
module_5195 = module_5195_mod;
obj2 = { start: module_5195.number.isRequired, end: module_5195.number };
module_5195 = module_5195_mod;
oneOfType = module_5195.oneOfType;
module_5195 = module_5195_mod;
items1 = [module_5195.oneOf(items), ];
module_5195 = module_5195_mod;
const arrayOf = module_5195.arrayOf;
module_5195 = module_5195_mod;
items1[1] = arrayOf(module_5195.oneOf(items));
module_5195 = module_5195_mod;

export default obj;
