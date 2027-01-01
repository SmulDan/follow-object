// game.js

// Вставьте сюда URL вашей формы из Formspree, например: 'https://formspree.io/f/xxxxxxxx'
const FEEDBACK_ENDPOINT = 'https://formspree.io/f/mjyrjbor';

// Необязательно: ссылка на Google Форму для подробного отзыва (можно оставить пустой)
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSftTCDNrml_Wetnhxk_ASDFDfV5J8Jn3ioR8QLbUxDn24_yRw/viewform';

const SETTINGS_VERSION = 3;
const AUTO_SHAPE_CYCLE = ['square', 'rocket', 'owl', 'tree', 'house', 'diamond', 'boat', 'generated'];
const AUTO_SHAPE_STORAGE_KEY = 'autoShapeIndex';
const FAIL_STREAK_STORAGE_KEY = 'failStreak';

const LANG_OPTIONS = [
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' }
];

const I18N = {
    ru: {
		'title.app': 'Где объект?',
        'desc.app': 'Фокус на внимании. Упражнение направлено на развитие концентрации и распределения внимания. Способствует формированию периферического зрения, навыка скорочтения, ориентировании в пространстве, помогает развить память.',
        'btn.install': '📲 Установить',
        'btn.installTitle': 'Установить приложение',
        'btn.browser': '🌐 В браузере',
        'btn.browserTitle': 'Открыть в браузере',
        'btn.exit': '⏻ Выход',
        'btn.exitTitle': 'Выйти из приложения',
        'btn.start': 'Старт',
        'btn.stop': 'ОСТАНОВИТЬ',
        'btn.settings': '⚙ Настройки',
        'btn.help': '? Помощь',
        'btn.results': '📊 Результаты',
		'btn.scores': '🏆 Баллы',
        'btn.feedback': '✍️ Оставить отзыв',
        'btn.saveSettings': 'Сохранить настройки',
        'btn.fitSize': 'Подогнать размер клеток',
        'btn.resetSettings': 'Сбросить настройки',
        'btn.save': 'Сохранить',
        'btn.send': 'Отправить',
        'btn.cancel': 'Отмена',
        'btn.clearStats': 'Очистить общую статистику',
        'btn.quickstart': '⚡ Быстрый старт',
        'btn.quickstartTitle': 'Открыть быстрый старт',
        'btn.moreSettings': '⚙ Все настройки',
		
		'btn.voicePreview': '▶ Прослушать',
		'settings.voiceHint': 'Короткая проверка голоса, тона и темпа',
		'settings.voiceGenderMale': 'муж.',
		'settings.voiceGenderFemale': 'жен.',
		
		'settings.showStart': 'Выделять стартовую клетку',
		'settings.showStartHint': '(Опорный сигнал в начале партии)',
        'settings.title': 'Настройки упражнения',
        'settings.language': 'Язык',
        'settings.fieldSize': 'Размер поля',
        'settings.fieldShape': 'Форма поля',

		'settings.autoShape': 'Автосмена формы поля',
		
		'settings.autoDifficulty': 'Автосложность (ходы)',
        'settings.autoDifficultyHint': '(Шаг ±5 после партии)',
        'status.nextMoves': 'Ходов: {n}',

        'settings.maxStep': 'Максимально шагов',
        'settings.maxStepHint': '(Для основных направлений)',
        'settings.diagonals': 'Разрешить диагональ',
        'settings.diagonalsHint': '(Шаг по диагонали всегда 1)',
		
        'settings.autoShapeHint': '(Следующая форма после каждой партии)',
        'status.nextShape': 'Следующее поле: {shape}',
		
        'settings.density': 'Доля активных клеток (сгенер.)',
        'settings.densityHint': '(только для сгенерированного поля)',
        'settings.moves': 'Количество ходов',
        'settings.speed': 'Скорость (слов/мин)',
        'settings.orient': 'Ориентирование',
        'settings.orientHint': 'Как называются команды',
        'settings.orientDirections': 'Направления (вверх, вниз, влево, вправо)',
        'settings.orientCompass': 'Стороны света (север, юг, запад, восток)',
        'settings.object': 'Объект',
        'settings.showObject': 'Показывать объект во время игры',
        'settings.showObjectHint': '(Для начинающих)',
        'settings.showInactive': 'Показывать неактивные клетки',
        'settings.showInactiveHint': '(Бледные клетки для ориентации)',
        'settings.showSilhouette': 'Показывать фон-силуэт',
        'settings.showSilhouetteHint': '(Бледная подложка у фигурных полей)',
        'settings.rings': 'Колец вокруг поля',
        'settings.ringsHint': '(Виртуальные кольца)',
        'settings.ringsNone': '0 (без выхода)',
        'settings.cellSize': 'Размер клеток',
        'settings.theme': 'Цветовая тема',
        'settings.themeLight': 'Светлая',
        'settings.themeDark': 'Тёмная',
        'settings.themePastel': 'Пастельная',
        'settings.themeContrast': 'Контрастная',
        'settings.inputMode': 'Показ команд',
        'settings.inputSound': 'Только звук',
        'settings.inputArrows': 'Только стрелки',
        'settings.inputBoth': 'Звук и стрелки',

		'settings.voice': 'Голос озвучки',
		'settings.voiceAuto': 'Авто (по умолчанию)',
		'settings.pitch': 'Тон голоса',
		'settings.rate': 'Темп речи',

        'shape.square': 'Квадрат',
        'shape.generated': 'Сгенер.',
        'shape.rocket': 'Ракета',
        'shape.owl': 'Сова',
        'shape.tree': 'Ёлка',
        'shape.house': 'Домик',
        'shape.diamond': 'Ромб',
        'shape.boat': 'Кораблик',
        'shape.squareOpt': 'Квадратное',
        'shape.generatedOpt': 'Сгенерированное',
        'shape.rocketOpt': 'Ракета (силуэт)',
        'shape.owlOpt': 'Сова (силуэт)',
        'shape.treeOpt': 'Ёлка (силуэт)',
        'shape.houseOpt': 'Домик (силуэт)',
        'shape.diamondOpt': 'Ромб (силуэт)',
        'shape.boatOpt': 'Кораблик (силуэт)',

        'object.cat': '🐱 Котик',
        'object.dog': '🐶 Собачка',
        'object.rabbit': '🐰 Зайчик',
        'object.chick': '🐥 Цыплёнок',
        'object.fox': '🦊 Лисёнок',
        'object.panda': '🐼 Панда',

        'help.title': 'Как играть',
        'help.html': `<p>Упражнение тренирует концентрацию, распределение внимания, периферическое зрение и память.</p>
<h3>Ход игры</h3>
<ol>
<li>Нажмите <b>«Старт»</b> (на компьютере — клавиша <b>Пробел</b>).</li>
<li>Объект появится на поле, затем исчезнет после первой команды.</li>
<li>Слушайте голосовые команды («вверх», «вниз», «влево», «вправо» или стороны света) и мысленно перемещайте объект.</li>
<li>После окончания игры кликните по клетке, где, по вашему мнению, остановился объект.</li>
<li>Если угадали — увидите поздравление и праздничные эффекты. Если нет — зелёным будет показано реальное положение объекта.</li>
</ol>
<p>Повторить партию с теми же настройками на компьютере — клавиша <b>R</b>.</p>
<h3>Настройки</h3>
<p>Кнопка <b>«⚙ Настройки»</b> открывает параметры: размер и форма поля (квадратное, сгенерированное или силуэт), доля активных клеток для сгенерированного поля, количество ходов, скорость, ориентирование, объект, показ объекта во время игры, показ неактивных клеток, показ фона-силуэта, кольца вокруг поля, размер клеток, цветовая тема, показ команд (только звук / только стрелки / звук и стрелки).</p>
<p>Для полей-силуэтов доступны размеры 5×5, 7×7 и 10×10; список размеров подстраивается автоматически при выборе силуэта.</p>
<p>Изменения настроек сохраняются автоматически при каждом выборе. Кнопка <b>«Сохранить настройки»</b> (или <b>Enter</b> на компьютере) дополнительно применяет все изменения и закрывает окно.</p>
<p>На компьютере некоторые параметры меняются горячими клавишами: <b>↑ / ↓</b> — скорость, <b>+ / −</b> — размер клеток. <b>Esc</b> закрывает любое открытое окно, <b>H</b> открывает и закрывает «Помощь».</p>
<p style="font-size:12px; opacity:0.8;">На смартфоне горячие клавиши не используются — там удобнее касания.</p>
<h3>Звуковые команды и стрелки</h3>
<p>Озвучка работает через встроенный синтезатор речи браузера. Если команды не слышны, проверьте громкость мультимедиа на устройстве и наличие русского голоса в браузере. Для тихого режима или при пониженном слухе выберите в настройках «Показ команд → Только стрелки» — тогда направление будет показано крупной стрелкой над полем, без звука.</p>
<h3>Статистика</h3>
<p>Кнопка <b>«📊 Результаты»</b> открывает статистику: локальную (до перезагрузки страницы) и общую (сохраняется в браузере). Можно указать имя игрока. Данные не покидают ваше устройство.</p>
<h3>Установка и работа в мессенджерах</h3>
<p>Игра сразу работает внутри Telegram, WhatsApp и других мессенджеров — устанавливать ничего не обязательно. Если хотите иконку на главном экране: на Android нажмите <b>«🌐 В браузере»</b> (или откройте ссылку в Chrome), затем <b>«📲 Установить»</b>. На iPhone откройте ссылку в Safari → «Поделиться» → «На экран „Домой“».</p>
<h3>Обратная связь</h3>
<p>Если хотите предложить улучшение, сообщить об ошибке или поделиться впечатлением — нажмите кнопку ниже. Отзыв отправится прямо из игры, ничего скачивать и переходить не нужно.</p>
<div style="text-align:center; margin: 10px 0;">
<button type="button" id="feedbackLinkHelp" class="btn-link small-btn feedback-trigger hidden">✍️ Оставить отзыв</button>
</div>
<div class="note">Совет: для начинающих полезно включить «Показывать объект во время игры» и «Показывать неактивные клетки» — так проще освоиться. Постепенно усложняйте: увеличивайте количество ходов, скорость, размер поля, включайте кольца вокруг поля и сгенерированную форму.</div>`,

        'results.title': 'Статистика результатов',
        'results.playerName': 'Имя игрока:',
        'results.playerNamePlaceholder': 'Введите имя',
        'results.tabLocal': 'Локальная (до перезагрузки)',
        'results.tabGlobal': 'Общая (сохранённая)',
        'results.empty': 'Пока нет записей.',
        'results.colDate': 'Дата',
        'results.colTime': 'Время',
        'results.colPlayer': 'Игрок',
        'results.colField': 'Поле',
        'results.colMoves': 'Ходы',
        'results.colSpeed': 'Скор.',
        'results.colOrient': 'Ориент.',
        'results.colResult': 'Результат',
		'results.colScore': 'Баллы',
		'results.correct': '✅ Верно',
        'results.wrong': '❌ Неверно',
        'results.orientDir': 'Направл.',
        'results.orientCompass': 'Стороны',
        'results.defaultPlayerName': 'Гость',
		
		'scores.title': 'Баллы',
        'scores.total': 'Всего баллов',
        'scores.avg': 'Средний',
        'scores.avgWin': 'Средний за победу',
        'scores.games': 'Партий',
        'scores.formula': 'Формула: ходы × (1 + скорость × 0.35) × (1 + размер/40) × ориент × видимость × шаг × диагонали',
		
        'scores.rule.first': 'За промах баллы не начисляются',
        'scores.rule.second': 'Второй промах подряд — −50% и −5 ходов',
		'scores.rule.second': 'Промах — 0 баллов, сложность снижается (−5 ходов)',
        'feedback.title': 'Отзыв об игре',
        'feedback.rating': 'Насколько удобно играть?',
        'feedback.liked': 'Что понравилось / что можно улучшить?',
        'feedback.likedPlaceholder': 'Пара слов по желанию',
        'feedback.errors': 'Заметили ошибку или странность?',
        'feedback.errorsPlaceholder': 'Если есть, что описать',
        'feedback.name': 'Имя или контакт (необязательно)',
        'feedback.namePlaceholder': 'Как к вам обращаться',
        'feedback.googleLink': 'Открыть подробную форму в браузере',
        'feedback.subject': 'Отзыв об игре «Где объект?»',
        'feedback.sending': 'Отправка…',
        'feedback.success': 'Спасибо! Отзыв отправлен.',
        'feedback.error': 'Не удалось отправить. Попробуйте ещё раз.',
        'feedback.noData': 'Выберите оценку или напишите пару слов.',

        'status.ready': 'Приготовьтесь... Объект появился.',
        'status.playing': 'Игра началась!',
        'status.moveOf': 'Ход {n} из {m}',
        'status.finished': 'Завершено! Где объект? Кликните по клетке.',
        'status.stopped': 'Игра остановлена.',
        'status.correct': 'Поздравляем! Точное попадание! 🎉',
        'status.wrong': 'Не угадали. Красный — ваш выбор, зелёный — верно.',
        'status.placeholder': 'Поле сгенерируется при нажатии «Старт».',
        'status.speed': 'Скорость: {value} слов/мин',
        'status.cellSize': 'Размер клеток: {size}px',
        'status.nameSaved': 'Имя сохранено: {name}',
        'status.clearConfirm': 'Очистить общую сохранённую статистику?',
        'status.exitStandalone': 'Если приложение не закрылось, используйте системную кнопку «Домой».',
        'status.exitBrowser': 'Вкладку можно закрыть крестиком в браузере.',

        'qs.title': 'Быстрый старт',
		
        'qs.hint': 'Выберите основные параметры (ходы, поле, шаг, диагонали) и нажмите «Старт». Тонкие настройки — в кнопке «⚙ Настройки».',

        'celebration.banner': '🎉 Победа! 🎉',
        'speak.ready': 'Приготовьтесь',
        'speak.finished': 'Завершено',

        'dir.up': 'вверх',
        'dir.down': 'вниз',
        'dir.left': 'влево',
        'dir.right': 'вправо',
        'compass.up': 'Север',
        'compass.down': 'Юг',
        'compass.left': 'Запад',
        'compass.right': 'Восток',

        'dir.up-left': 'вверх-влево',
        'dir.up-right': 'вверх-вправо',
        'dir.down-left': 'вниз-влево',
        'dir.down-right': 'вниз-вправо',
        'compass.up-left': 'северо-запад',
        'compass.up-right': 'северо-восток',
        'compass.down-left': 'юго-запад',
        'compass.down-right': 'юго-восток'
    },
    en: {
        'title.app': 'Where is the object?',
        'desc.app': 'Focus on attention. This exercise develops concentration, attention distribution, peripheral vision, speed reading, spatial orientation, and memory.',

        'btn.install': '📲 Install',
        'btn.installTitle': 'Install app',
        'btn.browser': '🌐 In browser',
        'btn.browserTitle': 'Open in browser',
        'btn.exit': '⏻ Exit',
        'btn.exitTitle': 'Exit app',
        'btn.start': 'Start',
        'btn.stop': 'STOP',
        'btn.settings': '⚙ Settings',
        'btn.help': '? Help',
        'btn.results': '📊 Results',
		'btn.scores': '🏆 Scores',
        'btn.feedback': '✍️ Leave feedback',
        'btn.saveSettings': 'Save settings',
        'btn.fitSize': 'Fit cell size',
        'btn.resetSettings': 'Reset settings',
        'btn.save': 'Save',
        'btn.send': 'Send',
        'btn.cancel': 'Cancel',
        'btn.clearStats': 'Clear global statistics',
        'btn.quickstart': '⚡ Quick start',
        'btn.quickstartTitle': 'Open quick start',
        'btn.moreSettings': '⚙ All settings',
		'settings.showStart': 'Highlight start cell',
		'settings.showStartHint': '(Anchor signal at the start)',
        'settings.title': 'Exercise settings',
        'settings.language': 'Language',
        'settings.fieldSize': 'Field size',
        'settings.fieldShape': 'Field shape',
		
		'settings.autoShape': 'Auto shape change',
		
		'settings.autoDifficulty': 'Auto difficulty (moves)',
        'settings.autoDifficultyHint': '(±5 after each game)',
        'status.nextMoves': 'Moves: {n}',

        'settings.maxStep': 'Max steps',
        'settings.maxStepHint': '(Cardinal directions)',
        'settings.diagonals': 'Allow diagonal',
        'settings.diagonalsHint': '(Diagonal step is always 1)',
		
        'settings.autoShapeHint': '(Next shape after each game)',
        'status.nextShape': 'Next field: {shape}',
		
        'settings.density': 'Active cell share (generated)',
        'settings.densityHint': '(generated field only)',
        'settings.moves': 'Number of moves',
        'settings.speed': 'Speed (words/min)',
        'settings.orient': 'Orientation',
        'settings.orientHint': 'How commands are named',
        'settings.orientDirections': 'Directions (up, down, left, right)',
        'settings.orientCompass': 'Cardinal directions (north, south, west, east)',
        'settings.object': 'Object',
        'settings.showObject': 'Show object during the game',
        'settings.showObjectHint': '(For beginners)',
        'settings.showInactive': 'Show inactive cells',
        'settings.showInactiveHint': '(Faint cells for orientation)',
        'settings.showSilhouette': 'Show silhouette background',
        'settings.showSilhouetteHint': '(Faint backdrop for shape fields)',
        'settings.rings': 'Rings around the field',
        'settings.ringsHint': '(Virtual rings)',
        'settings.ringsNone': '0 (no exit)',
        'settings.cellSize': 'Cell size',
        'settings.theme': 'Color theme',
        'settings.themeLight': 'Light',
        'settings.themeDark': 'Dark',
        'settings.themePastel': 'Pastel',
        'settings.themeContrast': 'Contrast',
        'settings.inputMode': 'Command display',
        'settings.inputSound': 'Sound only',
        'settings.inputArrows': 'Arrows only',
        'settings.inputBoth': 'Sound and arrows',
		
		'settings.voice': 'Voice',
		'settings.voiceAuto': 'Auto (default)',
		'settings.pitch': 'Pitch',
		'settings.rate': 'Speech rate',
		
		'btn.voicePreview': '▶ Preview',
		'settings.voiceHint': 'Quick check of voice, pitch and rate',
		'settings.voiceGenderMale': 'male',
		'settings.voiceGenderFemale': 'female',
		
        'shape.square': 'Square',
        'shape.generated': 'Gen.',
        'shape.rocket': 'Rocket',
        'shape.owl': 'Owl',
        'shape.tree': 'Tree',
        'shape.house': 'House',
        'shape.diamond': 'Diamond',
        'shape.boat': 'Boat',
        'shape.squareOpt': 'Square',
        'shape.generatedOpt': 'Generated',
        'shape.rocketOpt': 'Rocket (silhouette)',
        'shape.owlOpt': 'Owl (silhouette)',
        'shape.treeOpt': 'Tree (silhouette)',
        'shape.houseOpt': 'House (silhouette)',
        'shape.diamondOpt': 'Diamond (silhouette)',
        'shape.boatOpt': 'Boat (silhouette)',

        'object.cat': '🐱 Cat',
        'object.dog': '🐶 Dog',
        'object.rabbit': '🐰 Rabbit',
        'object.chick': '🐥 Chick',
        'object.fox': '🦊 Fox',
        'object.panda': '🐼 Panda',

        'help.title': 'How to play',
        'help.html': `<p>This exercise trains concentration, attention distribution, peripheral vision, and memory.</p>
<h3>How to play</h3>
<ol>
<li>Press <b>Start</b> (on a computer — the <b>Space</b> key).</li>
<li>The object appears on the field, then disappears after the first command.</li>
<li>Listen to the voice commands ("up", "down", "left", "right" or cardinal directions) and mentally move the object.</li>
<li>When the game ends, click the cell where you think the object stopped.</li>
<li>If you guessed correctly — you'll see congratulations and festive effects. Otherwise, the actual position is shown in green.</li>
</ol>
<p>To repeat a game with the same settings on a computer — press <b>R</b>.</p>
<h3>Settings</h3>
<p>The <b>Settings</b> button opens the options: field size and shape (square, generated, or silhouette), active cell share for the generated field, number of moves, speed, orientation, object, show object during the game, show inactive cells, show silhouette background, rings around the field, cell size, color theme, command display (sound only / arrows only / sound and arrows).</p>
<p>For silhouette fields, sizes 5×5, 7×7 and 10×10 are available; the size list updates automatically when a silhouette is selected.</p>
<p>Settings are saved automatically on each change. The <b>Save settings</b> button (or <b>Enter</b> on a computer) additionally applies all changes and closes the window.</p>
<p>On a computer, some parameters can be changed with hotkeys: <b>↑ / ↓</b> — speed, <b>+ / −</b> — cell size. <b>Esc</b> closes any open window, <b>H</b> opens and closes Help.</p>
<p style="font-size:12px; opacity:0.8;">Hotkeys are not used on a smartphone — tapping is more convenient there.</p>
<h3>Voice commands and arrows</h3>
<p>Speech is provided by the browser's built-in speech synthesizer. If commands are not audible, check the media volume on the device and the availability of an English voice in the browser. For silent mode or with reduced hearing, choose "Command display → Arrows only" in settings — the direction will be shown by a large arrow above the field, without sound.</p>
<h3>Statistics</h3>
<p>The <b>Results</b> button opens statistics: local (until the page is reloaded) and global (saved in the browser). You can enter the player's name. The data never leaves your device.</p>
<h3>Installation and use in messengers</h3>
<p>The game works directly inside Telegram, WhatsApp and other messengers — nothing needs to be installed. If you want an icon on your home screen: on Android press <b>In browser</b> (or open the link in Chrome), then <b>Install</b>. On iPhone, open the link in Safari → Share → Add to Home Screen.</p>
<h3>Feedback</h3>
<p>If you have a suggestion, want to report a bug, or share your impression — press the button below. The feedback is sent directly from the game; nothing needs to be downloaded or opened.</p>
<div style="text-align:center; margin: 10px 0;">
<button type="button" id="feedbackLinkHelp" class="btn-link small-btn feedback-trigger hidden">✍️ Leave feedback</button>
</div>
<div class="note">Tip: for beginners, it helps to enable "Show object during the game" and "Show inactive cells" — it's easier to get used to. Gradually increase the difficulty: more moves, faster speed, larger field, rings around the field, and the generated shape.</div>`,

        'results.title': 'Results statistics',
        'results.playerName': 'Player name:',
        'results.playerNamePlaceholder': 'Enter name',
        'results.tabLocal': 'Local (until reload)',
        'results.tabGlobal': 'Global (saved)',
        'results.empty': 'No entries yet.',
        'results.colDate': 'Date',
        'results.colTime': 'Time',
        'results.colPlayer': 'Player',
        'results.colField': 'Field',
        'results.colMoves': 'Moves',
        'results.colSpeed': 'Speed',
        'results.colOrient': 'Orient.',
        'results.colResult': 'Result',
		'results.colScore': 'Score',
        'results.correct': '✅ Correct',
        'results.wrong': '❌ Wrong',
        'results.orientDir': 'Direct.',
        'results.orientCompass': 'Card.',
        'results.defaultPlayerName': 'Guest',

		'scores.title': 'Scores',
        'scores.total': 'Total score',
        'scores.avg': 'Average',
        'scores.avgWin': 'Average per win',
        'scores.games': 'Games',
		
        'scores.formula': 'Formula: moves × (1 + speed × 0.35) × (1 + size/40) × orient × visibility × step × diagonals',
		
        'scores.rule.first': 'No points for a miss',
        'scores.rule.second': 'Miss — 0 points, difficulty drops (−5 moves)',
        'feedback.title': 'Feedback',
        'feedback.rating': 'How convenient is it to play?',
        'feedback.liked': 'What did you like / what could be improved?',
        'feedback.likedPlaceholder': 'A few words if you like',
        'feedback.errors': 'Noticed a bug or something odd?',
        'feedback.errorsPlaceholder': 'If there is something to describe',
        'feedback.name': 'Name or contact (optional)',
        'feedback.namePlaceholder': 'How should we address you',
        'feedback.googleLink': 'Open detailed form in browser',
        'feedback.subject': 'Feedback on the game "Follow the Object"',
        'feedback.sending': 'Sending…',
        'feedback.success': 'Thank you! Feedback sent.',
        'feedback.error': 'Failed to send. Please try again.',
        'feedback.noData': 'Pick a rating or write a few words.',

        'status.ready': 'Get ready... The object has appeared.',
        'status.playing': 'Game started!',
        'status.moveOf': 'Move {n} of {m}',
        'status.finished': 'Finished! Where is it? Click a cell.',
        'status.stopped': 'Game stopped.',
        'status.correct': 'Congratulations! Exact hit! 🎉',
        'status.wrong': 'Not quite. Red is your pick, green is correct.',
        'status.placeholder': 'The field will be generated when you press "Start".',
        'status.speed': 'Speed: {value} words/min',
        'status.cellSize': 'Cell size: {size}px',
        'status.nameSaved': 'Name saved: {name}',
        'status.clearConfirm': 'Clear the saved global statistics?',
        'status.exitStandalone': 'If the app did not close, use the system Home button.',
        'status.exitBrowser': 'You can close the tab with the browser cross.',
        'qs.title': 'Quick start',
        'qs.hint': 'Pick the main parameters (moves, field, step, diagonals) and press Start. Fine-tuning is under "⚙ Settings".',
        'celebration.banner': '🎉 Victory! 🎉',
        'speak.ready': 'Get ready',
        'speak.finished': 'Finished',

        'dir.up': 'up',
        'dir.down': 'down',
        'dir.left': 'left',
        'dir.right': 'right',
        'compass.up': 'North',
        'compass.down': 'South',
        'compass.left': 'West',
        'compass.right': 'East',

        'dir.up-left': 'up-left',
        'dir.up-right': 'up-right',
        'dir.down-left': 'down-left',
        'dir.down-right': 'down-right',
        'compass.up-left': 'north-west',
        'compass.up-right': 'north-east',
        'compass.down-left': 'south-west',
        'compass.down-right': 'south-east'
    }
};

