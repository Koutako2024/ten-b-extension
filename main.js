console.log("起動してるで。");

const pat = /([0-9０-９〇零一二三四五六七八九十百千万億兆京垓秭穣溝澗正載極]|恒河沙|阿僧祇|那由他|不可思議|無量大数)+/g;

function func(element) {
    console.log("うひょひょ");
    if (element.tagName === "SCRIPT" || element.tagName === "STYLE") return;

    try {
        if (element.nodeType === Node.TEXT_NODE) {
            console.log("ぐひひ");
            element.textContent = element.textContent?.replaceAll(pat, "10000000000");
        } else {
            for (const child of element.childNodes) {
                func(child);
            }
        }
    } catch (e) {
        console.error(e);
    }
}

func(document.body);

// 監視対象の子要素追加を監視
const callback = (mutationsList, observer) => {
    func(document.body);
};

const observer = new MutationObserver(callback);
observer.observe(document.body, {
    childList: true, //子要素の追加/削除を監視
    subtree: true, //子孫要素も監視対象にする
});
