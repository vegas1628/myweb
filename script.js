document.addEventListener('DOMContentLoaded', () => {
    const dashboard = document.getElementById('dashboard');

    // 模擬數據
    const appliances = [
        { name: '冷氣', status: '開啟' },
        { name: '燈', status: '關閉' },
        { name: '電視', status: '開啟' },
        { name: '冰箱', status: '開啟' }
    ];

    const weeklyUsage = 120; // 單位：kWh
    const monthlyUsage = 450; // 單位：kWh
    const peakHour = '20:00 - 21:00';
    const highestAppliance = '冷氣';

    // 儀表板內容生成
    dashboard.innerHTML = `
        <h1>智慧家庭電器儀表板</h1>
        <div id="appliances">
            <h2>家電狀態</h2>
            <ul>
                ${appliances.map(appliance => `<li>${appliance.name}: ${appliance.status}</li>`).join('')}
            </ul>
        </div>
        <div id="usage">
            <h2>用電量</h2>
            <button id="toggleUsage">切換至本月用電量</button>
            <p id="usageData">本週用電量: ${weeklyUsage} kWh</p>
        </div>
        <div id="peak">
            <h2>最高用電時段</h2>
            <p>${peakHour}</p>
        </div>
        <div id="highest">
            <h2>目前耗電量最高的家電</h2>
            <p>${highestAppliance}</p>
        </div>
    `;

    // 切換用電量顯示
    const toggleUsageButton = document.getElementById('toggleUsage');
    const usageData = document.getElementById('usageData');
    let showingWeekly = true;

    toggleUsageButton.addEventListener('click', () => {
        showingWeekly = !showingWeekly;
        usageData.textContent = showingWeekly
            ? `本週用電量: ${weeklyUsage} kWh`
            : `本月用電量: ${monthlyUsage} kWh`;
    });
});