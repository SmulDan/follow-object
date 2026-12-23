<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>Упражнение «Следи за объектом»</title>
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#7b1fa2">
    <link rel="icon" href="icon.svg" type="image/svg+xml">
    <style>
        :root {
            --bg-page: linear-gradient(135deg, #7b1fa2, #4a148c);
            --bg-container: #f5f5f7;
            --text-main: #333;
            --cell-bg: #ffffff;
            --cell-border: #ddd;
            --cell-inactive-bg: #f2f2f2;
            --cell-inactive-border: #d5d5d5;
            --cell-virtual-bg: #f3e5f5;
            --cell-virtual-border: #ba68c8;
            --cell-visible-bg: #e1bee7;
            --cell-visible-border: #7b1fa2;
            --cell-correct-bg: #c8e6c9;
            --cell-correct-border: #43a047;
            --cell-wrong-bg: #ffcdd2;
            --cell-wrong-border: #e53935;
            --btn-bg: linear-gradient(90deg, #9c27b0, #7b1fa2);
            --btn-text: #ffffff;
            --status-color: #7b1fa2;
            --setting-bg: #f9f9f9;
            --setting-border: #eee;
            --desc-bg: #ffffff;
            --desc-border: #ccc;
            --settings-panel-bg: #ffffff;
            --cell-size: 45px;
        }
        body.theme-dark {
            --bg-page: linear-gradient(135deg, #1a1a2e, #16213e);
            --bg-container: #0f0f1a;
            --text-main: #e0e0e0;
            --cell-bg: #1e1e2f;
            --cell-border: #3a3a5c;
            --cell-inactive-bg: #161622;
            --cell-inactive-border: #2a2a40;
            --cell-virtual-bg: #2a1f3d;
            --cell-virtual-border: #6a4c93;
            --cell-visible-bg: #4a2c6a;
            --cell-visible-border: #b388ff;
            --cell-correct-bg: #1b3a1b;
            --cell-correct-border: #66bb6a;
            --cell-wrong-bg: #3a1b1b;
            --cell-wrong-border: #ef5350;
            --btn-bg: linear-gradient(90deg, #6a1b9a, #4a148c);
            --btn-text: #ffffff;
            --status-color: #b388ff;
            --setting-bg: #1a1a2a;
            --setting-border: #2e2e4a;
            --desc-bg: #1a1a2a;
            --desc-border: #3a3a5c;
            --settings-panel-bg: #12121f;
        }
        body.theme-pastel {
            --bg-page: linear-gradient(135deg, #ffd6e0, #c9e4ff);
            --bg-container: #fffafc;
            --text-main: #4a3a4a;
            --cell-bg: #ffffff;
            --cell-border: #f0d6e0;
            --cell-inactive-bg: #f8f2f5;
            --cell-inactive-border: #e8d8e0;
            --cell-virtual-bg: #e8f4ff;
            --cell-virtual-border: #a8c8e8;
            --cell-visible-bg: #ffd6e8;
            --cell-visible-border: #f48fb1;
            --cell-correct-bg: #d4f5d4;
            --cell-correct-border: #81c784;
            --cell-wrong-bg: #ffe0e0;
            --cell-wrong-border: #e57373;
            --btn-bg: linear-gradient(90deg, #f48fb1, #81d4fa);
            --btn-text: #4a3a4a;
            --status-color: #d81b60;
            --setting-bg: #fff5f8;
            --setting-border: #f8e0e8;
            --desc-bg: #ffffff;
            --desc-border: #f0d6e0;
            --settings-panel-bg: #fffafc;
        }
        body.theme-contrast {
            --bg-page: linear-gradient(135deg, #000000, #1a1a1a);
            --bg-container: #000000;
            --text-main: #ffffff;
            --cell-bg: #111111;
            --cell-border: #444444;
            --cell-inactive-bg: #080808;
            --cell-inactive-border: #222222;
            --cell-virtual-bg: #1a1a00;
            --cell-virtual-border: #ffff00;
            --cell-visible-bg: #333300;
            --cell-visible-border: #ffff00;
            --cell-correct-bg: #003300;
            --cell-correct-border: #00ff00;
            --cell-wrong-bg: #330000;
            --cell-wrong-border: #ff0000;
            --btn-bg: linear-gradient(90deg, #ffff00, #ffaa00);
            --btn-text: #000000;
            --status-color: #ffff00;
            --setting-bg: #111111;
            --setting-border: #333333;
            --desc-bg: #111111;
            --desc-border: #444444;
            --settings-panel-bg: #0a0a0a;
        }
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: var(--bg-page);
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            min-height: 100vh;
            color: var(--text-main);
            transition: background 0.3s;
        }
        .container {
            position: relative;
            background: var(--bg-container);
            border-radius: 20px;
            padding: 30px;
            max-width: 900px;
            width: 100%;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            transition: background 0.3s;
        }
        .exit-btn {
            position: absolute;
            top: 12px;
            right: 14px;
            background: transparent;
            border: 1px solid var(--cell-border);
            color: var(--text-main);
            border-radius: 8px;
            padding: 6px 10px;
            font-size: 13px;
            cursor: pointer;
            opacity: 0.75;
            z-index: 10;
            font-weight: normal;
        }
        .exit-btn:hover { opacity: 1; }
        h1 { text-align: center; font-size: 24px; margin-top: 0; color: var(--text-main); }
        .description {
            background: var(--desc-bg);
            border: 1px solid var(--desc-border);
            border-radius: 10px;
            padding: 15px;
            margin-bottom: 20px;
            font-size: 14px;
            color: var(--text-main);
        }
        .grid-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 20px 0 0 0;
            min-height: 120px;
            padding-bottom: 60px;
            position: relative;
        }
        .grid-scroll {
            flex: 1 1 auto;
            min-width: 0;
            max-height: 70vh;
            overflow: auto;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .grid-container {
            display: grid;
            gap: 8px;
            justify-content: center;
        }
        .side-arrow {
            flex: 0 0 auto;
            width: 64px;
            text-align: center;
            font-size: 52px;
            font-weight: bold;
            color: var(--status-color);
            opacity: 0;
            transform: scale(0.8);
            transition: opacity 0.15s, transform 0.15s;
            user-select: none;
            pointer-events: none;
        }
        .side-arrow.show {
            opacity: 1;
            transform: scale(1.1);
        }
        .grid-placeholder {
            font-size: 15px;
            color: var(--text-main);
            opacity: 0.7;
            text-align: center;
            padding: 30px 20px;
            border: 2px dashed var(--cell-border);
            border-radius: 14px;
            max-width: 420px;
        }
        .cell {
            width: var(--cell-size);
            height: var(--cell-size);
            background: var(--cell-bg);
            border-radius: 10px;
            border: 1px solid var(--cell-border);
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: calc(var(--cell-size) * 0.55);
            transition: background 0.2s, width 0.2s, height 0.2s;
            position: relative;
            user-select: none;
            box-sizing: border-box;
        }
        .cell.inactive {
            background: var(--cell-inactive-bg);
            border: 1px dashed var(--cell-inactive-border);
        }
        .cell.inactive.hide-inactive {
            visibility: hidden;
            background: transparent;
            border-color: transparent;
        }
        .cell.virtual {
            background: var(--cell-virtual-bg);
            border: 1px dashed var(--cell-virtual-border);
            visibility: visible;
        }
        .cell.virtual.hide-virtual {
            visibility: hidden;
            background: transparent;
            border-color: transparent;
        }
        .cell.visible {
            background: var(--cell-visible-bg);
            border: 2px solid var(--cell-visible-border);
            visibility: visible;
        }
        .cell.correct {
            background: var(--cell-correct-bg);
            border: 2px solid var(--cell-correct-border);
            visibility: visible;
        }
        .cell.wrong {
            background: var(--cell-wrong-bg);
            border: 2px solid var(--cell-wrong-border);
            visibility: visible;
        }
        .cell.clickable { cursor: pointer; }
        .cell.clickable:hover { filter: brightness(0.92); transform: scale(1.03); }
        .cell .marker {
            position: absolute;
            font-size: calc(var(--cell-size) * 0.4);
            top: 2px;
            right: 4px;
            pointer-events: none;
        }
        .controls {
            text-align: center;
            margin: 80px 0 20px 0;
            padding-top: 30px;
            border-top: 1px solid var(--cell-border);
            position: relative;
            z-index: 2;
            background: var(--bg-container);
        }
        .btn-row {
            display: flex;
            justify-content: center;
            gap: 15px;
            flex-wrap: wrap;
        }
        button {
            background: var(--btn-bg);
            color: var(--btn-text);
            border: none;
            padding: 12px 30px;
            border-radius: 10px;
            font-size: 16px;
            cursor: pointer;
            font-weight: bold;
            transition: transform 0.1s;
            white-space: normal;
        }
        button:hover { transform: scale(1.05); }
        button:disabled { opacity: 0.5; cursor: not-allowed; }
        button.stop-btn { background: linear-gradient(90deg, #e53935, #c62828); }
        button.small-btn { padding: 8px 16px; font-size: 14px; }
        button.ghost-btn {
            background: transparent;
            color: var(--text-main);
            border: 1px solid var(--cell-border);
        }
        .status { text-align: center; margin: 10px 0; font-weight: bold; color: var(--status-color); min-height: 24px; }
        .result-text { text-align: center; font-size: 13px; color: var(--text-main); opacity: 0.8; margin-top: 5px; min-height: 20px; }

        .status:empty, .result-text:empty {
            display: none;
            margin: 0;
            min-height: 0;
        }

        .modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.55);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 5000;
            padding: 20px;
            box-sizing: border-box;
        }
        .modal-overlay.open { display: flex; }
        .modal {
            background: var(--settings-panel-bg);
            border-radius: 16px;
            max-width: 760px;
            width: 100%;
            max-height: calc(100vh - 40px);
            max-height: calc(100dvh - 40px);
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;
            padding: 24px;
            box-sizing: border-box;
            box-shadow: 0 12px 40px rgba(0,0,0,0.4);
            border: 1px solid var(--setting-border);
            position: relative;
        }
        .modal h2 {
            text-align: center;
            font-size: 20px;
            color: var(--text-main);
            margin-top: 0;
        }
        .modal-close {
            position: absolute;
            top: 10px;
            right: 14px;
            background: transparent;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: var(--text-main);
            padding: 4px 10px;
            border-radius: 8px;
        }
        .modal-close:hover { background: var(--setting-border); }
        .settings-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
        }
        .setting-item {
            background: var(--setting-bg);
            padding: 10px;
            border-radius: 10px;
            border: 1px solid var(--setting-border);
            color: var(--text-main);
        }
        .setting-item label { display: block; font-weight: bold; margin-bottom: 5px; font-size: 14px; }
        .setting-item input, .setting-item select {
            width: 100%;
            padding: 5px;
            border-radius: 5px;
            border: 1px solid var(--cell-border);
            background: var(--cell-bg);
            color: var(--text-main);
            box-sizing: border-box;
        }
        .setting-item input[type="range"] { padding: 0; }
        .modal-footer {
            display: flex;
            justify-content: center;
            gap: 10px;
            flex-wrap: wrap;
            margin-top: 20px;
        }
        .stats-tabs { display: flex; justify-content: center; gap: 10px; margin-bottom: 15px; }
        .stats-tab {
            padding: 8px 18px;
            border-radius: 8px;
            border: 1px solid var(--setting-border);
            background: var(--setting-bg);
            color: var(--text-main);
            cursor: pointer;
            font-weight: bold;
            font-size: 14px;
        }
        .stats-tab.active {
            background: var(--btn-bg);
            color: var(--btn-text);
            border-color: transparent;
        }
        .stats-table-wrap { max-height: 300px; overflow: auto; }
        table.stats-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        table.stats-table th, table.stats-table td {
            padding: 6px 8px;
            border-bottom: 1px solid var(--setting-border);
            text-align: left;
            color: var(--text-main);
        }
        table.stats-table th {
            font-weight: bold;
            position: sticky;
            top: 0;
            background: var(--settings-panel-bg);
        }
        .stats-empty { text-align: center; opacity: 0.7; font-size: 13px; padding: 10px; }
        .stats-clear-btn {
            margin-top: 10px;
            padding: 6px 14px;
            font-size: 13px;
            background: linear-gradient(90deg, #e53935, #c62828);
            color: #fff;
            border: none;
            border-radius: 8px;
            cursor: pointer;
        }
        .name-row {
            display: flex;
            gap: 10px;
            align-items: center;
            justify-content: center;
            margin-bottom: 15px;
            flex-wrap: wrap;
        }
        .name-row input {
            padding: 6px 10px;
            border-radius: 8px;
            border: 1px solid var(--cell-border);
            background: var(--cell-bg);
            color: var(--text-main);
            font-size: 14px;
            box-sizing: border-box;
        }
        .celebration-layer {
            position: fixed;
            top: 0; left: 0;
            width: 100%; height: 100%;
            pointer-events: none;
            z-index: 9999;
            overflow: hidden;
        }
        .confetti-piece {
            position: absolute;
            width: 10px;
            height: 10px;
            opacity: 0.9;
            animation: confetti-fall linear forwards;
        }
        @keyframes confetti-fall {
            0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
            100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
        .firework-burst {
            position: absolute;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            animation: firework-expand 1s ease-out forwards;
        }
        @keyframes firework-expand {
            0% { transform: translate(0,0) scale(1); opacity: 1; }
            100% { transform: translate(var(--dx), var(--dy)) scale(0.3); opacity: 0; }
        }
        .champagne-drop {
            position: absolute;
            width: 8px;
            height: 14px;
            border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
            background: #f6d365;
            animation: champagne-fly 1.2s ease-out forwards;
        }
        @keyframes champagne-fly {
            0% { transform: translate(0,0) rotate(0deg); opacity: 1; }
            100% { transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); opacity: 0; }
        }
        .celebration-emoji {
            position: absolute;
            font-size: 28px;
            animation: emoji-float 2s ease-out forwards;
        }
        @keyframes emoji-float {
            0% { transform: translateY(0) scale(0.6); opacity: 1; }
            100% { transform: translateY(-200px) scale(1.3); opacity: 0; }
        }
        .celebration-banner {
            position: fixed;
            top: 30%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.75);
            color: #fff;
            padding: 20px 40px;
            border-radius: 16px;
            font-size: 28px;
            font-weight: bold;
            z-index: 10000;
            pointer-events: none;
            animation: banner-pop 1.5s ease-out forwards;
            text-align: center;
        }
        @keyframes banner-pop {
            0% { transform: translate(-50%, -50%) scale(0.4); opacity: 0; }
            20% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
            80% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(0.9); opacity: 0; }
        }
        .help-content {
            font-size: 14px;
            line-height: 1.55;
            color: var(--text-main);
            padding-bottom: 10px;
        }
        .help-content h3 {
            margin: 16px 0 6px;
            font-size: 15px;
            color: var(--text-main);
        }
        .help-content p { margin: 6px 0; }
        .help-content ul, .help-content ol { margin: 6px 0 6px 20px; padding: 0; }
        .help-content li { margin: 4px 0; }
        .help-content .note {
            background: var(--setting-bg);
            border-left: 3px solid var(--status-color);
            padding: 8px 12px;
            border-radius: 6px;
            margin-top: 12px;
            margin-bottom: 8px;
            font-size: 13px;
        }

        @media (max-width: 768px) {
            html, body {
                height: 100%;
                overflow: hidden;
            }
            body {
                padding: 0;
                margin: 0;
                display: block;
                background: var(--bg-container);
                min-height: 0;
            }
            .container {
                display: flex;
                flex-direction: column;
                height: 100vh;
                height: 100dvh;
                max-width: none;
                width: 100%;
                margin: 0;
                border-radius: 0;
                padding: 8px 10px 0 10px;
                box-shadow: none;
                overflow: hidden;
                background: var(--bg-container);
            }
            .exit-btn {
                top: 4px;
                right: 6px;
                padding: 4px 7px;
                font-size: 11px;
            }
            h1 {
                flex: 0 0 auto;
                font-size: 15px;
                line-height: 1.2;
                margin: 2px 0 6px;
                padding: 0 58px;
            }
            .description {
                display: none;
            }
            .grid-wrapper {
                flex: 1 1 auto;
                min-height: 0;
                margin: 0;
                padding: 6px 0;
                max-height: none;
                overflow: hidden;
                display: flex;
                align-items: stretch;
            }
            .grid-scroll {
                max-height: none;
                height: 100%;
                overflow: auto;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .grid-container {
                gap: 6px;
            }
            .side-arrow {
                width: 34px;
                font-size: 28px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .controls {
                flex: 0 0 auto;
                position: static;
                margin: 0;
                padding: 8px 0 calc(8px + env(safe-area-inset-bottom, 0px));
                border-top: 1px solid var(--cell-border);
                background: var(--bg-container);
                box-shadow: none;
                z-index: 2;
                width: 100%;
            }
            .btn-row {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                justify-content: center;
                align-items: stretch;
            }
            #startBtn, #stopBtn {
                flex: 1 1 100%;
                width: 100%;
                padding: 10px 12px;
                font-size: 14px;
                border-radius: 10px;
            }
            .btn-row .ghost-btn {
                flex: 1 1 0;
                min-width: 0;
                padding: 9px 4px;
                font-size: 12px;
                border-radius: 8px;
                text-align: center;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .small-btn { padding: 7px 10px; font-size: 12px; }
            .status {
                margin: 6px 0 0;
                font-size: 12px;
                min-height: 16px;
            }
            .result-text {
                font-size: 12px;
                margin-top: 2px;
                min-height: 16px;
            }
            .modal-overlay {
                padding: 10px;
            }
            .modal {
                padding: 16px 14px 18px;
                border-radius: 12px;
                max-height: calc(100vh - 20px);
                max-height: calc(100dvh - 20px);
            }
            .modal h2 {
                font-size: 17px;
                margin-bottom: 8px;
            }
            .help-content {
                font-size: 13px;
                line-height: 1.5;
                padding-bottom: 14px;
            }
        }
    </style>
</head>
<body>
<div class="container">
    <button id="exitBtn" class="exit-btn" title="Выйти из приложения">⏻ Выход</button>
    <h1>Упражнение «Следи за объектом»</h1>
    <div class="description">
        Упражнение направлено на развитие концентрации и распределения внимания. Способствует формированию периферического зрения, навыка скорочтения, ориентировании в пространстве, помогает развить память.
    </div>

    <div class="grid-wrapper" id="gridWrapper">
        <div class="side-arrow" id="arrowLeft" aria-hidden="true"></div>
        <div class="grid-scroll" id="gridScroll">
            <div id="grid" class="grid-container"></div>
        </div>
        <div class="side-arrow" id="arrowRight" aria-hidden="true"></div>
    </div>

    <div class="controls" id="controlsPanel">
        <div class="btn-row">
            <button id="startBtn">НАЧАТЬ УПРАЖНЕНИЕ</button>
            <button id="stopBtn" class="stop-btn" style="display:none;">ОСТАНОВИТЬ</button>
            <button id="settingsToggleBtn" class="ghost-btn">⚙ Настройки</button>
            <button id="helpToggleBtn" class="ghost-btn">? Помощь</button>
            <button id="resultsToggleBtn" class="ghost-btn">📊 Результаты</button>
        </div>
        <div id="status" class="status"></div>
        <div id="resultText" class="result-text"></div>
    </div>
</div>

<div id="settingsOverlay" class="modal-overlay">
    <div class="modal">
        <button class="modal-close" id="modalCloseBtn">✕</button>
        <h2>Настройки упражнения</h2>
        <div class="settings-grid">
            <div class="setting-item">
                <label>Размер поля</label>
                <select id="sizeSelect">
                    <option value="3">3x3</option>
                    <option value="4">4x4</option>
                    <option value="5">5x5</option>
                    <option value="10">10x10</option>
                    <option value="15">15x15</option>
                    <option value="20">20x20</option>
                </select>
            </div>
            <div class="setting-item">
                <label>Форма поля</label>
                <select id="shapeSelect">
                    <option value="square">Квадратное</option>
                    <option value="generated">Сгенерированное</option>
                </select>
            </div>
            <div class="setting-item">
                <label>Доля активных клеток (сгенер.)</label>
                <input type="range" id="densityRange" min="50" max="90" step="5" value="70">
                <span id="densityValue" style="font-size:12px;">70%</span>
                <span style="font-size:11px; opacity:0.7;">(точное число клеток, связная область)</span>
            </div>
            <div class="setting-item">
                <label>Количество ходов</label>
                <select id="movesSelect">
                    <option value="5" selected>5</option>
                    <option value="10">10</option>
                    <option value="15">15</option>
                    <option value="20">20</option>
                    <option value="30">30</option>
                    <option value="40">40</option>
                    <option value="50">50</option>
                </select>
            </div>
            <div class="setting-item">
                <label>Скорость (слов/мин)</label>
                <select id="speedSelect">
                    <option value="15-20">1) 15-20</option>
                    <option value="25-35">2) 25-35</option>
                    <option value="50-60">3) 50-60</option>
                    <option value="110-120">4) 110-120</option>
                    <option value="170-180">5) 170-180</option>
                </select>
            </div>
            <div class="setting-item">
                <label>Ориентирование</label>
                <select id="orientSelect">
                    <option value="directions">Направления (вверх, вниз, влево, вправо)</option>
                    <option value="compass">Стороны света (север, юг, запад, восток)</option>
                </select>
                <span style="font-size:11px; opacity:0.7;">Как называются команды</span>
            </div>
            <div class="setting-item">
                <label>Субтитры</label>
                <input type="checkbox" id="subtitlesCheck">
                <span style="font-size:12px;">(Дублировать голос текстом)</span>
            </div>
            <div class="setting-item">
                <label>Объект</label>
                <select id="objectSelect">
                    <option value="🐱">🐱 Котик</option>
                    <option value="🐶">🐶 Собачка</option>
                    <option value="🐰">🐰 Зайчик</option>
                    <option value="🐥">🐥 Цыплёнок</option>
                    <option value="🦊">🦊 Лисёнок</option>
                    <option value="🐼">🐼 Панда</option>
                </select>
            </div>
            <div class="setting-item">
                <label>Показывать объект во время игры</label>
                <input type="checkbox" id="showObjectCheck">
                <span style="font-size:12px;">(Для начинающих)</span>
            </div>
            <div class="setting-item">
                <label>Показывать неактивные клетки</label>
                <input type="checkbox" id="showInactiveCheck" checked>
                <span style="font-size:12px;">(Бледные клетки для ориентации)</span>
            </div>
            <div class="setting-item">
                <label>Показывать стрелки команд</label>
                <input type="checkbox" id="showArrowsCheck" checked>
                <span style="font-size:12px;">(Дублировать направление стрелками по бокам поля)</span>
            </div>
            <div class="setting-item">
                <label>Колец вокруг поля</label>
                <select id="ringsSelect">
                    <option value="0" selected>0 (без выхода)</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                </select>
                <span style="font-size:12px;">(Виртуальные кольца)</span>
            </div>
            <div class="setting-item">
                <label>Размер клеток</label>
                <input type="range" id="cellSizeRange" min="40" max="100" step="5" value="45">
                <span id="cellSizeValue" style="font-size:12px;">45px</span>
            </div>
            <div class="setting-item">
                <label>Цветовая тема</label>
                <select id="themeSelect">
                    <option value="light">Светлая</option>
                    <option value="dark">Тёмная</option>
                    <option value="pastel">Пастельная</option>
                    <option value="contrast">Контрастная</option>
                </select>
            </div>
        </div>
        <div class="modal-footer">
            <button id="saveSettingsBtn">Сохранить настройки</button>
            <button id="fitSizeBtn" class="small-btn">Подогнать размер клеток</button>
            <button id="resetSettingsBtn" class="small-btn">Сбросить настройки</button>
        </div>
    </div>
</div>

<div id="helpOverlay" class="modal-overlay">
    <div class="modal">
        <button class="modal-close" id="helpCloseBtn">✕</button>
        <h2>Как играть</h2>
        <div class="help-content">
            <p>Упражнение тренирует концентрацию, распределение внимания, периферическое зрение и память.</p>

            <h3>Ход игры</h3>
            <ol>
                <li>Нажмите <b>«Начать упражнение»</b>.</li>
                <li>Объект появится на поле, затем исчезнет после первой команды.</li>
                <li>Слушайте голосовые команды («вверх», «вниз», «влево», «вправо» или стороны света) и мысленно перемещайте объект.</li>
                <li>По бокам поля стрелками дублируется направление текущей команды (можно отключить в настройках).</li>
                <li>После окончания игры кликните по клетке, где, по вашему мнению, остановился объект.</li>
                <li>Если угадали — увидите поздравление и праздничные эффекты. Если нет — зелёным будет показано реальное положение объекта.</li>
            </ol>

            <h3>Настройки</h3>
            <p>Кнопка <b>«⚙ Настройки»</b> открывает параметры: размер и форма поля, доля активных клеток для сгенерированного поля, количество ходов, скорость, ориентирование, объект, показ объекта во время игры, показ неактивных клеток, показ стрелок команд, кольца вокруг поля, размер клеток, цветовая тема.</p>
            <p>После изменения настроек нажмите <b>«Сохранить настройки»</b> — окно закроется, параметры запомнятся в браузере.</p>

            <h3>Если не слышно голоса</h3>
            <p>Озвучка работает через встроенный синтезатор речи браузера. На некоторых устройствах русского голоса может не быть. В этом случае включите <b>«Субтитры»</b> в настройках — команды будут дублироваться текстом в строке статуса.</p>

            <h3>Статистика</h3>
            <p>Кнопка <b>«📊 Результаты»</b> открывает статистику: локальную (до перезагрузки страницы) и общую (сохраняется в браузере). Можно указать имя игрока. Данные не покидают ваше устройство.</p>

            <h3>Выход из приложения</h3>
            <p>Кнопка <b>«⏻ Выход»</b> в правом верхнем углу пытается закрыть приложение. Если браузер этого не делает, закройте его системной кнопкой «Домой» или смахните из списка приложений.</p>

            <div class="note">
                Совет: для начинающих полезно включить «Показывать объект во время игры» и «Показывать неактивные клетки» — так проще освоиться. Постепенно усложняйте: увеличивайте количество ходов, скорость, размер поля, включайте кольца вокруг поля и сгенерированную форму.
            </div>
        </div>
    </div>
</div>

<div id="resultsOverlay" class="modal-overlay">
    <div class="modal">
        <button class="modal-close" id="resultsCloseBtn">✕</button>
        <h2>Статистика результатов</h2>
        <div class="name-row">
            <label for="playerNameInput" style="font-weight:bold;">Имя игрока:</label>
            <input type="text" id="playerNameInput" placeholder="Введите имя" maxlength="30">
            <button id="saveNameBtn" class="small-btn">Сохранить</button>
        </div>
        <div class="stats-tabs">
            <div class="stats-tab active" data-tab="local">Локальная (до перезагрузки)</div>
            <div class="stats-tab" data-tab="global">Общая (сохранённая)</div>
        </div>
        <div id="statsContent" class="stats-table-wrap"></div>
        <div style="text-align:center;">
            <button id="clearStatsBtn" class="stats-clear-btn">Очистить общую статистику</button>
        </div>
    </div>
</div>

<div id="celebrationLayer" class="celebration-layer"></div>

<script>
    const gridContainer = document.getElementById('grid');
    const gridWrapper = document.getElementById('gridWrapper');
    const gridScroll = document.getElementById('gridScroll');
    const arrowLeft = document.getElementById('arrowLeft');
    const arrowRight = document.getElementById('arrowRight');
    const exitBtn = document.getElementById('exitBtn');
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const settingsToggleBtn = document.getElementById('settingsToggleBtn');
    const helpToggleBtn = document.getElementById('helpToggleBtn');
    const resultsToggleBtn = document.getElementById('resultsToggleBtn');
    const settingsOverlay = document.getElementById('settingsOverlay');
    const helpOverlay = document.getElementById('helpOverlay');
    const resultsOverlay = document.getElementById('resultsOverlay');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const helpCloseBtn = document.getElementById('helpCloseBtn');
    const resultsCloseBtn = document.getElementById('resultsCloseBtn');
    const saveSettingsBtn = document.getElementById('saveSettingsBtn');
    const statusDiv = document.getElementById('status');
    const resultText = document.getElementById('resultText');
    const sizeSelect = document.getElementById('sizeSelect');
    const shapeSelect = document.getElementById('shapeSelect');
    const densityRange = document.getElementById('densityRange');
    const densityValue = document.getElementById('densityValue');
    const movesSelect = document.getElementById('movesSelect');
    const speedSelect = document.getElementById('speedSelect');
    const orientSelect = document.getElementById('orientSelect');
    const subtitlesCheck = document.getElementById('subtitlesCheck');
    const objectSelect = document.getElementById('objectSelect');
    const showObjectCheck = document.getElementById('showObjectCheck');
    const showInactiveCheck = document.getElementById('showInactiveCheck');
    const showArrowsCheck = document.getElementById('showArrowsCheck');
    const ringsSelect = document.getElementById('ringsSelect');
    const cellSizeRange = document.getElementById('cellSizeRange');
    const cellSizeValue = document.getElementById('cellSizeValue');
    const themeSelect = document.getElementById('themeSelect');
    const statsContent = document.getElementById('statsContent');
    const playerNameInput = document.getElementById('playerNameInput');
    const saveNameBtn = document.getElementById('saveNameBtn');
    const clearStatsBtn = document.getElementById('clearStatsBtn');
    const resetSettingsBtn = document.getElementById('resetSettingsBtn');
    const fitSizeBtn = document.getElementById('fitSizeBtn');
    const celebrationLayer = document.getElementById('celebrationLayer');

    let gridSize = 3;
    let activeMask = [];
    let totalMoves = 5;
    let currentMoves = 0;
    let objectPos = { row: 0, col: 0 };
    let isPlaying = false;
    let isGuessing = false;
    let gameInterval = null;
    let gameStartTimeout = null;
    let arrowTimeout = null;
    let currentObject = '🐱';
    let showObjectDuringGame = false;
    let showInactive = true;
    let rings = 0;
    let cellSize = 45;
    let density = 70;
    let minRow, maxRow, minCol, maxCol;
    let currentGameSettings = null;

    let localStats = [];
    let playerName = localStorage.getItem('gamePlayerName') || 'Гость';
    let activeTab = 'local';

    const dirNames = { up: 'вверх', down: 'вниз', left: 'влево', right: 'вправо' };
    const compassNames = { up: 'Север', down: 'Юг', left: 'Запад', right: 'Восток' };
    const arrowSymbols = { up: '↑', down: '↓', left: '←', right: '→' };

    const synth = window.speechSynthesis;
    function speak(text) {
        if (synth.speaking) synth.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ru-RU';
        utter.rate = 1.0;
        synth.speak(utter);
        if (subtitlesCheck.checked) statusDiv.textContent = `Команда: ${text}`;
    }

    function showCommandArrow(dir) {
        if (!showArrowsCheck.checked) return;
        const sym = arrowSymbols[dir];
        if (!sym) return;
        arrowLeft.textContent = sym;
        arrowRight.textContent = sym;
        arrowLeft.classList.add('show');
        arrowRight.classList.add('show');
        clearTimeout(arrowTimeout);
        arrowTimeout = setTimeout(() => {
            arrowLeft.classList.remove('show');
            arrowRight.classList.remove('show');
        }, 700);
    }

    function hideArrows() {
        clearTimeout(arrowTimeout);
        arrowLeft.classList.remove('show');
        arrowRight.classList.remove('show');
    }

    function applyCellSize() {
        document.documentElement.style.setProperty('--cell-size', cellSize + 'px');
        cellSizeValue.textContent = cellSize + 'px';
    }

    function applyTheme(theme) {
        document.body.classList.remove('theme-dark', 'theme-pastel', 'theme-contrast');
        if (theme !== 'light') document.body.classList.add('theme-' + theme);
    }

    function fitCellSizeToWrapper() {
        const wrapperWidth = (gridScroll.clientWidth || 800);
        const cols = gridSize + 2 * rings;
        const gap = 8;
        const available = wrapperWidth - 40;
        let newSize = Math.floor((available - gap * (cols - 1)) / cols);
        newSize = Math.max(20, Math.min(100, newSize));
        cellSize = newSize;
        cellSizeRange.value = cellSize;
        applyCellSize();
    }

    function saveSettings() {
        const s = {
            size: sizeSelect.value,
            shape: shapeSelect.value,
            density: densityRange.value,
            moves: movesSelect.value,
            speed: speedSelect.value,
            orient: orientSelect.value,
            subtitles: subtitlesCheck.checked,
            object: objectSelect.value,
            showObject: showObjectCheck.checked,
            showInactive: showInactiveCheck.checked,
            showArrows: showArrowsCheck.checked,
            rings: ringsSelect.value,
            cellSize: cellSizeRange.value,
            theme: themeSelect.value
        };
        try { localStorage.setItem('gameSettings', JSON.stringify(s)); } catch (e) {}
    }

    function loadSettings() {
        let s;
        try { s = JSON.parse(localStorage.getItem('gameSettings') || 'null'); } catch (e) { s = null; }
        if (!s) return false;
        if (s.size && [...sizeSelect.options].some(o => o.value === String(s.size))) sizeSelect.value = s.size;
        if (s.shape) shapeSelect.value = s.shape;
        if (s.density) { densityRange.value = s.density; densityValue.textContent = s.density + '%'; }
        if (s.moves && [...movesSelect.options].some(o => o.value === String(s.moves))) movesSelect.value = s.moves;
        if (s.speed) speedSelect.value = s.speed;
        if (s.orient) orientSelect.value = s.orient;
        if (typeof s.subtitles === 'boolean') subtitlesCheck.checked = s.subtitles;
        if (s.object) objectSelect.value = s.object;
        if (typeof s.showObject === 'boolean') showObjectCheck.checked = s.showObject;
        if (typeof s.showInactive === 'boolean') showInactiveCheck.checked = s.showInactive;
        if (typeof s.showArrows === 'boolean') showArrowsCheck.checked = s.showArrows;
        if (s.rings !== undefined) ringsSelect.value = s.rings;
        if (s.cellSize) { cellSizeRange.value = s.cellSize; cellSize = parseInt(s.cellSize) || 45; applyCellSize(); }
        if (s.theme) { themeSelect.value = s.theme; applyTheme(s.theme); }
        return true;
    }

    function resetSettings() {
        localStorage.removeItem('gameSettings');
        sizeSelect.value = '3';
        shapeSelect.value = 'square';
        densityRange.value = '70';
        densityValue.textContent = '70%';
        movesSelect.value = '5';
        speedSelect.value = '15-20';
        orientSelect.value = 'directions';
        subtitlesCheck.checked = false;
        objectSelect.value = '🐱';
        showObjectCheck.checked = false;
        showInactiveCheck.checked = true;
        showArrowsCheck.checked = true;
        ringsSelect.value = '0';
        cellSizeRange.value = '45';
        cellSize = 45;
        applyCellSize();
        themeSelect.value = 'light';
        applyTheme('light');
        currentObject = '🐱';
        showObjectDuringGame = false;
        showInactive = true;
        rings = 0;
        density = 70;
        resetPreview();
        saveSettings();
        statusDiv.textContent = '';
    }

    function generateMask(size, shapeType) {
        const total = size * size;
        if (shapeType === 'square') {
            return Array.from({ length: size }, () => Array(size).fill(true));
        }
        const target = Math.max(1, Math.min(total, Math.round(total * density / 100)));
        for (let attempt = 0; attempt < 30; attempt++) {
            const mask = Array.from({ length: size }, () => Array(size).fill(false));
            const startR = Math.floor(Math.random() * size);
            const startC = Math.floor(Math.random() * size);
            mask[startR][startC] = true;
            let count = 1;
            const frontier = [];
            const addFrontier = (r, c) => {
                for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
                    const nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < size && nc >= 0 && nc < size && !mask[nr][nc]) frontier.push([nr, nc]);
                }
            };
            addFrontier(startR, startC);
            while (count < target && frontier.length > 0) {
                const idx = Math.floor(Math.random() * frontier.length);
                const [r, c] = frontier[idx];
                frontier.splice(idx, 1);
                if (mask[r][c]) continue;
                mask[r][c] = true;
                count++;
                addFrontier(r, c);
            }
            if (count === target) return mask;
        }
        return Array.from({ length: size }, () => Array(size).fill(true));
    }

    function setBounds() {
        minRow = -rings;
        maxRow = gridSize - 1 + rings;
        minCol = -rings;
        maxCol = gridSize - 1 + rings;
    }

    function isValidCell(r, c) {
        if (r < minRow || r > maxRow || c < minCol || c > maxCol) return false;
        if (r >= 0 && r < gridSize && c >= 0 && c < gridSize) return activeMask[r][c];
        return true;
    }

    function pickStartCell(size, mask, avoid) {
        const actives = [];
        for (let r = 0; r < size; r++)
            for (let c = 0; c < size; c++)
                if (mask[r][c]) actives.push({ row: r, col: c });
        if (!actives.length) return { row: Math.floor(size/2), col: Math.floor(size/2) };

        const centerRow = (size - 1) / 2;
        const centerCol = (size - 1) / 2;
        const isAvoid = (cell) => avoid && cell.row === avoid.row && cell.col === avoid.col;

        const ranked = actives.slice().sort((a, b) => {
            const edgeA = Math.min(a.row, size - 1 - a.row, a.col, size - 1 - a.col);
            const edgeB = Math.min(b.row, size - 1 - b.row, b.col, size - 1 - b.col);
            if (edgeB !== edgeA) return edgeB - edgeA;
            const distA = Math.hypot(a.row - centerRow, a.col - centerCol);
            const distB = Math.hypot(b.row - centerRow, b.col - centerCol);
            return distA - distB;
        });

        const top = ranked[0];
        const topEdge = Math.min(top.row, size - 1 - top.row, top.col, size - 1 - top.col);
        const topDist = Math.hypot(top.row - centerRow, top.col - centerCol);
        let best = actives.filter(cell => {
            const edge = Math.min(cell.row, size - 1 - cell.row, cell.col, size - 1 - cell.col);
            const dist = Math.hypot(cell.row - centerRow, cell.col - centerCol);
            return edge === topEdge && Math.abs(dist - topDist) < 1e-9;
        });

        let pool = best.filter(c => !isAvoid(c));
        if (pool.length === 0) {
            const rest = ranked.filter(c => !isAvoid(c));
            if (rest.length) {
                const t = rest[0];
                const tEdge = Math.min(t.row, size - 1 - t.row, t.col, size - 1 - t.col);
                const tDist = Math.hypot(t.row - centerRow, t.col - centerCol);
                pool = rest.filter(cell => {
                    const edge = Math.min(cell.row, size - 1 - cell.row, cell.col, size - 1 - cell.col);
                    const dist = Math.hypot(cell.row - centerRow, cell.col - centerCol);
                    return edge === tEdge && Math.abs(dist - tDist) < 1e-9;
                });
            } else {
                pool = actives;
            }
        }
        return pool[Math.floor(Math.random() * pool.length)];
    }

    function createGrid(size, shapeType, keepMask = false, avoid = null) {
        gridSize = size;
        if (!keepMask) activeMask = generateMask(size, shapeType);
        setBounds();
        gridContainer.style.gridTemplateColumns = `repeat(${size}, var(--cell-size))`;
        gridContainer.innerHTML = '';
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                if (!activeMask[r][c]) {
                    cell.classList.add('inactive');
                    if (!showInactive) cell.classList.add('hide-inactive');
                }
                cell.dataset.row = r;
                cell.dataset.col = c;
                gridContainer.appendChild(cell);
            }
        }
        objectPos = pickStartCell(size, activeMask, avoid);
        updateObjectVisual(true);
    }

    function showPlaceholder() {
        gridContainer.innerHTML = '';
        gridContainer.style.gridTemplateColumns = '';
        const ph = document.createElement('div');
        ph.classList.add('grid-placeholder');
        ph.textContent = 'Поле будет сгенерировано случайным образом (связная область из заданного числа клеток) при нажатии «Начать упражнение».';
        gridContainer.appendChild(ph);
    }

    function isInsideVisible(pos) {
        return pos.row >= 0 && pos.row < gridSize && pos.col >= 0 && pos.col < gridSize;
    }

    function updateObjectVisual(forceShow = false, extended = false) {
        if (extended) { renderExtendedGrid(); return; }
        document.querySelectorAll('.cell').forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('visible', 'correct', 'wrong', 'clickable');
            const marker = cell.querySelector('.marker');
            if (marker) marker.remove();
        });
        const shouldShow = forceShow || (!isPlaying && !isGuessing) || (isPlaying && showObjectDuringGame);
        if (!shouldShow) return;
        if (isInsideVisible(objectPos)) {
            const idx = objectPos.row * gridSize + objectPos.col;
            const target = gridContainer.children[idx];
            if (target && target.classList.contains('cell')) {
                target.textContent = currentObject;
                target.classList.add('visible');
            }
        }
    }

    function renderExtendedGrid(showObject = true) {
        const extCols = gridSize + 2 * rings;
        gridContainer.style.gridTemplateColumns = `repeat(${extCols}, var(--cell-size))`;
        gridContainer.innerHTML = '';
        for (let r = minRow; r <= maxRow; r++) {
            for (let c = minCol; c <= maxCol; c++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                const insideMain = (r >= 0 && r < gridSize && c >= 0 && c < gridSize);
                if (insideMain) {
                    if (!activeMask[r][c]) {
                        cell.classList.add('inactive');
                        if (!showInactive) cell.classList.add('hide-inactive');
                    }
                } else {
                    cell.classList.add('virtual');
                    if (!showInactive) cell.classList.add('hide-virtual');
                }
                cell.dataset.row = r;
                cell.dataset.col = c;
                if (showObject && r === objectPos.row && c === objectPos.col) {
                    cell.textContent = currentObject;
                    cell.classList.add('visible');
                }
                gridContainer.appendChild(cell);
            }
        }
    }

    function getAvailableDirections() {
        const avail = [];
        const tryDir = (dir, dr, dc) => {
            const nr = objectPos.row + dr, nc = objectPos.col + dc;
            if (isValidCell(nr, nc)) avail.push(dir);
        };
        tryDir('up', -1, 0); tryDir('down', 1, 0);
        tryDir('left', 0, -1); tryDir('right', 0, 1);
        return avail;
    }

    function moveObject(dir) {
        if (dir === 'up') objectPos.row--;
        else if (dir === 'down') objectPos.row++;
        else if (dir === 'left') objectPos.col--;
        else if (dir === 'right') objectPos.col++;
        updateObjectVisual();
    }

    function startGame() {
        if (isPlaying) return;
        resultText.textContent = '';
        isGuessing = false;
        const size = parseInt(sizeSelect.value);
        const shape = shapeSelect.value;
        totalMoves = parseInt(movesSelect.value);
        const speed = speedSelect.value;
        const orient = orientSelect.value;
        currentObject = objectSelect.value;
        showObjectDuringGame = showObjectCheck.checked;
        showInactive = showInactiveCheck.checked;
        rings = parseInt(ringsSelect.value) || 0;
        density = parseInt(densityRange.value) || 70;
        currentGameSettings = { size, shape, moves: totalMoves, speed, orient, object: currentObject, showDuringGame: showObjectDuringGame, rings, density };

        let avoid = null;
        try {
            const last = JSON.parse(localStorage.getItem('lastStartCell') || 'null');
            if (last && typeof last.row === 'number' && typeof last.col === 'number') {
                avoid = { row: last.row, col: last.col };
            }
        } catch (e) {}

        createGrid(size, shape, false, avoid);
        try {
            localStorage.setItem('lastStartCell', JSON.stringify({ size, shape, row: objectPos.row, col: objectPos.col }));
        } catch (e) {}

        currentMoves = 0;
        isPlaying = true;
        updateObjectVisual(true);

        if (gridContainer.querySelectorAll('.cell').length === 0) createGrid(size, shape, false, avoid);

        startBtn.disabled = true;
        startBtn.style.display = 'none';
        stopBtn.style.display = 'inline-block';

        let delay = 2000;
        if (speed === '15-20') delay = 3000;
        else if (speed === '25-35') delay = 2000;
        else if (speed === '50-60') delay = 1000;
        else if (speed === '110-120') delay = 500;
        else if (speed === '170-180') delay = 300;

        statusDiv.textContent = 'Приготовьтесь... Объект появился.';
        speak('Приготовьтесь');

        gameStartTimeout = setTimeout(() => {
            statusDiv.textContent = 'Игра началась!';
            gameInterval = setInterval(() => {
                if (currentMoves >= totalMoves) { stopGame(true); return; }
                const avail = getAvailableDirections();
                if (!avail.length) { stopGame(true); return; }
                const dir = avail[Math.floor(Math.random() * avail.length)];
                const text = orient === 'directions' ? dirNames[dir] : compassNames[dir];
                speak(text);
                showCommandArrow(dir);
                moveObject(dir);
                currentMoves++;
                if (currentMoves === 1 && !showObjectDuringGame) updateObjectVisual();
                if (!subtitlesCheck.checked) statusDiv.textContent = `Ход ${currentMoves} из ${totalMoves}`;
            }, delay);
        }, 1500);
    }

    function stopGame(finished = false, aborted = false) {
        clearInterval(gameInterval);
        clearTimeout(gameStartTimeout);
        gameInterval = null;
        isPlaying = false;
        hideArrows();
        startBtn.disabled = false;
        startBtn.style.display = 'inline-block';
        stopBtn.style.display = 'none';
        startBtn.textContent = 'НАЧАТЬ УПРАЖНЕНИЕ';

        if (aborted) {
            if (shapeSelect.value === 'generated') showPlaceholder();
            else createGrid(parseInt(sizeSelect.value), shapeSelect.value);
            statusDiv.textContent = '';
            resultText.textContent = '';
            return;
        }
        if (finished) {
            statusDiv.textContent = 'Упражнение завершено! Кликните по клетке, где, по вашему мнению, остановился объект.';
            speak('Упражнение завершено');
            isGuessing = true;
            document.querySelectorAll('.cell').forEach(c => { c.textContent = ''; c.classList.remove('visible'); });
            enableGuessing();
        } else {
            statusDiv.textContent = 'Игра остановлена.';
        }
    }

    function enableGuessing() {
        document.querySelectorAll('.cell').forEach(cell => {
            const r = parseInt(cell.dataset.row);
            const c = parseInt(cell.dataset.col);
            if (r >= 0 && r < gridSize && c >= 0 && c < gridSize && activeMask[r][c]) cell.classList.add('clickable');
        });
    }

    gridContainer.addEventListener('click', (e) => {
        if (!isGuessing) return;
        const cell = e.target.closest('.cell');
        if (!cell) return;
        const r = parseInt(cell.dataset.row);
        const c = parseInt(cell.dataset.col);
        if (!(r >= 0 && r < gridSize && c >= 0 && c < gridSize)) return;
        if (!activeMask[r][c]) return;
        handleGuess(r, c);
    });

    function handleGuess(r, c) {
        if (!isGuessing) return;
        isGuessing = false;
        document.querySelectorAll('.cell').forEach(cell => cell.classList.remove('clickable'));
        const correct = (r === objectPos.row && c === objectPos.col);
        recordStat(r, c, correct);
        if (correct) {
            const idx = r * gridSize + c;
            const cell = gridContainer.children[idx];
            if (cell) { cell.textContent = currentObject; cell.classList.add('correct'); }
            statusDiv.textContent = 'Поздравляем! Вы точно указали положение объекта! 🎉';
            resultText.textContent = 'Верно!';
            celebrate();
        } else {
            const idx = r * gridSize + c;
            const wrongCell = gridContainer.children[idx];
            if (wrongCell) {
                wrongCell.classList.add('wrong');
                const marker = document.createElement('span');
                marker.classList.add('marker');
                marker.textContent = '✕';
                wrongCell.appendChild(marker);
            }
            if (isInsideVisible(objectPos) && activeMask[objectPos.row][objectPos.col]) {
                const realIdx = objectPos.row * gridSize + objectPos.col;
                const realCell = gridContainer.children[realIdx];
                if (realCell) { realCell.textContent = currentObject; realCell.classList.add('correct'); }
            } else {
                renderExtendedGrid(true);
            }
            statusDiv.textContent = 'Не угадали. Красным отмечен ваш выбор, зелёным — реальное положение объекта.';
            resultText.textContent = 'Неверно.';
        }
    }

    function recordStat(guessRow, guessCol, correct) {
        const now = new Date();
        const entry = {
            date: now.toLocaleDateString('ru-RU'),
            time: now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            name: playerName,
            size: currentGameSettings ? currentGameSettings.size : gridSize,
            shape: currentGameSettings ? (currentGameSettings.shape === 'square' ? 'Квадрат' : 'Сгенер.') : '—',
            moves: currentGameSettings ? currentGameSettings.moves : '—',
            speed: currentGameSettings ? currentGameSettings.speed : '—',
            orient: currentGameSettings ? (currentGameSettings.orient === 'directions' ? 'Направл.' : 'Стороны') : '—',
            correct,
            object: currentGameSettings ? currentGameSettings.object : '—',
            guess: `(${guessRow},${guessCol})`,
            real: `(${objectPos.row},${objectPos.col})`
        };
        localStats.unshift(entry);
        if (localStats.length > 100) localStats.pop();
        try {
            const globalKey = 'gameGlobalStats';
            let globalStats = JSON.parse(localStorage.getItem(globalKey) || '[]');
            globalStats.unshift(entry);
            if (globalStats.length > 200) globalStats.pop();
            localStorage.setItem(globalKey, JSON.stringify(globalStats));
        } catch (e) {}
        renderStats();
    }

    function renderStats() {
        let data = [];
        if (activeTab === 'local') data = localStats;
        else { try { data = JSON.parse(localStorage.getItem('gameGlobalStats') || '[]'); } catch (e) { data = []; } }
        if (!data.length) { statsContent.innerHTML = '<div class="stats-empty">Пока нет записей.</div>'; return; }
        let html = '<table class="stats-table"><thead><tr>' +
            '<th>Дата</th><th>Время</th><th>Игрок</th><th>Поле</th><th>Ходы</th><th>Скор.</th><th>Ориент.</th><th>Результат</th>' +
            '</tr></thead><tbody>';
        for (const e of data) {
            const res = e.correct ? '✅ Верно' : '❌ Неверно';
            html += `<tr><td>${e.date}</td><td>${e.time}</td><td>${e.name}</td><td>${e.size}x${e.size} ${e.shape}</td><td>${e.moves}</td><td>${e.speed}</td><td>${e.orient}</td><td>${res}</td></tr>`;
        }
        html += '</tbody></table>';
        statsContent.innerHTML = html;
    }

    function celebrate() {
        const variants = ['confetti', 'champagne', 'firework', 'emoji'];
        const variant = variants[Math.floor(Math.random() * variants.length)];
        showBanner();
        if (variant === 'confetti') spawnConfetti();
        else if (variant === 'champagne') spawnChampagne();
        else if (variant === 'firework') spawnFirework();
        else spawnEmoji();
    }

    function showBanner() {
        const banner = document.createElement('div');
        banner.classList.add('celebration-banner');
        banner.textContent = '🎉 Победа! 🎉';
        document.body.appendChild(banner);
        setTimeout(() => banner.remove(), 1600);
    }

    function spawnConfetti() {
        const colors = ['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa','#d81b60'];
        for (let i = 0; i < 80; i++) {
            const el = document.createElement('div');
            el.classList.add('confetti-piece');
            el.style.left = Math.random() * 100 + 'vw';
            el.style.background = colors[Math.floor(Math.random() * colors.length)];
            el.style.animationDuration = (1.5 + Math.random() * 1.5) + 's';
            el.style.animationDelay = (Math.random() * 0.5) + 's';
            el.style.width = (6 + Math.random() * 8) + 'px';
            el.style.height = (6 + Math.random() * 8) + 'px';
            el.style.borderRadius = Math.random() < 0.5 ? '50%' : '2px';
            celebrationLayer.appendChild(el);
            setTimeout(() => el.remove(), 3500);
        }
    }

    function spawnChampagne() {
        for (let i = 0; i < 60; i++) {
            const el = document.createElement('div');
            el.classList.add('champagne-drop');
            el.style.left = '50vw';
            el.style.top = '60vh';
            const angle = (-90 + (Math.random() - 0.5) * 120) * Math.PI / 180;
            const dist = 100 + Math.random() * 200;
            el.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
            el.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
            el.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
            el.style.animationDuration = (0.8 + Math.random() * 0.6) + 's';
            const hue = 40 + Math.random() * 20;
            el.style.background = `hsl(${hue}, 80%, ${60 + Math.random() * 20}%)`;
            celebrationLayer.appendChild(el);
            setTimeout(() => el.remove(), 1500);
        }
    }

    function spawnFirework() {
        for (let b = 0; b < 5; b++) {
            const cx = 20 + Math.random() * 60;
            const cy = 20 + Math.random() * 40;
            const hue = Math.floor(Math.random() * 360);
            setTimeout(() => {
                for (let i = 0; i < 24; i++) {
                    const el = document.createElement('div');
                    el.classList.add('firework-burst');
                    el.style.left = cx + 'vw';
                    el.style.top = cy + 'vh';
                    const angle = (i / 24) * Math.PI * 2;
                    const dist = 60 + Math.random() * 80;
                    el.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
                    el.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
                    el.style.background = `hsl(${hue + Math.random()*40}, 90%, 65%)`;
                    el.style.boxShadow = `0 0 8px hsl(${hue}, 90%, 65%)`;
                    celebrationLayer.appendChild(el);
                    setTimeout(() => el.remove(), 1100);
                }
            }, b * 250);
        }
    }

    function spawnEmoji() {
        const emojis = ['🎉','🎊','✨','🌟','🥳','🎈','🏆','💜','🌈'];
        for (let i = 0; i < 25; i++) {
            const el = document.createElement('div');
            el.classList.add('celebration-emoji');
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            el.style.left = Math.random() * 90 + 'vw';
            el.style.top = (60 + Math.random() * 30) + 'vh';
            el.style.animationDuration = (1.5 + Math.random() * 1.5) + 's';
            el.style.animationDelay = (Math.random() * 0.4) + 's';
            celebrationLayer.appendChild(el);
            setTimeout(() => el.remove(), 3200);
        }
    }

    function resetPreview() {
        if (!isPlaying && !isGuessing) {
            resultText.textContent = '';
            rings = parseInt(ringsSelect.value) || 0;
            showInactive = showInactiveCheck.checked;
            if (shapeSelect.value === 'generated') showPlaceholder();
            else createGrid(parseInt(sizeSelect.value), shapeSelect.value);
        }
    }

    function openSettings() { settingsOverlay.classList.add('open'); }
    function closeSettings() { settingsOverlay.classList.remove('open'); }
    function openHelp() { helpOverlay.classList.add('open'); }
    function closeHelp() { helpOverlay.classList.remove('open'); }
    function openResults() { renderStats(); resultsOverlay.classList.add('open'); }
    function closeResults() { resultsOverlay.classList.remove('open'); }

    exitBtn.addEventListener('click', () => {
        window.close();
        setTimeout(() => {
            if (!document.hidden) {
                statusDiv.textContent = 'Если приложение не закрылось, используйте системную кнопку «Домой» или смахните приложение.';
            }
        }, 400);
    });

    applyCellSize();
    loadSettings();
    density = parseInt(densityRange.value) || 70;
    densityValue.textContent = density + '%';
    showInactive = showInactiveCheck.checked;
    rings = parseInt(ringsSelect.value) || 0;
    cellSize = parseInt(cellSizeRange.value) || 45;
    applyCellSize();
    currentObject = objectSelect.value;
    showObjectDuringGame = showObjectCheck.checked;
    playerNameInput.value = playerName;

    if (shapeSelect.value === 'generated') showPlaceholder();
    else createGrid(parseInt(sizeSelect.value), 'square');

    renderStats();

    startBtn.addEventListener('click', startGame);
    stopBtn.addEventListener('click', () => stopGame(false, true));
    resetSettingsBtn.addEventListener('click', resetSettings);
    fitSizeBtn.addEventListener('click', () => { fitCellSizeToWrapper(); saveSettings(); });

    settingsToggleBtn.addEventListener('click', openSettings);
    modalCloseBtn.addEventListener('click', closeSettings);
    settingsOverlay.addEventListener('click', (e) => {
        if (e.target === settingsOverlay) closeSettings();
    });

    helpToggleBtn.addEventListener('click', openHelp);
    helpCloseBtn.addEventListener('click', closeHelp);
    helpOverlay.addEventListener('click', (e) => {
        if (e.target === helpOverlay) closeHelp();
    });

    resultsToggleBtn.addEventListener('click', openResults);
    resultsCloseBtn.addEventListener('click', closeResults);
    resultsOverlay.addEventListener('click', (e) => {
        if (e.target === resultsOverlay) closeResults();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (settingsOverlay.classList.contains('open')) closeSettings();
            if (helpOverlay.classList.contains('open')) closeHelp();
            if (resultsOverlay.classList.contains('open')) closeResults();
        }
    });

    saveSettingsBtn.addEventListener('click', () => {
        rings = parseInt(ringsSelect.value) || 0;
        showInactive = showInactiveCheck.checked;
        cellSize = parseInt(cellSizeRange.value) || 45;
        currentObject = objectSelect.value;
        showObjectDuringGame = showObjectCheck.checked;
        density = parseInt(densityRange.value) || 70;
        applyCellSize();
        resetPreview();
        saveSettings();
        closeSettings();
        statusDiv.textContent = '';
    });

    sizeSelect.addEventListener('change', () => { resetPreview(); saveSettings(); });
    shapeSelect.addEventListener('change', () => { resetPreview(); saveSettings(); });
    ringsSelect.addEventListener('change', () => { resetPreview(); saveSettings(); });
    densityRange.addEventListener('input', (e) => {
        density = parseInt(e.target.value) || 70;
        densityValue.textContent = density + '%';
        saveSettings();
    });
    movesSelect.addEventListener('change', saveSettings);
    speedSelect.addEventListener('change', saveSettings);
    orientSelect.addEventListener('change', saveSettings);
    subtitlesCheck.addEventListener('change', saveSettings);
    objectSelect.addEventListener('change', (e) => {
        currentObject = e.target.value;
        if (!isPlaying && !isGuessing) updateObjectVisual();
        saveSettings();
    });
    showObjectCheck.addEventListener('change', (e) => {
        showObjectDuringGame = e.target.checked;
        if (!isPlaying && !isGuessing) updateObjectVisual();
        saveSettings();
    });
    showInactiveCheck.addEventListener('change', (e) => {
        showInactive = e.target.checked;
        resetPreview();
        saveSettings();
    });
    showArrowsCheck.addEventListener('change', saveSettings);
    cellSizeRange.addEventListener('input', (e) => {
        cellSize = parseInt(e.target.value);
        applyCellSize();
        saveSettings();
    });
    themeSelect.addEventListener('change', (e) => {
        applyTheme(e.target.value);
        saveSettings();
    });

    saveNameBtn.addEventListener('click', () => {
        const val = playerNameInput.value.trim();
        playerName = val || 'Гость';
        localStorage.setItem('gamePlayerName', playerName);
        statusDiv.textContent = `Имя сохранено: ${playerName}`;
    });

    document.querySelectorAll('.stats-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.stats-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeTab = tab.dataset.tab;
            renderStats();
        });
    });

    clearStatsBtn.addEventListener('click', () => {
        if (confirm('Очистить общую сохранённую статистику?')) {
            localStorage.removeItem('gameGlobalStats');
            if (activeTab === 'global') renderStats();
        }
    });

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        });
    }
</script>
</body>
</html>
