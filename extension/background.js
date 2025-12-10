// 1. 建立右鍵選單
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "analyze-page",
        title: "🛡️ Social Guardian: 分析此頁面成分",
        contexts: ["all"]
    });
});

// 2. 點擊右鍵 -> 通知前台開始
chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "analyze-page") {
        chrome.tabs.sendMessage(tab.id, { action: "START_ANALYSIS" })
            .catch(() => console.log("請重新整理網頁以載入插件"));
    }
});

// 3. 【核心】幫前台連線到 Localhost
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "PERFORM_FETCH") {
        console.log("正在連線到後端...");

        // 這裡一定要是 127.0.0.1，對應你的 Python 設定
        fetch("http://127.0.0.1:8000/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(request.data)
        })
        .then(response => response.json())
        .then(data => {
            console.log("成功取得資料:", data);
            sendResponse({ success: true, data: data });
        })
        .catch(error => {
            console.error("連線失敗:", error);
            sendResponse({ success: false, error: error.toString() });
        });

        return true; // 保持連線等待回應
    }
});