console.log("🚀 Social Guardian 前台已載入！");

// 監聽來自 background 的指令
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "START_ANALYSIS") {
        analyzePage();
    }
});

function analyzePage() {
    showLoading();
    
    // 1. 抓取網頁文字
    const rawText = document.body.innerText.substring(0, 5000);
    const posts = rawText.split('\n').filter(line => line.length > 5);

    // 2. 請後台幫忙連線
    chrome.runtime.sendMessage({
        action: "PERFORM_FETCH",
        data: {
            username: "Current_User",
            posts: posts
        }
    }, (response) => {
        // 3. 處理結果
        if (chrome.runtime.lastError) {
            alert("錯誤：請重新整理擴充功能！");
            removeCard();
            return;
        }

        if (response && response.success) {
            showResult(response.data);
        } else {
            alert("連線失敗！請確認 Python 後端 (main.py) 有在跑。\n錯誤: " + response?.error);
            removeCard();
        }
    });
}

// --- UI 顯示邏輯 ---

function createCard() {
    removeCard();
    const div = document.createElement('div');
    div.id = 'social-guardian-card';
    document.body.appendChild(div);
    return div;
}

function removeCard() {
    const existing = document.getElementById('social-guardian-card');
    if (existing) existing.remove();
}

function showLoading() {
    const card = createCard();
    card.innerHTML = `
        <div class="sg-header"><span class="sg-title">Social Guardian</span></div>
        <div style="text-align:center; padding:20px;">
            Analyzing... 🤖<br>正在分析中...
        </div>
    `;
}

function showResult(data) {
    const card = document.getElementById('social-guardian-card');
    if (!card) return;

    const score = data.scores.aggression;
    const isDanger = score > 60;
    const color = isDanger ? '#FF3B30' : '#34C759';

    card.innerHTML = `
        <div class="sg-header">
            <span class="sg-title">Vibe Check 完成</span>
            <span class="sg-close" style="cursor:pointer;">✕</span>
        </div>
        <div style="text-align:center; margin:15px 0;">
            <div style="font-size:48px; font-weight:800; color:${color}; text-shadow:0 0 10px ${color}40;">${score}%</div>
            <div style="background:#333; padding:4px 12px; border-radius:20px; font-size:12px; display:inline-block; margin-top:5px;">${data.result.tag}</div>
        </div>
        <div style="font-size:13px; color:#aaa; background:rgba(255,255,255,0.05); padding:10px; border-radius:8px;">
            💡 ${data.result.suggestion}
        </div>
    `;
    
    // 綁定關閉按鈕事件
    card.querySelector('.sg-close').onclick = () => removeCard();
}