let currentLang = 'ru';

function t(key, vars) {
    let s = (I18N[currentLang] && I18N[currentLang][key]);
    if (s === undefined) s = I18N.ru[key];
    if (s === undefined) s = key;
    if (vars) {
        for (const k in vars) s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
    }
    return s;
}

const FIELD_PALETTES = {
    square:    { hue: 285, sat: 50, light: 89, dark: 26, accent: 285 },
    generated: { hue: 205, sat: 55, light: 88, dark: 25, accent: 205 },
    rocket:    { hue: 245, sat: 55, light: 88, dark: 25, accent: 245 },
    owl:       { hue: 325, sat: 50, light: 89, dark: 26, accent: 325 },
    tree:      { hue: 135, sat: 45, light: 88, dark: 22, accent: 135 },
    house:     { hue: 35,  sat: 68, light: 89, dark: 24, accent: 35  },
    diamond:   { hue: 175, sat: 52, light: 88, dark: 23, accent: 175 },
    boat:      { hue: 195, sat: 55, light: 88, dark: 24, accent: 195 }
};

const SILHOUETTES = {
    rocket: {
        name: 'Ракета',
        masks: {
            5: [
                '..#..',
                '.###.',
                '.###.',
                '..#..',
                '.###.'
            ],
            7: [
                '...#...',
                '..###..',
                '.#####.',
                '..###..',
                '..###..',
                '...#...',
                '..###..'
            ],
            10: [
                '....##....',
                '...####...',
                '...####...',
                '..######..',
                '..######..',
                '...####...',
                '...####...',
                '....##....',
                '...####...',
                '..##..##..'
            ]
        }
    },
    owl: {
        name: 'Сова',
        masks: {
            5: [
                '##.##',
                '#####',
                '.###.',
                '#####',
                '#.#.#'
            ],
            7: [
                '##...##',
                '#######',
                '#######',
                '.#####.',
                '#######',
                '.#####.',
                '.#.#.#.'
            ],
            10: [
                '.##....##.',
                '.########.',
                '.########.',
                '..######..',
                '.########.',
                '##########',
                '.########.',
                '.########.',
                '..######..',
                '..#.##.#..'
            ]
        }
    },
    tree: {
        name: 'Ёлка',
        masks: {
            5: [
                '..#..',
                '.###.',
                '#####',
                '..#..',
                '..#..'
            ],
            7: [
                '...#...',
                '..###..',
                '.#####.',
                '#######',
                '...#...',
                '...#...',
                '..###..'
            ],
            10: [
                '....##....',
                '...####...',
                '..######..',
                '.########.',
                '....##....',
                '...####...',
                '..######..',
                '.########.',
                '....##....',
                '...####...'
            ]
        }
    },
    house: {
        name: 'Домик',
        masks: {
            5: [
                '..#..',
                '.###.',
                '#####',
                '#####',
                '##.##'
            ],
            7: [
                '...#...',
                '..###..',
                '.#####.',
                '#######',
                '#######',
                '##.#.##',
                '##.#.##'
            ],
            10: [
                '....##....',
                '...####...',
                '..######..',
                '.########.',
                '##########',
                '##########',
                '###.##.###',
                '###.##.###',
                '###.##.###',
                '###.##.###'
            ]
        }
    },
    diamond: {
        name: 'Ромб',
        masks: {
            5: [
                '..#..',
                '.###.',
                '#####',
                '.###.',
                '..#..'
            ],
            7: [
                '...#...',
                '..###..',
                '.#####.',
                '#######',
                '.#####.',
                '..###..',
                '...#...'
            ],
            10: [
                '....##....',
                '...####...',
                '..######..',
                '.########.',
                '##########',
                '##########',
                '.########.',
                '..######..',
                '...####...',
                '....##....'
            ]
        }
    },
    boat: {
        name: 'Кораблик',
        masks: {
            5: [
                '..#..',
                '.###.',
                '.###.',
                '#####',
                '.###.'
            ],
            7: [
                '...#...',
                '..###..',
                '.#####.',
                '...#...',
                '#######',
                '.#####.',
                '..###..'
            ],
            10: [
                '....##....',
                '...####...',
                '..######..',
                '...####...',
                '....##....',
                '##########',
                '.########.',
                '.########.',
                '..######..',
                '...####...'
            ]
        }
    }
};

