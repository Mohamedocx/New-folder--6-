chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "fixText",
    title: "تحويل النص المحدد إلى عربي",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "fixText") {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: fixSelectedText
    });
  }
});

// دالة التحويل
function fixSelectedText() {
  const keyboardMap = {
    "q":"ض","w":"ص","e":"ث","r":"ق","t":"ف","y":"غ","u":"ع","i":"ه","o":"خ","p":"ح",
    "a":"ش","s":"س","d":"ي","f":"ب","g":"ل","h":"ا","j":"ت","k":"ن","l":"م",
    "z":"ئ","x":"ء","c":"ؤ","v":"ر","b":"لا","n":"ى","m":"ة",
    "Q":"َض","W":"ص","E":"ُث","R":"ق","T":"ف","Y":"غ","U":"ع","I":"ه","O":"خ","P":"ح",
    "A":"ش","S":"س","D":"ي","F":"ب","G":"ل","H":"ا","J":"ت","K":"ن","L":"م",
    "Z":"ئ","X":"ء","C":"ؤ","V":"ر","B":"لا","N":"ى","M":"ة",
    "1":"١","2":"٢","3":"٣","4":"٤","5":"٥","6":"٦","7":"٧","8":"٨","9":"٩","0":"٠",
    "`":"ذ","~":"ّ","-":"-","=":"=","[":"ج","]":"د",";":"ك","'":"ط",",":"و",".":"ز","/":"ظ"
  };

  function fixKeyboard(text) {
    return text.split("").map(ch => keyboardMap[ch] || ch).join("");
  }

  const selection = window.getSelection().toString();
  if (selection) {
    const fixed = fixKeyboard(selection);
    navigator.clipboard.writeText(fixed); // انسخ تلقائي
    alert("✅ النص بعد التحويل:\n\n" + fixed + "\n\n(تم نسخه تلقائياً)");
  }
}
