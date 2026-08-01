// 1. 控制左邊 Tab 分頁切換
function switchTab(lang) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.editor-panel').forEach(panel => panel.classList.remove('active'));

    document.getElementById(`tab-${lang}`).classList.add('active');
    document.getElementById(`panel-${lang}`).classList.add('active');
}

// 2. 核心：抓取三個輸入框，並將 CSS、JS 動態打包塞入 HTML 裡面
function updatePreview() {
    const htmlCode = document.getElementById('code-html').value;
    const cssCode = document.getElementById('code-css').value;
    const jsCode = document.getElementById('code-js').value;

    const iframe = document.getElementById('preview-iframe');
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

    // 將 HTML、CSS、JS 自動組裝（智能包裝）
    // 我們將學生的 CSS 放進 head 尾端，將 JS 放進 body 尾端
    let completedCode = htmlCode;

    // 注入自訂 CSS (如果寫了的話)
    if (cssCode.trim() !== "") {
        const cssTag = `<style>${cssCode}</style></head>`;
        completedCode = completedCode.replace('</head>', cssTag);
    }

    // 注入自訂 JS (如果寫了的話)
    if (jsCode.trim() !== "") {
        const jsTag = `<script>
            try {
                window.addEventListener('DOMContentLoaded', () => {
                    ${jsCode}
                });
            } catch(err) {
                console.error("JS 運行出錯: ", err.message);
            }
        <\/script></body>`;
        completedCode = completedCode.replace('</body>', jsTag);
    }

    // 將大成品塞入預覽窗
    iframeDoc.open();
    iframeDoc.write(completedCode);
    iframeDoc.close();
}

// 一開網頁即時做第一次渲染
window.onload = function() {
    updatePreview();
};