const gridContainer = document.getElementById('grid');
const gridWrapper = document.getElementById('gridWrapper');
const gridScroll = document.getElementById('gridScroll');
const exitBtn = document.getElementById('exitBtn');
const installBtn = document.getElementById('installBtn');
const openBrowserBtn = document.getElementById('openBrowserBtn');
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
const autoShapeCheck = document.getElementById('autoShapeCheck');
const autoDifficultyCheck = document.getElementById('autoDifficultyCheck');
const densityRange = document.getElementById('densityRange');
const densityValue = document.getElementById('densityValue');
const movesSelect = document.getElementById('movesSelect');
const speedSelect = document.getElementById('speedSelect');
const orientSelect = document.getElementById('orientSelect');
const objectSelect = document.getElementById('objectSelect');
const showObjectCheck = document.getElementById('showObjectCheck');
const showInactiveCheck = document.getElementById('showInactiveCheck');
const showSilhouetteCheck = document.getElementById('showSilhouetteCheck');
const cellSizeRange = document.getElementById('cellSizeRange');
const cellSizeValue = document.getElementById('cellSizeValue');
const themeSelect = document.getElementById('themeSelect');
const langSelect = document.getElementById('langSelect');
const statsContent = document.getElementById('statsContent');
const playerNameInput = document.getElementById('playerNameInput');
const saveNameBtn = document.getElementById('saveNameBtn');
const clearStatsBtn = document.getElementById('clearStatsBtn');
const resetSettingsBtn = document.getElementById('resetSettingsBtn');
const fitSizeBtn = document.getElementById('fitSizeBtn');
const celebrationLayer = document.getElementById('celebrationLayer');
const feedbackOverlay = document.getElementById('feedbackOverlay');
const feedbackCloseBtn = document.getElementById('feedbackCloseBtn');
const feedbackSendBtn = document.getElementById('feedbackSendBtn');
const feedbackCancelBtn = document.getElementById('feedbackCancelBtn');
const feedbackText1 = document.getElementById('feedbackText1');
const feedbackText2 = document.getElementById('feedbackText2');
const feedbackName = document.getElementById('feedbackName');
const feedbackStatus = document.getElementById('feedbackStatus');
const feedbackAlt = document.getElementById('feedbackAlt');
const feedbackGoogleLink = document.getElementById('feedbackGoogleLink');
const directionPanel = document.getElementById('directionPanel');
const inputModeSelect = document.getElementById('inputModeSelect');

const voiceSelect = document.getElementById('voiceSelect');

const previewVoiceBtn = document.getElementById('previewVoiceBtn');

const pitchRange = document.getElementById('pitchRange');
const pitchValue = document.getElementById('pitchValue');
const rateRange = document.getElementById('rateRange');
const rateValue = document.getElementById('rateValue');

const showStartCheck = document.getElementById('showStartCheck');
const quickstartOpenBtn = document.getElementById('quickstartOpenBtn');
const helpTopBtn = document.getElementById('helpTopBtn');
const quickstartOverlay = document.getElementById('quickstartOverlay');
const qsCloseBtn = document.getElementById('qsCloseBtn');
const qsMoves = document.getElementById('qsMoves');
const qsShape = document.getElementById('qsShape');
const qsSize = document.getElementById('qsSize');
const qsCellSize = document.getElementById('qsCellSize');
const qsInputMode = document.getElementById('qsInputMode');
const qsStartBtn = document.getElementById('qsStartBtn');
const qsSettingsBtn = document.getElementById('qsSettingsBtn');
const qsHelpBtn = document.getElementById('qsHelpBtn');
const qsDontShow = document.getElementById('qsDontShow');

const scoresToggleBtn = document.getElementById('scoresToggleBtn');
const scoresOverlay = document.getElementById('scoresOverlay');
const scoresCloseBtn = document.getElementById('scoresCloseBtn');
const scoresSummary = document.getElementById('scoresSummary');
const scoresContent = document.getElementById('scoresContent');

const maxStepSelect = document.getElementById('maxStepSelect');
const diagonalsCheck = document.getElementById('diagonalsCheck');
const qsMaxStep = document.getElementById('qsMaxStep');
const qsDiagonals = document.getElementById('qsDiagonals');

let gridSize = 3;
let activeMask = [];
let totalMoves = 5;
let currentMoves = 0;
let objectPos = { row: 0, col: 0 };
let startPos = { row: 0, col: 0 };
let showStartCell = true;
let isPlaying = false;
let isGuessing = false;
let gameInterval = null;
let gameStartTimeout = null;
let currentObject = '🐱';
let showObjectDuringGame = false;
let showInactive = false;
let rings = 0;
let cellSize = 45;
let density = 70;
let minRow, maxRow, minCol, maxCol;
let currentGameSettings = null;
let deferredPrompt = null;
let feedbackRating = 0;
let inputMode = 'sound';

let autoShapeEnabled = true;
let autoDifficultyEnabled = true;

let selectedVoiceName = '';
let speechPitch = 1;
let speechRate = 1;

