// Module ID: 8930
// Function ID: 8931
// Dependencies: [8920, 5259, 8916, 8931]

// Module 8930
import normalizeColor from "normalizeColor" /* 8916 */;
import _mod8920 from "module_8920" /* 8920 */;
import _mod8931 from "module_8931" /* 8931 */;
import "module_5259";
import module_5259_mod from "module_5259" /* 5259 */;

let items1;
let module_5259;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5259.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5259.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5259.bool, spellCheck: module_5259.bool, autoFocus: module_5259.bool, allowFontScaling: module_5259.bool, maxFontSizeMultiplier: module_5259.number, editable: module_5259.bool, keyboardType: module_5259.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5259.oneOf(["default", "light", "dark"]), returnKeyType: module_5259.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5259.string, maxLength: module_5259.number, numberOfLines: module_5259.number, disableFullscreenUI: module_5259.bool, enablesReturnKeyAutomatically: module_5259.bool, multiline: module_5259.bool, textBreakStrategy: module_5259.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5259.func, onFocus: module_5259.func, onChange: module_5259.func, onChangeText: module_5259.func, onContentSizeChange: module_5259.func, onTextInput: module_5259.func, onEndEditing: module_5259.func, onSelectionChange: module_5259.func, onSubmitEditing: module_5259.func, onKeyPress: module_5259.func, onLayout: module_5259.func, onScroll: module_5259.func, placeholder: module_5259.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5259.bool, secureTextEntry: module_5259.bool, selectionColor: normalizeColor, selection: module_5259.shape(obj2), value: module_5259.string, defaultValue: module_5259.string, clearButtonMode: module_5259.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5259.bool, selectTextOnFocus: module_5259.bool, blurOnSubmit: module_5259.bool, style: _mod8931.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5259.string, inlineImagePadding: module_5259.number, rejectResponderTermination: module_5259.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5259.bool, contextMenuHidden: module_5259.bool, inputAccessoryViewID: module_5259.string, textContentType: module_5259.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5259.bool };
const module_8920 = Object.assign(_mod8920);
module_5259 = module_5259_mod;
obj2 = { start: module_5259.number.isRequired, end: module_5259.number };
module_5259 = module_5259_mod;
oneOfType = module_5259.oneOfType;
module_5259 = module_5259_mod;
items1 = [module_5259.oneOf(items), ];
module_5259 = module_5259_mod;
const arrayOf = module_5259.arrayOf;
module_5259 = module_5259_mod;
items1[1] = arrayOf(module_5259.oneOf(items));
module_5259 = module_5259_mod;

export default obj;