let directionHideTimer = null;

let maxStep = 3;
let diagonalsEnabled = true;

let localStats = [];
let playerName = localStorage.getItem('gamePlayerName') || '';
let activeTab = 'local';

const dirNamesRu = {
    up: 'вверх', down: 'вниз', left: 'влево', right: 'вправо',
    'up-left': 'вверх-влево', 'up-right': 'вверх-вправо',
    'down-left': 'вниз-влево', 'down-right': 'вниз-вправо'
};
const dirNamesEn = {
    up: 'up', down: 'down', left: 'left', right: 'right',
    'up-left': 'up-left', 'up-right': 'up-right',
    'down-left': 'down-left', 'down-right': 'down-right'
};
const compassNamesRu = {
    up: 'Север', down: 'Юг', left: 'Запад', right: 'Восток',
    'up-left': 'северо-запад', 'up-right': 'северо-восток',
    'down-left': 'юго-запад', 'down-right': 'юго-восток'
};
const compassNamesEn = {
    up: 'North', down: 'South', left: 'West', right: 'East',
    'up-left': 'north-west', 'up-right': 'north-east',
    'down-left': 'south-west', 'down-right': 'south-east'
};

function dirNamesFor(lang) { return lang === 'en' ? dirNamesEn : dirNamesRu; }
function compassNamesFor(lang) { return lang === 'en' ? compassNamesEn : compassNamesRu; }

const STEP_SUFFIX_RU = { 1: '', 2: ' на две', 3: ' на три' };
const STEP_SUFFIX_EN = { 1: '', 2: ' two', 3: ' three' };

function getStepText(dir, step, orient) {
    const isDiag = dir.includes('-');
    const map = (orient === 'directions') ? dirNamesFor(currentLang) : compassNamesFor(currentLang);
    const base = map[dir];
    if (!base) return '';
    if (isDiag) return base;
    const suffix = currentLang === 'en' ? STEP_SUFFIX_EN[step] : STEP_SUFFIX_RU[step];
    return base + (suffix || '');
}

const SPEED_IDX = { '15-20': 1, '25-35': 2, '50-60': 3, '110-120': 4, '170-180': 5 };

function calcScore(settings, correct) {
    if (!settings) return 0;
    const moves = parseInt(settings.moves, 10) || 0;
    const speedIdx = SPEED_IDX[settings.speed] || 1;
    const size = parseInt(settings.size, 10) || 3;
    
	const orientMult = settings.orient === 'compass' ? 1.15 : 1.0;
    const visibilityMult = settings.showDuringGame ? 0.7 : 1.0;
    const stepMult = settings.maxStep === 3 ? 1.3 : (settings.maxStep === 2 ? 1.15 : 1.0);
    const diagMult = settings.diagonals ? 1.2 : 1.0;
    const base = moves * (1 + speedIdx * 0.35) * (1 + size / 40)
        * orientMult * visibilityMult * stepMult * diagMult;
   
	if (correct) return Math.round(base);
    return 0;
}


const ua = navigator.userAgent || '';
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
const isMessenger = /Telegram|TelegramBot|WhatsApp|VKWebApp|VK\/|Instagram|FBAN|FBAV|Line\/|MicroMessenger/i.test(ua);
const isAndroidWebView = /Android/i.test(ua) && (/wv/i.test(ua) || isMessenger);

const synth = window.speechSynthesis;

function speak(text) {
    if (synth.speaking) synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = currentLang === 'en' ? 'en-US' : 'ru-RU';
    utter.rate = speechRate;
    utter.pitch = speechPitch;
    if (selectedVoiceName) {
        const v = synth.getVoices().find(v => v.name === selectedVoiceName);
        if (v) utter.voice = v;
    }
    synth.speak(utter);
}

function populateVoices() {
    if (!voiceSelect) return;
    const voices = synth.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith(currentLang));
    voiceSelect.innerHTML = '';
    const auto = document.createElement('option');
    auto.value = '';
    auto.textContent = t('settings.voiceAuto');
    voiceSelect.appendChild(auto);
    voices.forEach(v => {
        const opt = document.createElement('option');
        opt.value = v.name;
		
		const g = detectVoiceGender(v.name);
		opt.textContent = v.name + ' (' + v.lang + ')' + (g ? ' — ' + g : '');
		
		voiceSelect.appendChild(opt);
    });
    if (selectedVoiceName && voices.some(v => v.name === selectedVoiceName)) {
        voiceSelect.value = selectedVoiceName;
    } else {
        voiceSelect.value = '';
    }
}


function detectVoiceGender(name) {
    const n = (name || '').toLowerCase();
    if (!n) return '';
    const male = ['male', 'man', 'муж', 'павел', 'дмитрий', 'иван', 'александр', 'сергей', 'андрей', 'максим', 'yuri', 'pavel', 'dmitry'];
    const female = ['female', 'woman', 'жен', 'ирина', 'мария', 'елена', 'ольга', 'татьяна', 'анна', 'светлана', 'svetlana', 'irina', 'maria'];
    if (male.some(w => n.includes(w))) return t('settings.voiceGenderMale');
    if (female.some(w => n.includes(w))) return t('settings.voiceGenderFemale');
    return '';
}



if (synth && synth.addEventListener) {
    synth.addEventListener('voiceschanged', populateVoices);
}



const DIR_ARROWS = {
    up: '↑', down: '↓', left: '←', right: '→',
    'up-left': '↖', 'up-right': '↗', 'down-left': '↙', 'down-right': '↘'
};

function clearDirectionArrow() {
    if (directionHideTimer) {
        clearTimeout(directionHideTimer);
        directionHideTimer = null;
    }
    if (!directionPanel) return;
    directionPanel.innerHTML = '';
    directionPanel.classList.add('hidden');
}

function showDirectionArrow(dir, delay, step = 1) {
    if (!directionPanel) return;
    const arrow = DIR_ARROWS[dir];
    if (!arrow) return;
    if (directionHideTimer) {
        clearTimeout(directionHideTimer);
        directionHideTimer = null;
    }
    const isDiag = dir.includes('-');
    const count = isDiag ? 1 : Math.max(1, Math.min(3, step));
    const fast = delay <= 500;
    directionPanel.classList.remove('hidden');
    directionPanel.innerHTML = '';
    const makeMain = () => {
        const s = document.createElement('span');
        s.className = 'direction-arrow';
        s.textContent = arrow;
        return s;
    };
    if (fast) {
        for (let i = 0; i < count; i++) directionPanel.appendChild(makeMain());
    } else {
        const left = document.createElement('span');
        left.className = 'direction-arrow side';
        left.textContent = arrow;
        directionPanel.appendChild(left);
        for (let i = 0; i < count; i++) directionPanel.appendChild(makeMain());
        const right = document.createElement('span');
        right.className = 'direction-arrow side';
        right.textContent = arrow;
        directionPanel.appendChild(right);
    }
    const hideAfter = Math.max(120, Math.floor(delay * 0.8));
    directionHideTimer = setTimeout(() => {
        directionPanel.querySelectorAll('.direction-arrow').forEach(el => el.classList.add('fade'));
        directionHideTimer = setTimeout(() => {
            clearDirectionArrow();
        }, 140);
    }, hideAfter);
}

function applyTranslations() {
    document.title = t('title.app');
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });

    setupFeedbackUI();
}

function isSilhouetteShape(shape) {
    return !!SILHOUETTES[shape];
}

function adjustMovesIfNeeded() {
    if (!autoDifficultyEnabled) return null;
    const cur = parseInt(movesSelect.value, 10) || 10;
    let newVal = cur;
    let nextStreak = 0;
    try {
        nextStreak = parseInt(localStorage.getItem(FAIL_STREAK_STORAGE_KEY), 10) || 0;
    } catch (e) {}

    if (adjustMovesIfNeeded._lastCorrect === null || adjustMovesIfNeeded._lastCorrect === undefined) {
        return null;
    }

    if (adjustMovesIfNeeded._lastCorrect) {
        newVal = Math.min(30, cur + 5);
        nextStreak = 0;
    } else {
        nextStreak += 1;
        if (nextStreak >= 2) {
            newVal = Math.max(5, cur - 5);
            nextStreak = 0;
        }
    }
    try { localStorage.setItem(FAIL_STREAK_STORAGE_KEY, String(nextStreak)); } catch (e) {}
    movesSelect.value = String(newVal);
    saveSettings();
    return newVal;
}

function advanceShapeIfNeeded() {
    if (!autoShapeEnabled) return null;
    let idx = 0;
    try {
        const saved = parseInt(localStorage.getItem(AUTO_SHAPE_STORAGE_KEY), 10);
        if (!isNaN(saved) && saved >= 0 && saved < AUTO_SHAPE_CYCLE.length) idx = saved;
    } catch (e) {}
    idx = (idx + 1) % AUTO_SHAPE_CYCLE.length;
    const nextShape = AUTO_SHAPE_CYCLE[idx];
    try { localStorage.setItem(AUTO_SHAPE_STORAGE_KEY, String(idx)); } catch (e) {}
    shapeSelect.value = nextShape;
    updateSizeOptions(true);
    if (isSilhouetteShape(nextShape)) {
        if (![...sizeSelect.options].some(o => o.value === sizeSelect.value)) {
            sizeSelect.value = '7';
        }
    } else if (sizeSelect.value === '7' && !isSilhouetteShape(nextShape)) {
        sizeSelect.value = '10';
    }
    return nextShape;
}



function getShapeLabel(shape) {
    if (shape === 'square') return t('shape.square');
    if (shape === 'generated') return t('shape.generated');
    if (SILHOUETTES[shape]) return t('shape.' + shape);
    return '—';
}

function getCell(r, c) {
    return gridContainer.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
}

function isDarkThemeActive() {
    return document.body.classList.contains('theme-dark') || document.body.classList.contains('theme-contrast');
}

function getPalette(shape) {
    return FIELD_PALETTES[shape] || FIELD_PALETTES.square;
}

function getCellCustomColors(shape, r, c) {
    const p = getPalette(shape);
    const dark = isDarkThemeActive();
    const dh = ((r * 7 + c * 11) % 15) - 7;
    const hue = (p.hue + dh + 360) % 360;
    const sat = p.sat;
    let light;
    if (dark) {
        light = Math.max(14, Math.min(42, p.dark + ((r + c) % 5 - 2) * 1.8));
    } else {
        light = Math.max(72, Math.min(94, p.light + ((r + c) % 5 - 2) * 1.6));
    }
    const borderLight = dark ? Math.min(55, light + 10) : Math.max(55, light - 16);
    return {
        bg: `hsl(${hue}, ${sat}%, ${light}%)`,
        border: `hsl(${hue}, ${sat}%, ${borderLight}%)`,
        accent: `hsl(${p.hue}, ${p.sat}%, ${dark ? 68 : 48}%)`
    };
}

function updateSizeOptions(preserveValue = true) {
    const shape = shapeSelect.value;
    const sil = isSilhouetteShape(shape);
    const allowed = sil ? [5, 7, 10] : (isMobile() ? [3, 4, 5, 10] : [3, 4, 5, 10, 15, 20]);
    const prev = parseInt(sizeSelect.value, 10);
    sizeSelect.innerHTML = '';
    allowed.forEach(n => {
        const opt = document.createElement('option');
        opt.value = String(n);
        opt.textContent = `${n}x${n}`;
        sizeSelect.appendChild(opt);
    });
    if (preserveValue && allowed.includes(prev)) {
        sizeSelect.value = String(prev);
    } else if (sil) {
        sizeSelect.value = '7';
    } else {
        sizeSelect.value = '3';
    }
    densityRange.disabled = (shape !== 'generated');
}

function applyCellSize() {
    document.documentElement.style.setProperty('--cell-size', cellSize + 'px');
    cellSizeValue.textContent = cellSize + 'px';
    refreshSilhouetteBg();
}

function applyTheme(theme) {
    document.body.classList.remove('theme-dark', 'theme-pastel', 'theme-contrast');
    if (theme !== 'light') document.body.classList.add('theme-' + theme);
    refreshSilhouetteBg();
}

function isMobile() {
    return window.matchMedia('(max-width: 768px)').matches;
}



function fitCellSizeToWrapper() {
    const cols = gridSize + 2 * rings;
    const rows = gridSize + 2 * rings;
    const gap = isMobile() ? 6 : 8;
    const availW = (gridScroll.clientWidth || gridWrapper.clientWidth || 800) - (isMobile() ? 8 : 20);
    const availH = (gridScroll.clientHeight || window.innerHeight * 0.55) - (isMobile() ? 8 : 20);
    const byW = Math.floor((availW - gap * (cols - 1)) / cols);
    const byH = Math.floor((availH - gap * (rows - 1)) / rows);
    let newSize = Math.min(byW, byH);
    newSize = Math.max(20, Math.min(30, newSize));
    cellSize = newSize;
    cellSizeRange.value = cellSize;
    applyCellSize();
}

function ensureGridFitsMobile() {
    if (!isMobile()) return;
    const cols = gridSize + 2 * rings;
    const gap = 6;
    const availableW = (gridScroll.clientWidth || window.innerWidth) - 8;
    const availableH = (gridScroll.clientHeight || window.innerHeight * 0.55) - 8;
    const neededW = cols * cellSize + gap * (cols - 1);
    const neededH = cols * cellSize + gap * (cols - 1);
    if (neededW > availableW || neededH > availableH) {
        fitCellSizeToWrapper();
    }
}

function saveSettings() {
    const s = {
		voice: selectedVoiceName,
		pitch: speechPitch,
		rate: speechRate,
        settingsVersion: SETTINGS_VERSION,
        size: sizeSelect.value,
        shape: shapeSelect.value,
		autoShape: autoShapeEnabled,
		autoDifficulty: autoDifficultyEnabled,
        density: densityRange.value,
        moves: movesSelect.value,
        speed: speedSelect.value,
        orient: orientSelect.value,
        object: objectSelect.value,
        showObject: showObjectCheck.checked,
        showInactive: showInactiveCheck.checked,
        showSilhouette: showSilhouetteCheck.checked,
        cellSize: cellSizeRange.value,
        theme: themeSelect.value,
        lang: currentLang,
        inputMode: inputModeSelect.value,
		showStart: showStartCheck.checked,
		maxStep: maxStep,
		diagonals: diagonalsEnabled
    };
    try { localStorage.setItem('gameSettings', JSON.stringify(s)); } catch (e) {}
}

function loadSettings() {
    let s;
    try { s = JSON.parse(localStorage.getItem('gameSettings') || 'null'); } catch (e) { s = null; }
	if (!s) return false;
	
	if (typeof s.autoShape === 'boolean') {
        autoShapeEnabled = s.autoShape;
        if (autoShapeCheck) autoShapeCheck.checked = autoShapeEnabled;
    }
	
	if (typeof s.autoDifficulty === 'boolean') {
        autoDifficultyEnabled = s.autoDifficulty;
        if (autoDifficultyCheck) autoDifficultyCheck.checked = autoDifficultyEnabled;
    }

	if (typeof s.maxStep === 'number' && [1,2,3].includes(s.maxStep)) {
        maxStep = s.maxStep;
        if (maxStepSelect) maxStepSelect.value = String(maxStep);
    }
	if (typeof s.diagonals === 'boolean') {
        diagonalsEnabled = s.diagonals;
        if (diagonalsCheck) diagonalsCheck.checked = diagonalsEnabled;
    }
	
	if (typeof s.voice === 'string') selectedVoiceName = s.voice;
	if (typeof s.pitch === 'number') speechPitch = s.pitch;
	if (typeof s.rate === 'number') speechRate = s.rate;
	
	
    if (s.lang && LANG_OPTIONS.some(o => o.code === s.lang)) {
        currentLang = s.lang;
        langSelect.value = currentLang;
    }
    if (s.shape) shapeSelect.value = s.shape;
    updateSizeOptions(false);
    if (s.size && [...sizeSelect.options].some(o => o.value === String(s.size))) {
        sizeSelect.value = String(s.size);
    } else if (isSilhouetteShape(shapeSelect.value)) {
        sizeSelect.value = '7';
    }
    if (s.density) { densityRange.value = s.density; densityValue.textContent = s.density + '%'; }
	
    if (s.moves && [...movesSelect.options].some(o => o.value === String(s.moves))) movesSelect.value = s.moves;
	
    if (s.speed) speedSelect.value = s.speed;
    if (s.orient) orientSelect.value = s.orient;
    if (s.object) objectSelect.value = s.object;
    if (typeof s.showObject === 'boolean') showObjectCheck.checked = s.showObject;
    if (s.settingsVersion === SETTINGS_VERSION) {
        if (typeof s.showInactive === 'boolean') showInactiveCheck.checked = s.showInactive;
        if (typeof s.showSilhouette === 'boolean') showSilhouetteCheck.checked = s.showSilhouette;
    } else {
        showInactiveCheck.checked = false;
        showSilhouetteCheck.checked = false;
    }
		
    if (s.cellSize) {
        cellSize = parseInt(s.cellSize, 10) || 20;
        if (cellSize > 30) cellSize = 30;
        if (cellSize < 20) cellSize = 20;		
		
        cellSizeRange.value = cellSize;
        applyCellSize();
    }
    if (s.theme) { themeSelect.value = s.theme; applyTheme(s.theme); }
    if (s.inputMode && ['sound','arrows','both'].includes(s.inputMode)) {
        inputModeSelect.value = s.inputMode;
        inputMode = s.inputMode;
    } else if (s.mute === true) {
        inputModeSelect.value = 'arrows';
        inputMode = 'arrows';
    } else {
        inputModeSelect.value = 'sound';
        inputMode = 'sound';
    }
    densityRange.disabled = (shapeSelect.value !== 'generated');
	if (typeof s.showStart === 'boolean') showStartCheck.checked = s.showStart;
    return true;
}

function resetSettings() {
	selectedVoiceName = '';
	speechPitch = 1;
	speechRate = 1;
    localStorage.removeItem('gameSettings');
    shapeSelect.value = 'owl';
	
	autoShapeEnabled = true;
    if (autoShapeCheck) autoShapeCheck.checked = true;
    autoDifficultyEnabled = true;
    if (autoDifficultyCheck) autoDifficultyCheck.checked = true;
    try { localStorage.removeItem(AUTO_SHAPE_STORAGE_KEY); } catch (e) {}
    try { localStorage.removeItem(FAIL_STREAK_STORAGE_KEY); } catch (e) {}
	
    updateSizeOptions(false);
    sizeSelect.value = '10';
    densityRange.value = '70';
    densityValue.textContent = '70%';
    movesSelect.value = '10';
    speedSelect.value = '15-20';
    orientSelect.value = 'directions';
    objectSelect.value = '🐱';
    showObjectCheck.checked = false;
    showInactiveCheck.checked = false;
    showSilhouetteCheck.checked = false;
    cellSizeRange.value = '20';
    cellSize = 20;
    applyCellSize();
    themeSelect.value = 'light';
    applyTheme('light');
    currentLang = 'ru';
    if (langSelect) langSelect.value = 'ru';
    applyTranslations();
    currentObject = '🐱';
    showObjectDuringGame = false;
    showInactive = false;
    rings = 0;
    density = 70;
    inputModeSelect.value = 'sound';
    inputMode = 'sound';
	showStartCheck.checked = true;
	showStartCell = true;
	maxStep = 3;
	if (maxStepSelect) maxStepSelect.value = '3';
	diagonalsEnabled = true;
	if (diagonalsCheck) diagonalsCheck.checked = true;
    clearDirectionArrow();
    resetPreview();
    saveSettings();
    statusDiv.textContent = '';
}

function keepLargestComponent(raw, size) {
    const visited = Array.from({ length: size }, () => Array(size).fill(false));
    let best = [];
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (raw[r][c] && !visited[r][c]) {
                const comp = [];
                const queue = [[r, c]];
                visited[r][c] = true;
                while (queue.length) {
                    const [cr, cc] = queue.shift();
                    comp.push([cr, cc]);
                    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
                        const nr = cr + dr, nc = cc + dc;
                        if (nr >= 0 && nr < size && nc >= 0 && nc < size && raw[nr][nc] && !visited[nr][nc]) {
                            visited[nr][nc] = true;
                            queue.push([nr, nc]);
                        }
                    }
                }
                if (comp.length > best.length) best = comp;
            }
        }
    }
    const mask = Array.from({ length: size }, () => Array(size).fill(false));
    for (const [r, c] of best) mask[r][c] = true;
    if (best.length === 0) {
        const mid = Math.floor(size / 2);
        mask[mid][mid] = true;
    }
    return mask;
}

function generateMask(size, shapeType) {
    const total = size * size;
    if (shapeType === 'square') {
        return Array.from({ length: size }, () => Array(size).fill(true));
    }
    if (SILHOUETTES[shapeType]) {
        const rows = SILHOUETTES[shapeType].masks[size];
        if (rows) {
            const raw = rows.map(line => line.split('').map(ch => ch === '#'));
            return keepLargestComponent(raw, size);
        }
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

function isCellActive(r, c) {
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
            const t0 = rest[0];
            const tEdge = Math.min(t0.row, size - 1 - t0.row, t0.col, size - 1 - t0.col);
            const tDist = Math.hypot(t0.row - centerRow, t0.col - centerCol);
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

function renderSilhouetteBg(size, shapeType) {
    const old = document.getElementById('silhouetteBg');
    if (old) old.remove();
    if (!showSilhouetteCheck.checked) return;
    if (!isSilhouetteShape(shapeType)) return;
    if (!cellSize) return;

    const gap = isMobile() ? 6 : 8;
    const ratio = gap / cellSize;
    const vbSize = size + (size - 1) * ratio;
    const palette = getPalette(shapeType);
    const dark = isDarkThemeActive();
    const accent = `hsl(${palette.hue}, ${palette.sat}%, ${dark ? 68 : 48}%)`;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('id', 'silhouetteBg');
    svg.setAttribute('class', 'silhouette-svg');
    svg.setAttribute('viewBox', `0 0 ${vbSize} ${vbSize}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.style.setProperty('--silhouette-color', accent);

    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (!activeMask[r][c]) continue;
            const rect = document.createElementNS(ns, 'rect');
            rect.setAttribute('x', c * (1 + ratio));
            rect.setAttribute('y', r * (1 + ratio));
            rect.setAttribute('width', '1');
            rect.setAttribute('height', '1');
            rect.setAttribute('rx', '0.15');
            rect.setAttribute('fill', accent);
            svg.appendChild(rect);
        }
    }
    gridContainer.prepend(svg);
}

function refreshSilhouetteBg() {
    if (isPlaying || isGuessing) return;
    const shape = shapeSelect.value;
    if (isSilhouetteShape(shape) && activeMask.length === gridSize) {
        renderSilhouetteBg(gridSize, shape);
    } else {
        const old = document.getElementById('silhouetteBg');
        if (old) old.remove();
    }
}

function applyCellColors(cell, shape, r, c) {
    const colors = getCellCustomColors(shape, r, c);
    cell.style.setProperty('--cell-custom-bg', colors.bg);
    cell.style.setProperty('--cell-custom-border', colors.border);
}

function createGrid(size, shapeType, keepMask = false, avoid = null) {
    gridSize = size;
    if (!keepMask) activeMask = generateMask(size, shapeType);
    setBounds();
    ensureGridFitsMobile();
	
    gridContainer.style.gridTemplateColumns = `repeat(${size}, var(--cell-size))`;
    gridContainer.innerHTML = '';
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            if (!activeMask[r][c]) {
                cell.classList.add('inactive');
                if (!showInactive) cell.classList.add('hide-inactive');
            } else {
                applyCellColors(cell, shapeType, r, c);
                if (isSilhouetteShape(shapeType) && showSilhouetteCheck.checked) {
                    cell.classList.add('silhouette-bg');
                }
            }
            cell.dataset.row = r;
            cell.dataset.col = c;
            gridContainer.appendChild(cell);
        }
    }
    if (isSilhouetteShape(shapeType)) {
        renderSilhouetteBg(size, shapeType);
    }
    objectPos = pickStartCell(size, activeMask, avoid);
	startPos = { row: objectPos.row, col: objectPos.col };
    updateObjectVisual(true);
}

function showPlaceholder() {
    gridContainer.innerHTML = '';
    gridContainer.style.gridTemplateColumns = '';
    const ph = document.createElement('div');
    ph.classList.add('grid-placeholder');
    ph.textContent = t('status.placeholder');
    gridContainer.appendChild(ph);
}

function isInsideVisible(pos) {
    return pos.row >= 0 && pos.row < gridSize && pos.col >= 0 && pos.col < gridSize;
}

function updateObjectVisual(forceShow = false, extended = false) {
    if (extended) { renderExtendedGrid(); return; }
    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('visible', 'correct', 'wrong', 'clickable', 'start-cell');
        const marker = cell.querySelector('.marker');
        if (marker) marker.remove();
    });
	
	
	if (showStartCell && !extended && isInsideVisible(startPos) && activeMask[startPos.row] && activeMask[startPos.row][startPos.col]) {
        const sc = getCell(startPos.row, startPos.col);
    if (sc) sc.classList.add('start-cell');
    }

    const shouldShow = forceShow || (!isPlaying && !isGuessing) || (isPlaying && showObjectDuringGame);
    if (!shouldShow) return;
    if (isInsideVisible(objectPos)) {
        const target = getCell(objectPos.row, objectPos.col);
        if (target) {
            target.textContent = currentObject;
            target.classList.add('visible');
        }
    }
}

function renderExtendedGrid(showObject = true) {
    const extCols = gridSize + 2 * rings;
    ensureGridFitsMobile();
    gridContainer.style.gridTemplateColumns = `repeat(${extCols}, var(--cell-size))`;
    gridContainer.innerHTML = '';
    const shape = currentGameSettings ? currentGameSettings.shape : shapeSelect.value;
    for (let r = minRow; r <= maxRow; r++) {
        for (let c = minCol; c <= maxCol; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            const insideMain = (r >= 0 && r < gridSize && c >= 0 && c < gridSize);
            if (insideMain) {
                if (!activeMask[r][c]) {
                    cell.classList.add('inactive');
                    if (!showInactive) cell.classList.add('hide-inactive');
                } else {
                    applyCellColors(cell, shape, r, c);
                    if (isSilhouetteShape(shape) && showSilhouetteCheck.checked) {
                        cell.classList.add('silhouette-bg');
                    }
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

function getAvailableMoves() {
    const moves = [];
    const cardinals = [
        { dir: 'up',    dr: -1, dc: 0 },
        { dir: 'down',  dr: 1,  dc: 0 },
        { dir: 'left',  dr: 0,  dc: -1 },
        { dir: 'right', dr: 0,  dc: 1 }
    ];
    const diagonals = [
        { dir: 'up-left',    dr: -1, dc: -1 },
        { dir: 'up-right',   dr: -1, dc: 1 },
        { dir: 'down-left',  dr: 1,  dc: -1 },
        { dir: 'down-right', dr: 1,  dc: 1 }
    ];

    for (const { dir, dr, dc } of cardinals) {
        let maxAvail = 0;
        for (let s = 1; s <= maxStep; s++) {
            let ok = true;
            for (let k = 1; k <= s; k++) {
                const rr = objectPos.row + dr * k;
                const cc = objectPos.col + dc * k;
                if (!isCellActive(rr, cc)) { ok = false; break; }
            }
            if (ok) maxAvail = s;
            else break;
        }
        if (maxAvail >= 1) {
            const step = 1 + Math.floor(Math.random() * maxAvail);
            moves.push({ dir, step });
        }
    }

    if (diagonalsEnabled) {
        for (const { dir, dr, dc } of diagonals) {
            const nr = objectPos.row + dr;
            const nc = objectPos.col + dc;
            if (isCellActive(nr, nc)) moves.push({ dir, step: 1 });
        }
    }

    return moves;
}

function moveObject(dir, step = 1) {
    const dr = (dir === 'up' || dir === 'up-left' || dir === 'up-right') ? -1
             : (dir === 'down' || dir === 'down-left' || dir === 'down-right') ? 1 : 0;
    const dc = (dir === 'left' || dir === 'up-left' || dir === 'down-left') ? -1
             : (dir === 'right' || dir === 'up-right' || dir === 'down-right') ? 1 : 0;
    objectPos.row += dr * step;
    objectPos.col += dc * step;
    updateObjectVisual();
}

function startGame() {
    if (isPlaying) return;
    resultText.textContent = '';
    isGuessing = false;
    const size = Math.min(parseInt(sizeSelect.value, 10), isMobile() ? 10 : 20);
    const shape = shapeSelect.value;
    totalMoves = parseInt(movesSelect.value, 10);
    const speed = speedSelect.value;
    const orient = orientSelect.value;
    currentObject = objectSelect.value;
    showObjectDuringGame = showObjectCheck.checked;
    showInactive = showInactiveCheck.checked;
    density = parseInt(densityRange.value, 10) || 70;
    inputMode = inputModeSelect.value;
	showStartCell = showStartCheck.checked;
    maxStep = parseInt(maxStepSelect.value, 10) || 3;
    diagonalsEnabled = diagonalsCheck ? diagonalsCheck.checked : true;
	
    currentGameSettings = { size, shape, moves: totalMoves, speed, orient, object: currentObject, showDuringGame: showObjectDuringGame, rings, density, inputMode, maxStep, diagonals: diagonalsEnabled };
		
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

    statusDiv.textContent = t('status.ready');
    if (inputMode !== 'arrows') speak(t('speak.ready'));

    gameStartTimeout = setTimeout(() => {
        statusDiv.textContent = t('status.playing');
        gameInterval = setInterval(() => {
            if (currentMoves >= totalMoves) { stopGame(true); return; }
            const avail = getAvailableMoves();
            if (!avail.length) { stopGame(true); return; }
            const move = avail[Math.floor(Math.random() * avail.length)];
            const dir = move.dir;
            const step = move.step;
            const text = getStepText(dir, step, orient);
            const useSound = (inputMode === 'sound' || inputMode === 'both');
            const useArrows = (inputMode === 'arrows' || inputMode === 'both');
            if (useSound) speak(text);
            if (useArrows) showDirectionArrow(dir, delay, step);
            moveObject(dir, step);
            currentMoves++;
            if (currentMoves === 1 && !showObjectDuringGame) updateObjectVisual();
            statusDiv.textContent = t('status.moveOf', { n: currentMoves, m: totalMoves });
        }, delay);
    }, 1500);
}

function stopGame(finished = false, aborted = false) {
    clearInterval(gameInterval);
    clearTimeout(gameStartTimeout);
    clearDirectionArrow();
    gameInterval = null;
    isPlaying = false;
    startBtn.disabled = false;
    startBtn.style.display = 'inline-block';
    stopBtn.style.display = 'none';
    startBtn.textContent = t('btn.start');

    if (aborted) {
        const shape = shapeSelect.value;
        if (shape === 'generated') showPlaceholder();
        else createGrid(parseInt(sizeSelect.value, 10), shape);
        statusDiv.textContent = '';
        resultText.textContent = '';
        return;
    }
    if (finished) {
        statusDiv.textContent = t('status.finished');
        if (inputMode !== 'arrows') speak(t('speak.finished'));
        isGuessing = true;
        document.querySelectorAll('.cell').forEach(c => { c.textContent = ''; c.classList.remove('visible'); });
        enableGuessing();
    } else {
        statusDiv.textContent = t('status.stopped');
    }
}

function enableGuessing() {
    document.querySelectorAll('.cell').forEach(cell => {
        const r = parseInt(cell.dataset.row, 10);
        const c = parseInt(cell.dataset.col, 10);
        if (r >= 0 && r < gridSize && c >= 0 && c < gridSize && activeMask[r][c]) cell.classList.add('clickable');
    });
}

gridContainer.addEventListener('click', (e) => {
    if (!isGuessing) return;
    const cell = e.target.closest('.cell');
    if (!cell) return;
    const r = parseInt(cell.dataset.row, 10);
    const c = parseInt(cell.dataset.col, 10);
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
	adjustMovesIfNeeded._lastCorrect = correct;
    if (correct) {
        const cell = getCell(r, c);
        if (cell) { cell.textContent = currentObject; cell.classList.add('correct'); }
        statusDiv.textContent = t('status.correct');
        resultText.textContent = '';
        celebrate();
    } else {
        const wrongCell = getCell(r, c);
        if (wrongCell) {
            wrongCell.classList.add('wrong');
            const marker = document.createElement('span');
            marker.classList.add('marker');
            marker.textContent = '✕';
            wrongCell.appendChild(marker);
        }
        if (isInsideVisible(objectPos) && activeMask[objectPos.row][objectPos.col]) {
            const realCell = getCell(objectPos.row, objectPos.col);
            if (realCell) { realCell.textContent = currentObject; realCell.classList.add('correct'); }
        } else {
            renderExtendedGrid(true);
        }
        statusDiv.textContent = t('status.wrong');
        resultText.textContent = '';
		
    }
	
	const next = advanceShapeIfNeeded();
    if (next) {
        statusDiv.textContent += ' ' + t('status.nextShape', { shape: getShapeLabel(next) });
    }
	
	const nextMoves = adjustMovesIfNeeded();
    if (nextMoves !== null) {
        statusDiv.textContent += ' ' + t('status.nextMoves', { n: nextMoves });
    }
	
}
		
function recordStat(guessRow, guessCol, correct) {
    const now = new Date();
    const locale = currentLang === 'en' ? 'en-US' : 'ru-RU';
    const score = calcScore(currentGameSettings, correct);
    const entry = {
        date: now.toLocaleDateString(locale),
        time: now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        name: playerName || t('results.defaultPlayerName'),
        size: currentGameSettings ? currentGameSettings.size : gridSize,
        shape: currentGameSettings ? getShapeLabel(currentGameSettings.shape) : '—',
        moves: currentGameSettings ? currentGameSettings.moves : '—',
        speed: currentGameSettings ? currentGameSettings.speed : '—',
        orient: currentGameSettings ? (currentGameSettings.orient === 'directions' ? t('results.orientDir') : t('results.orientCompass')) : '—',
        correct,
        object: currentGameSettings ? currentGameSettings.object : '—',
	    guess: `(${guessRow},${guessCol})`,
        real: `(${objectPos.row},${objectPos.col})`,
        score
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
    if (!data.length) { statsContent.innerHTML = `<div class="stats-empty">${t('results.empty')}</div>`; return; }
	
    let html = '<table class="stats-table"><thead><tr>' +
        `<th>${t('results.colDate')}</th><th>${t('results.colTime')}</th><th>${t('results.colPlayer')}</th>` +
        `<th>${t('results.colField')}</th><th>${t('results.colMoves')}</th><th>${t('results.colSpeed')}</th>` +
        `<th>${t('results.colOrient')}</th><th>${t('results.colResult')}</th><th>${t('results.colScore')}</th>` +
        '</tr></thead><tbody>';
    for (const e of data) {
        const res = e.correct ? t('results.correct') : t('results.wrong');
        const sc = (e.score === undefined || e.score === null) ? '—' : e.score;
        html += `<tr><td>${e.date}</td><td>${e.time}</td><td>${e.name}</td><td>${e.size}x${e.size} ${e.shape}</td><td>${e.moves}</td><td>${e.speed}</td><td>${e.orient}</td><td>${res}</td><td>${sc}</td></tr>`;
    }
	
    html += '</tbody></table>';
    statsContent.innerHTML = html;
}

function renderScores() {
    let data = [];
    if (activeTab === 'local') data = localStats;
    else { try { data = JSON.parse(localStorage.getItem('gameGlobalStats') || '[]'); } catch (e) { data = []; } }

    const withScore = data.filter(e => typeof e.score === 'number');
    const total = withScore.reduce((s, e) => s + e.score, 0);
    const avg = withScore.length ? (total / withScore.length) : 0;
    const wins = withScore.filter(e => e.correct);
    const avgWin = wins.length ? (wins.reduce((s, e) => s + e.score, 0) / wins.length) : 0;

    scoresSummary.innerHTML =
        `<div class="scores-summary-row">` +
        `<span><b>${t('scores.total')}:</b> ${total}</span>` +
        `<span><b>${t('scores.avg')}:</b> ${avg.toFixed(1)}</span>` +
        `<span><b>${t('scores.avgWin')}:</b> ${avgWin.toFixed(1)}</span>` +
        `<span><b>${t('scores.games')}:</b> ${withScore.length}</span>` +
        `</div>` +
        `<div class="scores-formula">${t('scores.formula')}</div>` +
        `<div class="scores-rules">${t('scores.rule.first')}</div>`;

    if (!data.length) { scoresContent.innerHTML = `<div class="stats-empty">${t('results.empty')}</div>`; return; }
    let html = '<table class="stats-table"><thead><tr>' +
        `<th>${t('results.colDate')}</th><th>${t('results.colTime')}</th><th>${t('results.colField')}</th>` +
        `<th>${t('results.colMoves')}</th><th>${t('results.colSpeed')}</th><th>${t('results.colResult')}</th><th>${t('results.colScore')}</th>` +
        '</tr></thead><tbody>';
    for (const e of data) {
        const res = e.correct ? t('results.correct') : t('results.wrong');
        const sc = (e.score === undefined || e.score === null) ? '—' : e.score;
        html += `<tr><td>${e.date}</td><td>${e.time}</td><td>${e.size}x${e.size} ${e.shape}</td><td>${e.moves}</td><td>${e.speed}</td><td>${res}</td><td>${sc}</td></tr>`;
    }
    html += '</tbody></table>';
    scoresContent.innerHTML = html;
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
    banner.textContent = t('celebration.banner');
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
        clearDirectionArrow();
        showInactive = showInactiveCheck.checked;
        const shape = shapeSelect.value;
        const size = parseInt(sizeSelect.value, 10);
        if (shape === 'generated') showPlaceholder();
        else createGrid(size, shape);
    }
}

function openSettings() { settingsOverlay.classList.add('open'); }
function closeSettings() { settingsOverlay.classList.remove('open'); }
function openHelp() { helpOverlay.classList.add('open'); }
function closeHelp() { helpOverlay.classList.remove('open'); }
function openResults() { renderStats(); resultsOverlay.classList.add('open'); }
function closeResults() { resultsOverlay.classList.remove('open'); }

function openQuickstart() {
    quickstartOverlay.classList.remove('open');
    const movesAllowed = ['5','10','15','20','25','30'];	
    const curMoves = movesSelect.value;
    qsMoves.value = movesAllowed.includes(curMoves) ? curMoves : '10';
    const curShape = shapeSelect.value;
    if ([...qsShape.options].some(o => o.value === curShape)) qsShape.value = curShape;
    const curSize = sizeSelect.value;
    if ([...qsSize.options].some(o => o.value === curSize)) qsSize.value = curSize;
    else qsSize.value = '10';
    const curCell = cellSizeRange.value;
    if ([...qsCellSize.options].some(o => o.value === curCell)) qsCellSize.value = curCell;
    qsInputMode.value = inputModeSelect.value;
    qsMaxStep.value = String(maxStep);
    qsDiagonals.checked = diagonalsEnabled;
	qsDontShow.checked = (localStorage.getItem('qsAuto') === '0');
	
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            quickstartOverlay.classList.add('open');
        });
    });	
	
}

function closeQuickstart() {
    quickstartOverlay.classList.remove('open');
    if (!isPlaying && !isGuessing) resetPreview();
}

function applyQuickstart() {
    const shape = qsShape.value;
	const size = (isMobile() && parseInt(qsSize.value, 10) > 10) ? '10' : qsSize.value;
    const moves = qsMoves.value;
    const cs = qsCellSize.value;
    const im = qsInputMode.value;

    shapeSelect.value = shape;
    updateSizeOptions(false);
    if ([...sizeSelect.options].some(o => o.value === size)) {
        sizeSelect.value = size;
    } else {
        sizeSelect.value = '10';
    }
    	
	let movesOk = false;
    for (let i = 0; i < movesSelect.options.length; i++) {
        if (movesSelect.options[i].value === moves) { movesOk = true; break; }
    }
    if (movesOk) movesSelect.value = moves;

    maxStepSelect.value = qsMaxStep.value;
    diagonalsCheck.checked = qsDiagonals.checked;
	
    cellSizeRange.value = cs;
    cellSize = parseInt(cs, 10) || 20;
    inputModeSelect.value = im;
    inputMode = im;
    applyCellSize();
    applySettingImmediate();
    saveSettings();
    try { localStorage.setItem('qsSeen', '1'); } catch (e) {}
	try { localStorage.setItem('qsAuto', qsDontShow.checked ? '0' : '1'); } catch (e) {}
    closeQuickstart();
    resetPreview();
    startGame();
}
function openSettingsFromQuickstart() {
    closeQuickstart();
    openSettings();
}
function applySettingImmediate() {
    showInactive = showInactiveCheck.checked;
    cellSize = parseInt(cellSizeRange.value, 10) || 45;
    currentObject = objectSelect.value;
    showObjectDuringGame = showObjectCheck.checked;
    density = parseInt(densityRange.value, 10) || 70;
    inputMode = inputModeSelect.value;
	
	autoShapeEnabled = autoShapeCheck ? autoShapeCheck.checked : false;
	autoDifficultyEnabled = autoDifficultyCheck ? autoDifficultyCheck.checked : false;
	
	showStartCell = showStartCheck.checked;
    maxStep = parseInt(maxStepSelect.value, 10) || 3;
    diagonalsEnabled = diagonalsCheck ? diagonalsCheck.checked : true;
    if (!isPlaying && !isGuessing) resetPreview();
}

function changeSpeed(delta) {
    const opts = [...speedSelect.options];
    let idx = opts.findIndex(o => o.value === speedSelect.value);
    if (idx === -1) idx = 0;
    const newIdx = Math.max(0, Math.min(opts.length - 1, idx + delta));
    if (newIdx === idx) return;
    speedSelect.value = opts[newIdx].value;
    saveSettings();
    if (!isPlaying) {
        const label = opts[newIdx].textContent.replace(/^\d\)\s*/, '');
        statusDiv.textContent = t('status.speed', { value: label });
    }
}

function changeCellSize(delta) {
    let newSize = cellSize + delta;
    newSize = Math.max(20, Math.min(30, newSize));
    if (newSize === cellSize) return;
    cellSize = newSize;
    cellSizeRange.value = cellSize;
    applyCellSize();
    saveSettings();
    if (!isPlaying) {
        statusDiv.textContent = t('status.cellSize', { size: cellSize });
    }
}

function toggleHelp() {
    if (helpOverlay.classList.contains('open')) closeHelp();
    else openHelp();
}

function setupFeedbackUI() {
    const triggers = document.querySelectorAll('.feedback-trigger');
    const hasEndpoint = !!(FEEDBACK_ENDPOINT && FEEDBACK_ENDPOINT.startsWith('https://'));
    const hasGoogle = !!(GOOGLE_FORM_URL && GOOGLE_FORM_URL.startsWith('https://'));
    const show = hasEndpoint || hasGoogle;

    triggers.forEach(el => {
        el.classList.toggle('hidden', !show);
    });

    if (hasEndpoint && hasGoogle) {
        feedbackAlt.classList.remove('hidden');
        feedbackGoogleLink.href = GOOGLE_FORM_URL;
    } else {
        feedbackAlt.classList.add('hidden');
    }
}

document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.feedback-trigger');
    if (!trigger) return;
    e.preventDefault();
    const hasEndpoint = !!(FEEDBACK_ENDPOINT && FEEDBACK_ENDPOINT.startsWith('https://'));
    const hasGoogle = !!(GOOGLE_FORM_URL && GOOGLE_FORM_URL.startsWith('https://'));
    if (hasEndpoint) openFeedback();
    else if (hasGoogle) window.open(GOOGLE_FORM_URL, '_blank', 'noopener');
});

function openFeedback() {
    closeHelp();
    closeResults();
    if (isPlaying) stopGame(false, true);
    feedbackRating = 0;
    document.querySelectorAll('#starRating .star').forEach(s => s.classList.remove('active'));
    feedbackText1.value = '';
    feedbackText2.value = '';
    feedbackName.value = '';
    feedbackStatus.textContent = '';
    feedbackStatus.classList.remove('error');
    feedbackOverlay.classList.add('open');
}

function closeFeedback() {
    feedbackOverlay.classList.remove('open');
}

async function sendFeedback() {
    const text1 = feedbackText1.value.trim();
    const text2 = feedbackText2.value.trim();
    const name = feedbackName.value.trim();

    if (!feedbackRating && !text1 && !text2) {
        feedbackStatus.textContent = t('feedback.noData');
        feedbackStatus.classList.add('error');
        return;
    }
    feedbackStatus.classList.remove('error');
    feedbackStatus.textContent = t('feedback.sending');
    feedbackSendBtn.disabled = true;

    const payload = {
        _subject: t('feedback.subject'),
        rating: feedbackRating || '—',
        liked: text1 || '—',
        errors: text2 || '—',
        name: name || '—',
        page: location.href
    };

    try {
        const resp = await fetch(FEEDBACK_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        feedbackStatus.textContent = t('feedback.success');
        setTimeout(() => closeFeedback(), 1200);
    } catch (err) {
        feedbackStatus.textContent = t('feedback.error');
        feedbackStatus.classList.add('error');
    } finally {
        feedbackSendBtn.disabled = false;
    }
}

function setupEnvironmentButtons() {
    if (isAndroidWebView || isMessenger) {
        exitBtn.classList.add('hidden');
        if (/Android/i.test(ua)) {
            openBrowserBtn.classList.remove('hidden');
        }
    } else if (isStandalone) {
        exitBtn.classList.remove('hidden');
    } else {
        exitBtn.classList.remove('hidden');
    }

    openBrowserBtn.addEventListener('click', () => {
        const current = location.href;
        const noScheme = current.replace(/^https?:\/\//, '');
        const intentUrl = `intent://${noScheme}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(current)};end`;
        window.location.href = intentUrl;
    });

    exitBtn.addEventListener('click', () => {
        window.close();
        setTimeout(() => {
            if (!document.hidden) {
                if (isStandalone) {
                    statusDiv.textContent = t('status.exitStandalone');
                } else {
                    statusDiv.textContent = t('status.exitBrowser');
                }
            }
        }, 400);
    });
}

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (!isMessenger && !isAndroidWebView) {
        installBtn.classList.remove('hidden');
    }
});

installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try {
        await deferredPrompt.userChoice;
    } catch (e) {}
    deferredPrompt = null;
    installBtn.classList.add('hidden');
});

window.addEventListener('appinstalled', () => {
    installBtn.classList.add('hidden');
});

// Build language selector
langSelect.innerHTML = LANG_OPTIONS.map(o => `<option value="${o.code}">${o.label}</option>`).join('');

setupEnvironmentButtons();

document.querySelectorAll('#starRating .star').forEach(star => {
    star.addEventListener('click', () => {
        feedbackRating = parseInt(star.dataset.value, 10);
        document.querySelectorAll('#starRating .star').forEach(s => {
            s.classList.toggle('active', parseInt(s.dataset.value, 10) <= feedbackRating);
        });
    });
});

feedbackSendBtn.addEventListener('click', sendFeedback);
feedbackCancelBtn.addEventListener('click', closeFeedback);
feedbackCloseBtn.addEventListener('click', closeFeedback);
feedbackOverlay.addEventListener('click', (e) => {
    if (e.target === feedbackOverlay) closeFeedback();
});

updateSizeOptions(false);
applyCellSize();
loadSettings();

adjustMovesIfNeeded._lastCorrect = null;

applyTranslations();
populateVoices();
pitchRange.value = speechPitch;
pitchValue.textContent = speechPitch.toFixed(1);
rateRange.value = speechRate;
rateValue.textContent = speechRate.toFixed(2);

density = parseInt(densityRange.value, 10) || 70;
densityValue.textContent = density + '%';
showInactive = showInactiveCheck.checked;

cellSize = parseInt(cellSizeRange.value, 10) || 45;
applyCellSize();
currentObject = objectSelect.value;
showObjectDuringGame = showObjectCheck.checked;
playerNameInput.value = playerName;


if (autoShapeEnabled) {
    let savedIdx = 0;
    try {
        const v = parseInt(localStorage.getItem(AUTO_SHAPE_STORAGE_KEY), 10);
        if (!isNaN(v) && v >= 0 && v < AUTO_SHAPE_CYCLE.length) savedIdx = v;
    } catch (e) {}
    const nextShape = AUTO_SHAPE_CYCLE[(savedIdx + 1) % AUTO_SHAPE_CYCLE.length];
    shapeSelect.value = nextShape;
    updateSizeOptions(true);
    if (isSilhouetteShape(nextShape) && ![...sizeSelect.options].some(o => o.value === sizeSelect.value)) {
        sizeSelect.value = '7';
    }
}

if (!localStorage.getItem('gameSettings')) {
    shapeSelect.value = 'owl';
    updateSizeOptions(false);
    sizeSelect.value = '10';
    movesSelect.value = '10';
    cellSizeRange.value = '20';
    cellSize = 20;
    inputModeSelect.value = 'sound';
    inputMode = 'sound';
    applyCellSize();
    saveSettings();
}

renderStats();

let qsAuto = true;
try { qsAuto = localStorage.getItem('qsAuto') !== '0'; } catch (e) {}
if (qsAuto) {
    openQuickstart();
} else {
    if (shapeSelect.value === 'generated') showPlaceholder();
    else createGrid(parseInt(sizeSelect.value, 10), shapeSelect.value);
}

startBtn.addEventListener('click', () => {
    let seen = false;
    try { seen = localStorage.getItem('qsSeen') === '1'; } catch (e) {}
    if (seen) startGame();
    else openQuickstart();
});
stopBtn.addEventListener('click', () => stopGame(false, true));
resetSettingsBtn.addEventListener('click', resetSettings);
fitSizeBtn.addEventListener('click', () => { fitCellSizeToWrapper(); saveSettings(); });

quickstartOpenBtn.addEventListener('click', openQuickstart);
qsCloseBtn.addEventListener('click', closeQuickstart);
qsStartBtn.addEventListener('click', applyQuickstart);
qsSettingsBtn.addEventListener('click', openSettingsFromQuickstart);
if (qsHelpBtn) qsHelpBtn.addEventListener('click', () => { closeQuickstart(); openHelp(); });

quickstartOverlay.addEventListener('click', (e) => {
    if (e.target === quickstartOverlay) closeQuickstart();
});

settingsToggleBtn.addEventListener('click', openSettings);
modalCloseBtn.addEventListener('click', closeSettings);
settingsOverlay.addEventListener('click', (e) => {
    if (e.target === settingsOverlay) closeSettings();
});

helpToggleBtn.addEventListener('click', openHelp);
if (helpTopBtn) helpTopBtn.addEventListener('click', openHelp);
helpCloseBtn.addEventListener('click', closeHelp);
helpOverlay.addEventListener('click', (e) => {
    if (e.target === helpOverlay) closeHelp();
});

resultsToggleBtn.addEventListener('click', openResults);
resultsCloseBtn.addEventListener('click', closeResults);
resultsOverlay.addEventListener('click', (e) => {
    if (e.target === resultsOverlay) closeResults();
});

scoresToggleBtn.addEventListener('click', () => { renderScores(); scoresOverlay.classList.add('open'); });
scoresCloseBtn.addEventListener('click', () => { scoresOverlay.classList.remove('open'); });
scoresOverlay.addEventListener('click', (e) => {
    if (e.target === scoresOverlay) scoresOverlay.classList.remove('open');
});

document.addEventListener('keydown', (e) => {
    const settingsOpen = settingsOverlay.classList.contains('open');
    const helpOpen = helpOverlay.classList.contains('open');
    const resultsOpen = resultsOverlay.classList.contains('open');

	const feedbackOpen = feedbackOverlay.classList.contains('open');
    const quickstartOpen = quickstartOverlay.classList.contains('open');
    const scoresOpen = scoresOverlay.classList.contains('open');
    const anyModal = settingsOpen || helpOpen || resultsOpen || feedbackOpen || quickstartOpen || scoresOpen;

    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const isField = tag === 'input' || tag === 'select' || tag === 'textarea';
    const isButton = tag === 'button';

    if (e.key === 'Escape') {
        if (settingsOpen) closeSettings();
        if (helpOpen) closeHelp();
        if (resultsOpen) closeResults();
        if (scoresOpen) scoresOverlay.classList.remove('open');
        if (feedbackOpen) closeFeedback();
        if (quickstartOpen) closeQuickstart();
        return;
    }
	

    if (anyModal) {
        if (e.key === 'Enter' && settingsOpen && !isField && !isButton) {
            e.preventDefault();
            saveSettingsBtn.click();
        }
        return;
    }

    if (isField) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    if (e.code === 'Space') {
        e.preventDefault();
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        if (isPlaying) stopGame(false, true);
        else startGame();
        return;
    }

    if (e.code === 'ArrowUp') {
        e.preventDefault();
        changeSpeed(1);
        return;
    }
    if (e.code === 'ArrowDown') {
        e.preventDefault();
        changeSpeed(-1);
        return;
    }

    if (e.key === '+' || e.key === '=' || e.code === 'NumpadAdd') {
        e.preventDefault();
        changeCellSize(5);
        return;
    }
    if (e.key === '-' || e.key === '_' || e.code === 'NumpadSubtract') {
        e.preventDefault();
        changeCellSize(-5);
        return;
    }

    if (e.code === 'KeyR') {
        e.preventDefault();
        if (!isPlaying) startGame();
        return;
    }
    if (e.code === 'KeyH') {
        e.preventDefault();
        toggleHelp();
        return;
    }
});

saveSettingsBtn.addEventListener('click', () => {
    showInactive = showInactiveCheck.checked;
    cellSize = parseInt(cellSizeRange.value, 10) || 45;
    currentObject = objectSelect.value;
    showObjectDuringGame = showObjectCheck.checked;
    density = parseInt(densityRange.value, 10) || 70;
    inputMode = inputModeSelect.value;
    maxStep = parseInt(maxStepSelect.value, 10) || 3;
    diagonalsEnabled = diagonalsCheck.checked;

    const newLang = langSelect.value;
    if (LANG_OPTIONS.some(o => o.code === newLang)) {
        currentLang = newLang;
    }
    applyTranslations();

    applyCellSize();
    resetPreview();
    saveSettings();
    closeSettings();
    statusDiv.textContent = '';
});

sizeSelect.addEventListener('change', () => { applySettingImmediate(); resetPreview(); saveSettings(); });
shapeSelect.addEventListener('change', () => {
    updateSizeOptions(true);
    applySettingImmediate();
    resetPreview();
    saveSettings();
});

densityRange.addEventListener('input', (e) => {
    density = parseInt(e.target.value, 10) || 70;
    densityValue.textContent = density + '%';
    saveSettings();
});
movesSelect.addEventListener('change', () => { applySettingImmediate(); saveSettings(); });
speedSelect.addEventListener('change', () => { applySettingImmediate(); saveSettings(); });
orientSelect.addEventListener('change', () => { applySettingImmediate(); saveSettings(); });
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
showSilhouetteCheck.addEventListener('change', () => {
    resetPreview();
    saveSettings();
});

cellSizeRange.addEventListener('input', (e) => {
    cellSize = parseInt(e.target.value, 10);
    applyCellSize();
    saveSettings();
});

themeSelect.addEventListener('change', (e) => {
    applyTheme(e.target.value);
    applySettingImmediate();
    saveSettings();
});
langSelect.addEventListener('change', (e) => {
    const v = e.target.value;
    if (LANG_OPTIONS.some(o => o.code === v)) {
        currentLang = v;
    }
    applyTranslations();
	populateVoices();
	
    applySettingImmediate();
    saveSettings();
});
inputModeSelect.addEventListener('change', (e) => {
    inputMode = e.target.value;
    applySettingImmediate();
    if (inputMode === 'sound') clearDirectionArrow();
    saveSettings();
});

showStartCheck.addEventListener('change', (e) => {
    showStartCell = e.target.checked;
    if (!isPlaying && !isGuessing) updateObjectVisual();
    saveSettings();
});

maxStepSelect.addEventListener('change', (e) => {
    maxStep = parseInt(e.target.value, 10) || 3;
    saveSettings();
});
diagonalsCheck.addEventListener('change', (e) => {
    diagonalsEnabled = e.target.checked;
    saveSettings();
});


saveNameBtn.addEventListener('click', () => {
    const val = playerNameInput.value.trim();
    playerName = val;
    if (val) localStorage.setItem('gamePlayerName', val);
    else localStorage.removeItem('gamePlayerName');
    statusDiv.textContent = t('status.nameSaved', { name: playerName || t('results.defaultPlayerName') });
});

document.querySelectorAll('.stats-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.stats-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll(`.stats-tab[data-tab="${tab.dataset.tab}"]`).forEach(t => t.classList.add('active'));
        activeTab = tab.dataset.tab;
        renderStats();
        renderScores();
    });
});

clearStatsBtn.addEventListener('click', () => {
    if (confirm(t('status.clearConfirm'))) {
        localStorage.removeItem('gameGlobalStats');
        if (activeTab === 'global') renderStats();
    }
});

window.addEventListener('resize', () => {
    if (!isPlaying && !isGuessing) resetPreview();
});


voiceSelect.addEventListener('change', (e) => {
    selectedVoiceName = e.target.value;
    saveSettings();
});
pitchRange.addEventListener('input', (e) => {
    speechPitch = parseFloat(e.target.value) || 1;
    pitchValue.textContent = speechPitch.toFixed(1);
    saveSettings();
});
rateRange.addEventListener('input', (e) => {
    speechRate = parseFloat(e.target.value) || 1;
    rateValue.textContent = speechRate.toFixed(2);
    saveSettings();
});

previewVoiceBtn.addEventListener('click', () => {
    const orient = orientSelect.value;
    const sample = [
        t('speak.ready'),
        getStepText('up', 1, orient),
        getStepText('down', 2, orient),
        getStepText('left', 3, orient),
        getStepText('right', 1, orient),
        getStepText('up-left', 1, orient)
    ].join(', ');
    speak(sample);
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}

if (autoShapeCheck) {
    autoShapeCheck.addEventListener('change', (e) => {
        autoShapeEnabled = e.target.checked;
        saveSettings();
    });
	
	if (autoDifficultyCheck) {
    autoDifficultyCheck.addEventListener('change', (e) => {
        autoDifficultyEnabled = e.target.checked;
        saveSettings();
    });
}
	
}
