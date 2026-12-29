(() => {
'use strict';
// The build embeds all dictionaries so switching languages works offline.
const translations={"ru":{"brand":"Темп","language":"Язык","automatic":"Как на устройстве","history":"История","weekShort":"Пн,Вт,Ср,Чт,Пт,Сб,Вс","complete":"Цель достигнута","partial":"Частично","thisMonth":"За месяц","todayLink":"К сегодняшней тренировке","settings":"Настройки","weeklyPlan":"План недели","sound":"Сигнал таймера","backup":"Резервная копия","storageNote":"Данные хранятся в этом браузере. Для переноса на другое устройство сохрани копию и загрузи её там.","export":"Сохранить копию","import":"Загрузить","legacy":"Подходят копии из всех версий «Темпа».","restoreTitle":"Загрузить копию?","restoreNote":"Копия заменит текущий план, историю и героя. Можно сначала сохранить копию своих данных.","saveCurrent":"Сохранить текущие данные","replaceData":"Заменить данные","restTimer":"Таймер отдыха","start":"Старт","heroName":"Имя героя","save":"Сохранить","howLevels":"Как растёт герой","perSet":"За каждый подход","perDay":"За весь план дня","streak":"Серия","streakNote":"Заверши все круги в запланированный день, чтобы продлить серию. Выходные её не прерывают.","looksAndAwards":"Облики и достижения","levelNote":"Новые облики открываются с уровнем. Нажми на награду, чтобы узнать её условие. Если исправишь отметку, опыт и награды пересчитаются.","gotIt":"Понятно","award":"Достижение","done":"Готово","closeHistory":"Закрыть историю","prevMonth":"Предыдущий месяц","nextMonth":"Следующий месяц","closeSettings":"Закрыть настройки","close":"Закрыть","minimizeTimer":"Свернуть таймер","restDuration":"Длительность отдыха","resetTimer":"Сбросить таймер","heroPlaceholder":"Например, Темп","removeSet":"Убрать подход","myHero":"Мой герой","howGrow":"Как расти","looks":"Облики","autoLook":"Автовыбор","awards":"Достижения","heroLevel":"Уровень героя","toNextLevel":"До следующего уровня","autoHint":"Надевать последний открытый облик","today":"Сегодня","progress":"Прогресс","plan":"План","hero":"Герой","timer":"Таймер","noScript":"Для работы трекера включи JavaScript в браузере.","dayProgress":"Прогресс дня","undo":"Отменить","roundMany":"кругов","logRound":"Отметить круг","workout":"Тренировка","off":"Выходной","keepStreak":"Серия сохраняется.","editPlan":"Изменить план","sections":"Разделы","tools":"Инструменты","workoutHistory":"История тренировок","weekDays":"Дни недели","roundsDay":"Круги за день","undoLast":"Отменить последнее действие","overall":"Общий прогресс за день","exercises":"Упражнения","repeats":"Расписание повторяется каждую неделю","overview":"Обзор недели","rounds":"Круги","restSec":"Отдых, сек","eachRound":"В каждом круге","order":"Порядок","addMove":"Добавить упражнение","restDay":"День отдыха","offNote":"Этот день не прерывает серию. Упражнения сохранятся, если снова включишь тренировку.","savePlan":"Сохранить план","schedule":"Расписание","selectDay":"Выбрать день для настройки","lessRounds":"Уменьшить число кругов","moreRounds":"Увеличить число кругов","lessRest":"Сократить отдых","moreRest":"Продлить отдых","savedWeek":"Сохранённое расписание на ближайшие семь дней.","unsaved":"План не сохранён","unsavedNote":"Если перейти к другому дню сейчас, изменения пропадут.","backPlan":"Вернуться к плану","discard":"Перейти без сохранения","custom":"Своё упражнение","exercise":"Упражнение","name":"Название","reps":"Повторения","seconds":"Секунды","illustration":"Иллюстрация","eachSet":"За подход","add":"Добавить","whichDays":"На какие дни?","allWeek":"Вся неделя","weekdays":"Будни","movePlaceholder":"Например, подъёмы на носки","setType":"Тип подхода","less":"Уменьшить","more":"Увеличить","removeFromPlan":"Убрать из плана","week":"Неделя","month":"Месяц","year":"Год","records":"Рекорды","allTime":"За всё время","bestStreak":"Лучшая серия","bestRounds":"Кругов за день","fullDays":"Выполнено планов","currentPeriod":"Текущий период","bestDay":"Лучший день","period":"Период","previous":"Предыдущий период","nextPeriod":"Следующий период","metric":"Показатель","dataByDate":"Показатели по датам","startTimer":"Запустить таймер","pause":"Пауза","plus15":"+15 с","next":"Дальше","skipRest":"Пропустить отдых","planComplete":"План выполнен!","myProgress":"Мой прогресс","undoSet":"Отменить подход","exit":"Выйти","minWorkout":"Свернуть тренировку","minKeep":"Свернуть, сохранив прогресс","sets":"Подходы","restart":"В начало","setsN":"подход~подхода~подходов","roundsN":"круг~круга~кругов","daysN":"день~дня~дней","movesN":"упражнение~упражнения~упражнений","repsN":"раз~раза~раз","repetitionsN":"повторение~повторения~повторений","sec":"с","min":"мин","hour":"ч","push":"Отжимания","abs":"Пресс","squat":"Приседания","plank":"Планка","lunge":"Выпады","pull":"Подтягивания","jack":"Прыжки","bridge":"Ягодичный мост","dumbbell":"Гантель","stopwatch":"Секундомер","look_base":"Классика","look_sky":"Волна","look_speed":"Турбо","look_phones":"Ритм","look_cap":"Капитан","look_crown":"Чемпион","look_cosmos":"Космос","award_go":"Старт","award_done":"Первый финиш","award_five":"Дай пять","award_mix":"Универсал","award_chain":"В ритме","award_hundred":"Сотня","award_week":"Великолепная семёрка","award_orbit":"На орбите","award_champ":"Чемпион","goal_go":"Отметь первый подход","goal_done":"Выполни план дня целиком","goal_five":"Заверши 5 кругов за всё время","goal_mix":"Попробуй 3 разных упражнения","goal_chain":"Выполни план 3 тренировочных дня подряд","goal_hundred":"Сделай 100 повторений за всё время","goal_week":"Заверши 7 тренировочных дней","goal_orbit":"Заверши 50 кругов за всё время","goal_champ":"Выполни план 30 дней за всё время","again":"Ещё раз","resume":"Продолжить","return":"Вернуться","timeUp":"Время вышло","repeat":"Повторить","logSet":"Засчитать подход","restOver":"Отдых закончен","confirmSet":"Время вышло. Подтверди подход.","mute":"Выключить сигнал таймера","unmute":"Включить сигнал таймера","rest":"Отдых","finish":"Финиш","roundIndex":"Круг {n} из {total}","setIndex":"Подход {n} из {total}","earnedDay":"+{n} XP за день · Уровень {level}","lastSet":"Последний подход","setDone":"Подход выполнен","earned":"Получено {date}","outOf":"{n} из {total}","preview":"Примерка","level":"Уровень {n}","xpNext":"{xp} XP до уровня {n}","tryOn":"Примерить · с уровня {n}","currentLook":"Текущий облик","chooseLook":"Выбрать облик","previewHint":"«{name}» можно примерить сейчас. Откроется на уровне {n}.","nextLook":"Следующий облик «{name}» откроется на уровне {n}.","allLooks":"Все облики открыты!","restToday":"Сегодня выходной, он не прерывает серию.","xpExample":"Сегодня в плане {sets}. За весь день можно получить {xp} XP.","readError":"Не удалось прочитать историю. Прежние записи не изменены. Новые можно сохранить как копию в настройках.","saveError":"Не удалось сохранить изменения. Перед закрытием сохрани копию в настройках.","macNote":"История и герой хранятся на этом Mac. Сохрани копию, чтобы перенести их на другое устройство или в браузер.","dayPercent":"Выполнено {n}%","yesterday":"Вчера","setsOf":"{sets} по {qty}","setsLeft":"Ещё {sets} по {qty}","addSet":"Добавить подход","offTitle":"Сегодня по плану","great":"Отличная работа!","planDone":"План выполнен","finishRound":"Завершить круг","allDone":"Все круги выполнены","rewards":"Награды","heroAwards":"Герой и достижения","guided":"Тренировка по шагам с таймером отдыха","newLevel":"Новый уровень {n}","unlocked":"Достижение «{name}»","moreAwards":"и ещё {n}","undone":"Отменено","applyTo":"Применить к дням","invalidRounds":"Укажи целое число кругов от 1 до 20.","invalidRest":"Укажи целое число секунд от 0 до 600. Для тренировки без пауз поставь 0.","emptyPlan":"Добавь хотя бы одно упражнение или выбери выходной.","setsDay":"{sets} за день","moveDown":"Переместить вниз","moveUp":"Переместить вверх","already":"Уже в плане","moveNote":"Имя и рисунок изменятся во всех днях. Количество относится к выбранному плану.","repsSet":"Повторов за подход","secsSet":"Секунд за подход","needName":"Введи название упражнения.","duplicate":"Такое упражнение уже есть. Выбери его в списке или измени название.","badQty":"Укажи целое число от 1 до {max}.","restFor":"{time} отдыха","noRest":"без пауз","pickDay":"Выбери хотя бы один день.","defer":"Сегодня уже есть отметки. Для сегодняшнего дня изменения начнут действовать со следующей недели. Остальные выбранные дни обновятся сразу.","todayPlan":"План изменится с сегодняшнего дня. Сделанные повторения сохранятся, объём оставшихся подходов обновится.","weeklyNote":"Это расписание будет повторяться каждую неделю. Прошлые тренировки сохранятся.","onlyDay":"Только {day}","invalidPlan":"План не сохранён. Проверь упражнения и количество подходов. Твои отметки не изменились.","tempPlan":"План изменён на эту сессию","savedDelay":"План сохранён. Сегодняшние отметки на месте","planSaved":"План сохранён","openDay":"Открыть тренировку","openMonth":"Перейти к месяцу","openWeek":"Перейти к неделе","thisWeek":"За неделю","thisYear":"За год","showChart":"Показать на графике","openRecord":"Открыть день рекорда","noPlan":"В этом периоде запланирован отдых.","activeDays":"Дни занятий","restoreCount":"В копии {days} с записями.","badFile":"Не удалось прочитать копию. Выбери JSON, сохранённый в «Темпе».","restored":"План и история восстановлены","sessionOnly":"Данные открыты на эту сессию","newDay":"Новый день","synced":"Обновлено в другом окне","seoTitle":"Темп — трекер домашних тренировок и таймер отдыха","seoDescription":"Записывай подходы, настраивай план на неделю и следи за рекордами. В «Темпе» есть таймер отдыха, достижения и режим без сети. Бесплатно, без регистрации.","promoTitle":"Тренировки в твоём темпе","promoLine":"План недели · Таймер · Рекорды","share":"Скопировать ссылку","shareInfo":"Ссылка открывает трекер без твоих данных.","copied":"Ссылка скопирована","appName":"Темп — трекер тренировок","nativeAbout":"О приложении «Темп»","nativeHide":"Скрыть «Темп»","nativeQuit":"Завершить «Темп»","nativeEdit":"Правка","cut":"Вырезать","copy":"Скопировать","paste":"Вставить","allText":"Выбрать всё","nativeGuided":"Тренировка по шагам","window":"Окно","minimize":"Свернуть","open":"Открыть","theme":"Тема","system":"Система","light":"Светлая","dark":"Тёмная","channelNews":"Челленджи и новости в Telegram","channelName":"«Темп» в Telegram","challenge":"Челлендж","threeOfSeven":"3 из 7","challengeRule":"Отметь хотя бы один подход в три разных дня за любые семь дней. Дни отдыха можно выбирать самому.","look_neon":"Неон","look_newyear":"Новый год","neonGift":"Два облика в награду","neonEarned":"Оба облика открыты!","neonDays":"Тренировочных дней","neonDaysDone":"Три дня засчитаны. Оба облика останутся в коллекции. Выбери, какой надеть.","challengeStart":"Открыть тренировку","wearLook":"Выбрать «{name}»","invite":"Позвать друга","inviteCopy":"Приглашение скопировано","inviteMessage":"Давай в «3 из 7»? Выбираем по одному упражнению и отмечаем хотя бы один подход в три разных дня за неделю. Каждый в своём темпе.","inviteIntro":"Челлендж «3 из 7» — Темп","bench":"Жим лёжа","overhead":"Жим стоя","deadlift":"Становая тяга","curl":"Сгибание рук","kg":"кг","weight":"Вес снаряда","optionalWeight":"Необязательно","badWeight":"Введи вес от 0 до 9 999,99 кг. Допустимы две цифры после запятой.","editSets":"Записать или исправить подход","lastSetLogged":"Последний подход","volume":"Объём","maxLoad":"Макс. вес","newSet":"Новый подход","actualReps":"Повторы и вес","weightKg":"Вес, кг","setTarget":"По плану · {goal}","actualHint":"Укажи повторы и общий вес снаряда. Если вес не нужен, оставь поле пустым.","weekRecap":"Итоги недели","weekBefore":"Было","weekNow":"Сейчас","difference":"Разница","volumeNote":"Объём складывается из повторов × кг в каждом подходе с указанным весом.","weekEmpty":"На этой неделе пока нет отметок. Запиши подход или выбери другую неделю.","telegramShare":"Поделиться в Telegram","reviewSummary":"Перед отправкой","includeSets":"Упражнения и вес (до 5)","telegramNote":"В Telegram выбери чат и подтверди отправку. Передаётся только показанный текст и ссылка.","openTelegram":"Открыть Telegram","exerciseTime":"Время","comparedWith":"В сравнении с {period}","noBaseline":"Нет прошлых отметок","reportCopied":"Итоги скопированы","copySelected":"Текст выделен. Скопируй его вручную.","allMoves":"Все","withWeight":"С весом","sameSets":"Одинаково","eachTarget":"По подходам","separateCount":"Одна строка — один подход. Укажи повторы и общий вес в кг. Без веса оставь поле пустым.","customRounds":"Для упражнений с отдельными подходами число кругов не меняет план.","timedTargets":"Укажи длительность каждого подхода в секундах.","previousSet":"В прошлый раз","usePrevious":"Подставить прошлый результат","repeatShort":"Повторить","repeatWorkout":"Повторить тренировку","repeatHelp":"В черновик попадут выполненные подходы за {date}. Отметки останутся в истории.","myRoutines":"Мои планы","sendRoutine":"Поделиться","home":"Дом","gym":"Зал","slotHelp":"Сохрани план выбранного дня ({day}) или открой шаблон для редактирования.","noTemplateDay":"Можно открыть шаблон или вставить план. Для сохранения выбери день с упражнениями.","emptySlot":"Пока нет шаблона","saveHere":"Сохранить сюда","replacePreset":"Заменить шаблон","replaceSlot":"Заменить «{name}»?","replaceHint":"Этот план заменит сохранённый шаблон. Расписание останется прежним.","presetSaved":"Шаблон «{name}» сохранён","replaceDraft":"Если продолжишь, текущие несохранённые правки в плане пропадут.","openInPlan":"Открыть в плане","chooseAfterImport":"Проверь черновик и выбери дни при сохранении","importRoutine":"Вставить план","pasteInstructions":"Вставь ссылку «Темпа» или текст. Каждое упражнение с новой строки, подходы через запятую с пробелом.","pairOrder":"Порядок чисел","kgFirst":"Кг × повторы","repsFirst":"Повторы × кг","countFirst":"Подходы × повторы","tryExample":"Вставить пример","previewRoutine":"Проверить план","fromFriend":"План по ссылке","checkRoutine":"Проверь упражнения, повторы и вес. Расписание изменится только после выбора дней и сохранения.","publicPlanInfo":"Любой со ссылкой увидит названия упражнений, цели и отдых. Профиль и история останутся на устройстве.","badRoutine":"План не распознан. Проверь текст или скопируй ссылку целиком.","lineError":"Проверь строку {n}. До 12 разных упражнений и до 20 подходов на каждое.","pasteLinkInstead":"Вставь ссылку через «План» → «Мои планы» → «Вставить план».","plateShort":"Блины","platesTitle":"Калькулятор блинов","plateTotal":"Общий вес, кг","barWeight":"Гриф, кг","perSide":"На каждую сторону","plateInventory":"Мои блины","pairsHint":"Слева вес одного блина, справа число одинаковых пар от 0 до 12. Укажи, что есть под рукой.","pairCount":"Число пар","newPlate":"Другой вес","removePlate":"Убрать вес","keepPairs":"Запомнить набор","pairsSaved":"Гриф и блины сохранены","plateExact":"Точный вес","nearestBelow":"Ближайший меньший вес","bareBar":"Только гриф","underBar":"Общий вес меньше веса грифа. Проверь оба значения.","badEquipment":"Проверь гриф, вес блинов и число пар. Укажи каждый вес один раз.","enterTotal":"Введи общий вес вместе с грифом.","useWeight":"Подставить вес","planLink":"Ссылка на план","copyPlanLink":"Скопировать ссылку","wd0":"Пн","wd1":"Вт","wd2":"Ср","wd3":"Чт","wd4":"Пт","wd5":"Сб","wd6":"Вс"},"en":{"brand":"Tempo","language":"Language","automatic":"Device language","history":"History","weekShort":"Mon,Tue,Wed,Thu,Fri,Sat,Sun","complete":"Goal met","partial":"In progress","thisMonth":"Month total","todayLink":"Go to today’s workout","settings":"Settings","weeklyPlan":"Weekly plan","sound":"Timer sound","backup":"Backup","storageNote":"Your data stays in this browser. To move it to another device, export a backup and import it there.","export":"Save backup","import":"Import","legacy":"Backups from all Tempo versions are supported.","restoreTitle":"Restore backup?","restoreNote":"This will replace your plan, history and hero. You can save a backup of your current data first.","saveCurrent":"Save current data","replaceData":"Replace data","restTimer":"Rest timer","start":"Start","heroName":"Hero name","save":"Save","howLevels":"How to level up","perSet":"For each set","perDay":"For finishing the day’s plan","streak":"Streak","streakNote":"Finish all rounds on a scheduled workout day to extend your streak. Planned rest days keep it going.","looksAndAwards":"Looks & achievements","levelNote":"Level up to unlock new looks. Tap an achievement to see its goal. Editing a set updates your XP and awards.","gotIt":"Got it","award":"Achievement","done":"Done","closeHistory":"Close history","prevMonth":"Previous month","nextMonth":"Next month","closeSettings":"Close settings","close":"Close","minimizeTimer":"Minimize timer","restDuration":"Rest duration","resetTimer":"Reset timer","heroPlaceholder":"For example, Tempo","removeSet":"Remove set","myHero":"My hero","howGrow":"Leveling up","looks":"Looks","autoLook":"Auto-select","awards":"Achievements","heroLevel":"Hero level","toNextLevel":"To next level","autoHint":"Use the latest unlocked look","today":"Today","progress":"Progress","plan":"Plan","hero":"Hero","timer":"Timer","noScript":"Enable JavaScript to use this tracker.","dayProgress":"Daily progress","undo":"Undo","roundMany":"rounds","logRound":"Log round","workout":"Workout","off":"Day off","keepStreak":"Your streak is safe.","editPlan":"Edit plan","sections":"Sections","tools":"Tools","workoutHistory":"Workout history","weekDays":"Days of the week","roundsDay":"Daily rounds","undoLast":"Undo last action","overall":"Overall daily progress","exercises":"Exercises","repeats":"Your schedule repeats every week","overview":"Week overview","rounds":"Rounds","restSec":"Rest, sec","eachRound":"Each round","order":"Reorder","addMove":"Add exercise","restDay":"Rest day","offNote":"Your streak continues. Your exercises will be here when you switch training back on.","savePlan":"Save plan","schedule":"Schedule","selectDay":"Choose a day to edit","lessRounds":"Fewer rounds","moreRounds":"More rounds","lessRest":"Shorter rest","moreRest":"Longer rest","savedWeek":"Saved schedule for the next seven days.","unsaved":"Unsaved plan","unsavedNote":"Switching days now will discard your changes.","backPlan":"Back to plan","discard":"Discard changes","custom":"Custom exercise","exercise":"Exercise","name":"Name","reps":"Reps","seconds":"Seconds","illustration":"Illustration","eachSet":"Per set","add":"Add","whichDays":"Which days?","allWeek":"All week","weekdays":"Weekdays","movePlaceholder":"e.g. calf raises","setType":"Set type","less":"Decrease","more":"Increase","removeFromPlan":"Remove from plan","week":"Week","month":"Month","year":"Year","records":"Records","allTime":"All time","bestStreak":"Best streak","bestRounds":"Rounds in a day","fullDays":"Daily goals met","currentPeriod":"Current period","bestDay":"Best day","period":"Period","previous":"Previous period","nextPeriod":"Next period","metric":"Metric","dataByDate":"Results by date","startTimer":"Start timer","pause":"Pause","plus15":"+15 s","next":"Up next","skipRest":"Skip rest","planComplete":"Plan complete!","myProgress":"My progress","undoSet":"Undo set","exit":"Exit","minWorkout":"Minimize workout","minKeep":"Minimize and keep progress","sets":"Sets","restart":"Restart","setsN":"set~sets","roundsN":"round~rounds","daysN":"day~days","movesN":"exercise~exercises","repsN":"rep~reps","repetitionsN":"rep~reps","sec":"s","min":"min","hour":"h","push":"Push-ups","abs":"Crunches","squat":"Squats","plank":"Plank","lunge":"Lunges","pull":"Pull-ups","jack":"Jumping jacks","bridge":"Glute bridges","dumbbell":"Dumbbell","stopwatch":"Stopwatch","look_base":"Classic","look_sky":"Wave","look_speed":"Turbo","look_phones":"Rhythm","look_cap":"Captain","look_crown":"Champion","look_cosmos":"Cosmos","award_go":"First step","award_done":"First finish","award_five":"High five","award_mix":"All-rounder","award_chain":"In rhythm","award_hundred":"Triple digits","award_week":"Lucky seven","award_orbit":"In orbit","award_champ":"Champion","goal_go":"Log your first set","goal_done":"Complete a full daily plan","goal_five":"Complete 5 rounds in total","goal_mix":"Try 3 different exercises","goal_chain":"Meet your goal on 3 consecutive training days","goal_hundred":"Log 100 reps in total","goal_week":"Complete 7 training days","goal_orbit":"Complete 50 rounds in total","goal_champ":"Reach your daily goal on 30 days in total","again":"Again","resume":"Resume","return":"Return","timeUp":"Time’s up","repeat":"Repeat","logSet":"Log set","restOver":"Rest complete","confirmSet":"Time’s up. Confirm your set.","mute":"Mute timer","unmute":"Unmute timer","rest":"Rest","finish":"Finish","roundIndex":"Round {n} of {total}","setIndex":"Set {n} of {total}","earnedDay":"+{n} XP today · Level {level}","lastSet":"Last set","setDone":"Set complete","earned":"Earned {date}","outOf":"{n} of {total}","preview":"Preview","level":"Level {n}","xpNext":"{xp} XP to level {n}","tryOn":"Try on · Level {n}","currentLook":"Current look","chooseLook":"Choose look","previewHint":"Preview “{name}” now. It unlocks at level {n}.","nextLook":"Unlock “{name}” at level {n}.","allLooks":"All looks unlocked!","restToday":"Today is a rest day. Your streak continues.","xpExample":"Today’s plan has {sets}. Finish it to earn {xp} XP in total.","readError":"Couldn’t read your history. Existing records are unchanged. Save a copy of new entries in Settings.","saveError":"Couldn’t save changes. Export a backup in Settings before closing.","macNote":"Your history and hero stay on this Mac. Save a backup to transfer them to a browser or another device.","dayPercent":"{n}% complete","yesterday":"Yesterday","setsOf":"{sets} of {qty}","setsLeft":"{sets} of {qty} left","addSet":"Add a set","offTitle":"Today’s plan","great":"Great work!","planDone":"Plan complete","finishRound":"Finish round","allDone":"All rounds complete","rewards":"Rewards","heroAwards":"Hero and achievements","guided":"Guided workout with rest timer","newLevel":"Level {n} unlocked","unlocked":"Unlocked “{name}”","moreAwards":"and {n} more","undone":"Undone","applyTo":"Choose days","invalidRounds":"Enter a whole number of rounds from 1 to 20.","invalidRest":"Enter 0 to 600 whole seconds. Use 0 for no rest.","emptyPlan":"Add an exercise or choose a rest day.","setsDay":"{sets} per day","moveDown":"Move down","moveUp":"Move up","already":"In your plan","moveNote":"The name and picture change everywhere. The amount applies to the selected plan.","repsSet":"Reps per set","secsSet":"Seconds per set","needName":"Enter an exercise name.","duplicate":"That exercise already exists. Select it from the list or choose another name.","badQty":"Enter a whole number from 1 to {max}.","restFor":"{time} rest","noRest":"no rest","pickDay":"Choose at least one day.","defer":"You’ve already logged sets today. Changes for this weekday start next week. Other selected days update now.","todayPlan":"The plan changes today. Logged sets stay as they are. The remaining sets will use the new targets.","weeklyNote":"This schedule repeats weekly. Past workouts stay unchanged.","onlyDay":"{day} only","invalidPlan":"Plan not saved. Check your exercises and set counts. Your logs are unchanged.","tempPlan":"Plan changed for this session","savedDelay":"Plan saved. Today’s sets are unchanged","planSaved":"Plan saved","openDay":"Open workout","openMonth":"View month","openWeek":"View week","thisWeek":"Week total","thisYear":"Year total","showChart":"Show on chart","openRecord":"Open record day","noPlan":"This is a planned rest period.","activeDays":"Active days","restoreCount":"This backup contains {days} of history.","badFile":"Couldn’t read this backup. Choose a JSON file exported from Tempo.","restored":"Plan and history restored","sessionOnly":"Loaded for this session only","newDay":"New day","synced":"Updated in another window","seoTitle":"Tempo — Home Workout Tracker & Rest Timer","seoDescription":"Log sets, plan your week and track personal records. Tempo is a free workout tracker with a rest timer, achievements and offline access. No sign-up needed.","promoTitle":"Train at your own pace","promoLine":"Weekly plan · Timer · Records","share":"Copy app link","shareInfo":"The link opens the app without your data.","copied":"Link copied","appName":"Tempo — Workout Tracker","nativeAbout":"About Tempo","nativeHide":"Hide Tempo","nativeQuit":"Quit Tempo","nativeEdit":"Edit","cut":"Cut","copy":"Copy","paste":"Paste","allText":"Select All","nativeGuided":"Guided Workout","window":"Window","minimize":"Minimize","open":"Open","theme":"Theme","system":"System","light":"Light","dark":"Dark","channelNews":"Challenges and updates on Telegram","channelName":"Tempo on Telegram","challenge":"Challenge","threeOfSeven":"3 in 7","challengeRule":"Log at least one set on three different days in any seven-day window. Rest whenever you like.","look_neon":"Neon","look_newyear":"New Year","neonGift":"Earn both looks","neonEarned":"Both looks unlocked!","neonDays":"Training days","neonDaysDone":"Three days logged. Both looks are yours to keep. Choose one to wear.","challengeStart":"Go to workout","wearLook":"Wear {name}","invite":"Invite a friend","inviteCopy":"Invitation copied","inviteMessage":"Join me for 3 in 7! Let’s each pick an exercise and log a set on three different days in a week, at our own pace.","inviteIntro":"3 in 7 challenge — Tempo","bench":"Bench press","overhead":"Overhead press","deadlift":"Deadlift","curl":"Biceps curl","kg":"kg","weight":"Weight","optionalWeight":"Optional","badWeight":"Enter a weight from 0 to 9,999.99 kg with up to two decimal places.","editSets":"Log or edit a set","lastSetLogged":"Last set","volume":"Volume","maxLoad":"Top weight","newSet":"New set","actualReps":"Reps and weight","weightKg":"Weight, kg","setTarget":"Target · {goal}","actualHint":"Log your reps and the total weight lifted per rep. Leave the weight blank if it does not apply.","weekRecap":"Weekly recap","weekBefore":"Previous","weekNow":"Current","difference":"Change","volumeNote":"Volume adds up reps × kg for each set with a recorded weight.","weekEmpty":"No sets logged this week yet. Log a set or choose another week.","telegramShare":"Share on Telegram","reviewSummary":"Preview message","includeSets":"Include exercises and weights (up to 5)","telegramNote":"Choose a chat and confirm in Telegram. Only the text and link shown here are shared.","openTelegram":"Open Telegram","exerciseTime":"Time","comparedWith":"Compared with {period}","noBaseline":"No previous entries","reportCopied":"Recap copied","copySelected":"Text selected. Copy it manually.","allMoves":"All","withWeight":"Weights","sameSets":"Same for all","eachTarget":"Per set","separateCount":"Each row is one set. Enter reps and total weight in kg. Leave the weight blank if it does not apply.","customRounds":"Exercises with individual sets keep their own set count when you change the rounds.","timedTargets":"Enter seconds for each set.","previousSet":"Last time","usePrevious":"Use previous result","repeatShort":"Repeat","repeatWorkout":"Repeat workout","repeatHelp":"Completed sets from {date} become targets in a new draft. Your log stays intact.","myRoutines":"My plans","sendRoutine":"Share plan","home":"Home","gym":"Gym","slotHelp":"Save your plan for the selected day ({day}) or open a template to edit.","noTemplateDay":"Open a template or paste a plan. Select a workout day to save a template.","emptySlot":"No template yet","saveHere":"Save here","replacePreset":"Replace template","replaceSlot":"Replace “{name}”?","replaceHint":"This plan will replace the saved template. Your schedule will stay the same.","presetSaved":"Saved “{name}”","replaceDraft":"Continuing will discard your current unsaved plan edits.","openInPlan":"Open in planner","chooseAfterImport":"Review the draft and choose days when saving","importRoutine":"Paste a plan","pasteInstructions":"Paste a Tempo link or text. Use one exercise per line and separate sets with a comma and a space.","pairOrder":"Number order","kgFirst":"kg × reps","repsFirst":"Reps × kg","countFirst":"Sets × reps","tryExample":"Insert example","previewRoutine":"Review plan","fromFriend":"Shared plan","checkRoutine":"Check the exercises, reps and weights. Your schedule changes only after you select days and save.","publicPlanInfo":"Anyone with the link can see exercise names, targets and rest time. Your profile and log stay on your device.","badRoutine":"Couldn’t read this plan. Check the text or copy the full link.","lineError":"Check line {n}. Use up to 12 different exercises with up to 20 sets each.","pasteLinkInstead":"Paste the link in Plan → My plans → Paste a plan.","plateShort":"Plates","platesTitle":"Plate calculator","plateTotal":"Total weight, kg","barWeight":"Bar, kg","perSide":"On each side","plateInventory":"My plates","pairsHint":"Enter a single plate’s weight on the left and the number of matching pairs on the right, from 0 to 12.","pairCount":"Number of pairs","newPlate":"Add weight","removePlate":"Remove weight","keepPairs":"Save equipment","pairsSaved":"Bar and plates saved","plateExact":"Exact weight","nearestBelow":"Closest lighter weight","bareBar":"Bar only","underBar":"Total weight is less than the bar. Check both numbers.","badEquipment":"Check the bar, plate weights and pair counts. List each weight once.","enterTotal":"Enter total weight including the bar.","useWeight":"Use weight","planLink":"Plan link","copyPlanLink":"Copy plan link","wd0":"Mon","wd1":"Tue","wd2":"Wed","wd3":"Thu","wd4":"Fri","wd5":"Sat","wd6":"Sun"},"de":{"brand":"Tempo","language":"Sprache","automatic":"Gerätesprache","history":"Verlauf","weekShort":"Mo,Di,Mi,Do,Fr,Sa,So","complete":"Ziel erreicht","partial":"Teilweise","thisMonth":"Im Monat","todayLink":"Zum heutigen Training","settings":"Einstellungen","weeklyPlan":"Wochenplan","sound":"Timer-Ton","backup":"Datensicherung","storageNote":"Deine Daten bleiben in diesem Browser. Für den Gerätewechsel exportiere eine Sicherung und importiere sie auf dem neuen Gerät.","export":"Sichern","import":"Importieren","legacy":"Sicherungen aus allen Tempo-Versionen sind kompatibel.","restoreTitle":"Daten laden?","restoreNote":"Der Import ersetzt deinen Plan, deinen Verlauf und deine Figur. Du kannst vorher eine Sicherung erstellen.","saveCurrent":"Aktuelle Daten sichern","replaceData":"Daten ersetzen","restTimer":"Pausentimer","start":"Start","heroName":"Name der Figur","save":"Speichern","howLevels":"So steigst du auf","perSet":"Pro Satz","perDay":"Für den ganzen Tagesplan","streak":"Serie","streakNote":"Schließe an jedem Trainingstag alle Runden ab, um deine Serie zu verlängern. Geplante Ruhetage unterbrechen sie nicht.","looksAndAwards":"Outfits und Erfolge","levelNote":"Mit höheren Leveln schaltest du Outfits frei. Tippe auf einen Erfolg, um das Ziel zu sehen. Bei Korrekturen werden XP und Erfolge neu berechnet.","gotIt":"Verstanden","award":"Erfolg","done":"Fertig","closeHistory":"Verlauf schließen","prevMonth":"Vorheriger Monat","nextMonth":"Nächster Monat","closeSettings":"Einstellungen schließen","close":"Schließen","minimizeTimer":"Timer minimieren","restDuration":"Pausenlänge","resetTimer":"Timer zurücksetzen","heroPlaceholder":"Zum Beispiel Tempo","removeSet":"Satz entfernen","myHero":"Meine Figur","howGrow":"Level-Info","looks":"Outfits","autoLook":"Automatisch","awards":"Erfolge","heroLevel":"Level der Figur","toNextLevel":"Bis zum nächsten Level","autoHint":"Neuestes freigeschaltetes Outfit tragen","today":"Heute","progress":"Fortschritt","plan":"Plan","hero":"Figur","timer":"Timer","noScript":"Aktiviere JavaScript in deinem Browser, um den Tracker zu nutzen.","dayProgress":"Tagesfortschritt","undo":"Zurück","roundMany":"Runden","logRound":"Runde zählen","workout":"Training","off":"Ruhetag","keepStreak":"Deine Serie bleibt erhalten.","editPlan":"Plan ändern","sections":"Bereiche","tools":"Werkzeuge","workoutHistory":"Trainingsverlauf","weekDays":"Wochentage","roundsDay":"Runden pro Tag","undoLast":"Letzte Aktion rückgängig machen","overall":"Gesamter Tagesfortschritt","exercises":"Übungen","repeats":"Dein Plan wiederholt sich wöchentlich","overview":"Wochenübersicht","rounds":"Runden","restSec":"Pause, Sek.","eachRound":"Pro Runde","order":"Sortieren","addMove":"Übung hinzufügen","restDay":"Ruhetag","offNote":"Deine Serie bleibt erhalten. Wenn du das Training wieder einschaltest, sind deine Übungen noch da.","savePlan":"Plan speichern","schedule":"Zeitplan","selectDay":"Tag zum Bearbeiten auswählen","lessRounds":"Weniger Runden","moreRounds":"Mehr Runden","lessRest":"Pause verkürzen","moreRest":"Pause verlängern","savedWeek":"Gespeicherter Plan für die nächsten sieben Tage.","unsaved":"Nicht gespeichert","unsavedNote":"Beim Wechsel zu einem anderen Tag gehen deine Änderungen verloren.","backPlan":"Zurück zum Plan","discard":"Änderungen verwerfen","custom":"Eigene Übung","exercise":"Übung","name":"Name","reps":"Wiederholungen","seconds":"Sekunden","illustration":"Illustration","eachSet":"Pro Satz","add":"Hinzufügen","whichDays":"Welche Tage?","allWeek":"Alle Tage","weekdays":"Mo–Fr","movePlaceholder":"Z. B. Wadenheben","setType":"Art des Satzes","less":"Verringern","more":"Erhöhen","removeFromPlan":"Aus dem Plan entfernen","week":"Woche","month":"Monat","year":"Jahr","records":"Rekorde","allTime":"Insgesamt","bestStreak":"Längste Serie","bestRounds":"Runden am Tag","fullDays":"Tagesziele erreicht","currentPeriod":"Aktuell","bestDay":"Bester Tag","period":"Zeitraum","previous":"Vorheriger Zeitraum","nextPeriod":"Nächster Zeitraum","metric":"Messwert","dataByDate":"Werte nach Datum","startTimer":"Timer starten","pause":"Pause","plus15":"+15 s","next":"Als Nächstes","skipRest":"Pause überspringen","planComplete":"Ziel erreicht!","myProgress":"Mein Fortschritt","undoSet":"Satz zurücknehmen","exit":"Beenden","minWorkout":"Training minimieren","minKeep":"Minimieren und Fortschritt behalten","sets":"Sätze","restart":"Neu starten","setsN":"Satz~Sätze","roundsN":"Runde~Runden","daysN":"Tag~Tage","movesN":"Übung~Übungen","repsN":"Wdh.~Wdh.","repetitionsN":"Wiederholung~Wiederholungen","sec":"s","min":"min","hour":"h","push":"Liegestütze","abs":"Crunches","squat":"Kniebeugen","plank":"Unterarmstütz","lunge":"Ausfallschritte","pull":"Klimmzüge","jack":"Hampelmänner","bridge":"Beckenheben","dumbbell":"Hantel","stopwatch":"Stoppuhr","look_base":"Klassik","look_sky":"Welle","look_speed":"Turbo","look_phones":"Beat","look_cap":"Kapitän","look_crown":"Champion","look_cosmos":"Kosmos","award_go":"Los geht’s","award_done":"Erstes Ziel","award_five":"High Five","award_mix":"Allrounder","award_chain":"Im Takt","award_hundred":"Hunderter","award_week":"Glückszahl 7","award_orbit":"Im Orbit","award_champ":"Champion","goal_go":"Trage deinen ersten Satz ein","goal_done":"Schließe einen ganzen Tagesplan ab","goal_five":"Schließe insgesamt 5 Runden ab","goal_mix":"Probiere 3 verschiedene Übungen aus","goal_chain":"Erreiche dein Ziel an 3 Trainingstagen in Folge","goal_hundred":"Schaffe insgesamt 100 Wiederholungen","goal_week":"Schließe 7 Trainingstage ab","goal_orbit":"Schließe insgesamt 50 Runden ab","goal_champ":"Erreiche an insgesamt 30 Tagen dein Tagesziel","again":"Erneut","resume":"Fortsetzen","return":"Zurück","timeUp":"Zeit ist um","repeat":"Wiederholen","logSet":"Satz zählen","restOver":"Pause vorbei","confirmSet":"Zeit ist um. Bestätige deinen Satz.","mute":"Timer stummschalten","unmute":"Timer-Ton einschalten","rest":"Pause","finish":"Ziel","roundIndex":"Runde {n} von {total}","setIndex":"Satz {n} von {total}","earnedDay":"+{n} XP heute · Level {level}","lastSet":"Letzter Satz","setDone":"Satz geschafft","earned":"Erreicht am {date}","outOf":"{n} von {total}","preview":"Vorschau","level":"Level {n}","xpNext":"{xp} XP bis Level {n}","tryOn":"Anprobieren · Ab Level {n}","currentLook":"Aktuelles Outfit","chooseLook":"Outfit wählen","previewHint":"Du probierst „{name}“ an. Ab Level {n} verfügbar.","nextLook":"„{name}“ wird auf Level {n} freigeschaltet.","allLooks":"Alle Outfits freigeschaltet!","restToday":"Heute ist Ruhetag. Deine Serie bleibt erhalten.","xpExample":"Für heute sind {sets} geplant. Insgesamt kannst du {xp} XP verdienen.","readError":"Verlauf nicht lesbar. Vorhandene Einträge bleiben unverändert. Sichere neue Daten über die Einstellungen.","saveError":"Änderungen nicht gespeichert. Sichere die Daten vor dem Schließen über die Einstellungen.","macNote":"Dein Verlauf und deine Figur bleiben auf diesem Mac. Über eine Sicherung kannst du sie in einen Browser oder auf ein anderes Gerät übertragen.","dayPercent":"{n} % geschafft","yesterday":"Gestern","setsOf":"{sets} à {qty}","setsLeft":"Noch {sets} à {qty}","addSet":"Satz hinzufügen","offTitle":"Heute geplant","great":"Gut gemacht!","planDone":"Ziel erreicht","finishRound":"Abschließen","allDone":"Alle Runden geschafft","rewards":"Erfolge","heroAwards":"Figur und Erfolge","guided":"Geführtes Training mit Pausentimer","newLevel":"Level {n} erreicht","unlocked":"Erfolg „{name}“","moreAwards":"und {n} weitere","undone":"Rückgängig gemacht","applyTo":"Tage wählen","invalidRounds":"Gib eine ganze Rundenzahl von 1 bis 20 ein.","invalidRest":"Gib 0 bis 600 Sekunden als ganze Zahl ein. Wähle 0 für ein Training ohne Pause.","emptyPlan":"Füge eine Übung hinzu oder wähle einen Ruhetag.","setsDay":"{sets} pro Tag","moveDown":"Nach unten","moveUp":"Nach oben","already":"Bereits im Plan","moveNote":"Name und Bild ändern sich für alle Tage. Die Anzahl gilt für den gewählten Plan.","repsSet":"Wdh. pro Satz","secsSet":"Sekunden pro Satz","needName":"Gib einen Übungsnamen ein.","duplicate":"Die Übung existiert bereits. Wähle sie in der Liste oder ändere den Namen.","badQty":"Gib eine ganze Zahl von 1 bis {max} ein.","restFor":"{time} Pause","noRest":"ohne Pause","pickDay":"Wähle mindestens einen Tag.","defer":"Du hast heute bereits Sätze erfasst. Für diesen Wochentag gilt die Änderung ab nächster Woche, für die anderen ab sofort.","todayPlan":"Der Plan gilt ab heute. Erfasste Sätze bleiben erhalten. Für die übrigen Sätze gelten die neuen Ziele.","weeklyNote":"Dieser Plan wiederholt sich wöchentlich. Vergangene Trainings bleiben erhalten.","onlyDay":"Nur {day}","invalidPlan":"Plan nicht gespeichert. Prüfe Übungen und Sätze. Deine Einträge bleiben erhalten.","tempPlan":"Plan für diese Sitzung geändert","savedDelay":"Plan gespeichert. Heutige Einträge bleiben erhalten","planSaved":"Plan gespeichert","openDay":"Training öffnen","openMonth":"Monat anzeigen","openWeek":"Woche anzeigen","thisWeek":"Pro Woche","thisYear":"Im Jahr","showChart":"Im Diagramm zeigen","openRecord":"Rekordtag öffnen","noPlan":"In diesem Zeitraum ist Erholung geplant.","activeDays":"Aktive Tage","restoreCount":"Die Sicherung enthält Einträge für {days}.","badFile":"Sicherung nicht lesbar. Wähle eine aus Tempo exportierte JSON-Datei.","restored":"Plan und Verlauf wiederhergestellt","sessionOnly":"Nur für diese Sitzung geladen","newDay":"Neuer Tag","synced":"In anderem Fenster aktualisiert","seoTitle":"Tempo – Trainingsplan und Pausentimer für zu Hause","seoDescription":"Plane dein Training, erfasse Sätze und verfolge deine Bestleistungen. Tempo bietet Pausentimer und Erfolge, auch offline. Kostenlos und ohne Anmeldung.","promoTitle":"Dein Training, dein Tempo","promoLine":"Wochenplan · Timer · Rekorde","share":"Link kopieren","shareInfo":"Der Link öffnet die App ohne deine Daten.","copied":"Link kopiert","appName":"Tempo – Trainingstagebuch","nativeAbout":"Über Tempo","nativeHide":"Tempo ausblenden","nativeQuit":"Tempo beenden","nativeEdit":"Bearbeiten","cut":"Ausschneiden","copy":"Kopieren","paste":"Einsetzen","allText":"Alles auswählen","nativeGuided":"Geführtes Training","window":"Fenster","minimize":"Minimieren","open":"Öffnen","theme":"Design","system":"System","light":"Hell","dark":"Dunkel","channelNews":"Challenges und News auf Telegram","channelName":"Tempo auf Telegram","challenge":"Challenge","threeOfSeven":"3 aus 7","challengeRule":"Trage in sieben Tagen an drei verschiedenen Tagen mindestens einen Satz ein. Die Ruhetage wählst du selbst.","look_neon":"Neon","look_newyear":"Neujahr","neonGift":"Zwei Outfits als Belohnung","neonEarned":"Beide Outfits freigeschaltet!","neonDays":"Trainingstage","neonDaysDone":"Drei Tage geschafft. Beide Outfits bleiben in deiner Sammlung. Wähle eins aus.","challengeStart":"Zum Training","wearLook":"{name} anziehen","invite":"Einladen","inviteCopy":"Einladung kopiert","inviteMessage":"Mach mit bei 3 aus 7! Wir wählen je eine Übung und tragen an drei Tagen in einer Woche einen Satz ein. Jeder im eigenen Tempo.","inviteIntro":"3 aus 7 – Tempo","bench":"Bankdrücken","overhead":"Schulterdrücken","deadlift":"Kreuzheben","curl":"Bizepscurls","kg":"kg","weight":"Gewicht","optionalWeight":"Optional","badWeight":"Gib ein Gewicht von 0 bis 9.999,99 kg mit höchstens zwei Nachkommastellen ein.","editSets":"Satz eintragen oder ändern","lastSetLogged":"Letzter Satz","volume":"Volumen","maxLoad":"Höchstgewicht","newSet":"Neuer Satz","actualReps":"Wdh. und Gewicht","weightKg":"Gewicht, kg","setTarget":"Ziel · {goal}","actualHint":"Trage die Wiederholungen und das Gesamtgewicht ein. Lass das Gewicht bei Bedarf leer.","weekRecap":"Wochenbilanz","weekBefore":"Vorher","weekNow":"Jetzt","difference":"Differenz","volumeNote":"Das Volumen ist die Summe aus Wiederholungen × kg aller Sätze mit Gewicht.","weekEmpty":"Diese Woche gibt es noch keine Einträge. Trage einen Satz ein oder wähle eine andere Woche.","telegramShare":"Auf Telegram teilen","reviewSummary":"Nachricht prüfen","includeSets":"Übungen und Gewichte (bis zu 5)","telegramNote":"Wähle in Telegram einen Chat und bestätige. Nur der angezeigte Text und Link werden geteilt.","openTelegram":"Telegram öffnen","exerciseTime":"Zeit","comparedWith":"Vergleich mit {period}","noBaseline":"Keine früheren Einträge","reportCopied":"Bilanz kopiert","copySelected":"Text markiert. Kopiere ihn manuell.","allMoves":"Alle","withWeight":"Mit Gewicht","sameSets":"Einheitlich","eachTarget":"Pro Satz","separateCount":"Jede Zeile ist ein Satz. Gib Wiederholungen und Gesamtgewicht in kg ein. Ohne Gewicht bleibt das Feld leer.","customRounds":"Die Rundenzahl ändert die Anzahl der einzeln geplanten Sätze nicht.","timedTargets":"Gib für jeden Satz die Dauer in Sekunden ein.","previousSet":"Letztes Mal","usePrevious":"Letzten Wert einsetzen","repeatShort":"Wiederholen","repeatWorkout":"Training wiederholen","repeatHelp":"Die Sätze vom {date} werden Ziele im Entwurf. Der Verlauf bleibt erhalten.","myRoutines":"Meine Pläne","sendRoutine":"Plan teilen","home":"Zuhause","gym":"Studio","slotHelp":"Speichere den Plan für den ausgewählten Tag ({day}) oder bearbeite eine Vorlage.","noTemplateDay":"Öffne eine Vorlage oder füge einen Plan ein. Zum Speichern wähle einen Trainingstag.","emptySlot":"Noch keine Vorlage","saveHere":"Hier speichern","replacePreset":"Vorlage ersetzen","replaceSlot":"„{name}“ ersetzen?","replaceHint":"Dieser Plan ersetzt die Vorlage. Dein Zeitplan bleibt gleich.","presetSaved":"„{name}“ gespeichert","replaceDraft":"Wenn du fortfährst, gehen ungespeicherte Änderungen am Plan verloren.","openInPlan":"Im Plan öffnen","chooseAfterImport":"Prüfe den Entwurf und wähle beim Speichern die Tage","importRoutine":"Plan einfügen","pasteInstructions":"Füge einen Tempo-Link oder Text ein. Eine Übung pro Zeile. Trenne Sätze mit Komma und Leerzeichen.","pairOrder":"Reihenfolge","kgFirst":"kg × Wdh.","repsFirst":"Wdh. × kg","countFirst":"Sätze × Wdh.","tryExample":"Beispiel einfügen","previewRoutine":"Plan prüfen","fromFriend":"Geteilter Plan","checkRoutine":"Prüfe Übungen, Wiederholungen und Gewichte. Der Zeitplan ändert sich erst nach der Tagesauswahl und dem Speichern.","publicPlanInfo":"Wer den Link hat, sieht Übungsnamen, Ziele und Pausen. Profil und Verlauf bleiben auf deinem Gerät.","badRoutine":"Plan nicht erkannt. Prüfe den Text oder kopiere den ganzen Link.","lineError":"Prüfe Zeile {n}. Bis zu 12 verschiedene Übungen mit jeweils bis zu 20 Sätzen.","pasteLinkInstead":"Füge den Link unter Plan → Meine Pläne → Plan einfügen ein.","plateShort":"Scheiben","platesTitle":"Scheibenrechner","plateTotal":"Gesamtgewicht, kg","barWeight":"Stange, kg","perSide":"Pro Seite","plateInventory":"Meine Scheiben","pairsHint":"Links steht das Gewicht einer Scheibe, rechts die Anzahl der vorhandenen Paare von 0 bis 12.","pairCount":"Anzahl der Paare","newPlate":"Gewicht ergänzen","removePlate":"Gewicht entfernen","keepPairs":"Ausrüstung speichern","pairsSaved":"Stange und Scheiben gespeichert","plateExact":"Genaues Gewicht","nearestBelow":"Nächstes leichteres Gewicht","bareBar":"Nur die Stange","underBar":"Gesamtgewicht kleiner als das der Stange. Prüfe beide Werte.","badEquipment":"Prüfe Stange, Scheibengewichte und Paare. Gib jedes Gewicht nur einmal an.","enterTotal":"Gib das Gesamtgewicht mit Stange ein.","useWeight":"Gewicht übernehmen","planLink":"Link zum Plan","copyPlanLink":"Link kopieren","wd0":"Mo","wd1":"Di","wd2":"Mi","wd3":"Do","wd4":"Fr","wd5":"Sa","wd6":"So"},"es":{"brand":"Tempo","language":"Idioma","automatic":"Idioma del dispositivo","history":"Historial","weekShort":"Lun,Mar,Mié,Jue,Vie,Sáb,Dom","complete":"Meta cumplida","partial":"Parcial","thisMonth":"Este mes","todayLink":"Entrenamiento de hoy","settings":"Ajustes","weeklyPlan":"Plan semanal","sound":"Sonido del temporizador","backup":"Copia de seguridad","storageNote":"Tus datos se guardan en este navegador. Para pasarlos a otro dispositivo, exporta una copia e impórtala allí.","export":"Guardar copia","import":"Importar","legacy":"Acepta copias de todas las versiones de Tempo.","restoreTitle":"¿Restaurar copia?","restoreNote":"La copia sustituirá tu plan, historial y personaje. Primero puedes guardar tus datos actuales.","saveCurrent":"Guardar datos actuales","replaceData":"Reemplazar datos","restTimer":"Temporizador de descanso","start":"Iniciar","heroName":"Nombre del personaje","save":"Guardar","howLevels":"Cómo subir de nivel","perSet":"Por cada serie","perDay":"Por completar el plan del día","streak":"Racha","streakNote":"Completa todas las rondas en los días de entrenamiento para alargar tu racha. Los descansos programados la mantienen.","looksAndAwards":"Estilos y logros","levelNote":"Sube de nivel para desbloquear estilos. Toca un logro para ver su objetivo. Si corriges una serie, se actualizan los XP y los logros.","gotIt":"Entendido","award":"Logro","done":"Listo","closeHistory":"Cerrar historial","prevMonth":"Mes anterior","nextMonth":"Mes siguiente","closeSettings":"Cerrar ajustes","close":"Cerrar","minimizeTimer":"Minimizar temporizador","restDuration":"Tiempo de descanso","resetTimer":"Reiniciar temporizador","heroPlaceholder":"Por ejemplo, Tempo","removeSet":"Eliminar serie","myHero":"Mi personaje","howGrow":"Subir de nivel","looks":"Estilos","autoLook":"Automático","awards":"Logros","heroLevel":"Nivel del personaje","toNextLevel":"Hasta el siguiente nivel","autoHint":"Usar el último estilo desbloqueado","today":"Hoy","progress":"Progreso","plan":"Plan","hero":"Héroe","timer":"Temporizador","noScript":"Activa JavaScript en tu navegador para usar la aplicación.","dayProgress":"Progreso de hoy","undo":"Deshacer","roundMany":"rondas","logRound":"Anotar ronda","workout":"Entrenar","off":"Descanso","keepStreak":"Tu racha se mantiene.","editPlan":"Editar plan","sections":"Secciones","tools":"Herramientas","workoutHistory":"Historial de entrenamientos","weekDays":"Días de la semana","roundsDay":"Rondas del día","undoLast":"Deshacer la última acción","overall":"Progreso total del día","exercises":"Ejercicios","repeats":"El plan se repite cada semana","overview":"Vista semanal","rounds":"Rondas","restSec":"Pausa, s","eachRound":"En cada ronda","order":"Reordenar","addMove":"Añadir ejercicio","restDay":"Día de descanso","offNote":"Conservas tu racha. Tus ejercicios seguirán aquí si reactivas el entrenamiento.","savePlan":"Guardar plan","schedule":"Horario","selectDay":"Elegir un día para editar","lessRounds":"Menos rondas","moreRounds":"Más rondas","lessRest":"Acortar el descanso","moreRest":"Alargar el descanso","savedWeek":"Plan guardado para los próximos siete días.","unsaved":"Plan sin guardar","unsavedNote":"Si cambias de día ahora, perderás los cambios.","backPlan":"Volver al plan","discard":"Descartar cambios","custom":"Ejercicio propio","exercise":"Ejercicio","name":"Nombre","reps":"Repeticiones","seconds":"Segundos","illustration":"Ilustración","eachSet":"Por serie","add":"Añadir","whichDays":"¿Qué días?","allWeek":"Toda la semana","weekdays":"Lun–Vie","movePlaceholder":"Ej. elevación de talones","setType":"Tipo de serie","less":"Reducir","more":"Aumentar","removeFromPlan":"Quitar del plan","week":"Semana","month":"Mes","year":"Año","records":"Récords","allTime":"Histórico","bestStreak":"Mejor racha","bestRounds":"Rondas en un día","fullDays":"Metas cumplidas","currentPeriod":"Periodo actual","bestDay":"Mejor día","period":"Periodo","previous":"Periodo anterior","nextPeriod":"Periodo siguiente","metric":"Métrica","dataByDate":"Resultados por fecha","startTimer":"Iniciar temporizador","pause":"Pausa","plus15":"+15 s","next":"Siguiente","skipRest":"Saltar descanso","planComplete":"¡Plan completado!","myProgress":"Mi progreso","undoSet":"Deshacer serie","exit":"Salir","minWorkout":"Minimizar entrenamiento","minKeep":"Minimizar y guardar el progreso","sets":"Series","restart":"Reiniciar","setsN":"serie~series","roundsN":"ronda~rondas","daysN":"día~días","movesN":"ejercicio~ejercicios","repsN":"rep.~reps.","repetitionsN":"repetición~repeticiones","sec":"s","min":"min","hour":"h","push":"Flexiones","abs":"Abdominales","squat":"Sentadillas","plank":"Plancha","lunge":"Zancadas","pull":"Dominadas","jack":"Saltos de tijera","bridge":"Puente de glúteos","dumbbell":"Mancuerna","stopwatch":"Cronómetro","look_base":"Clásico","look_sky":"Ola","look_speed":"Turbo","look_phones":"Ritmo","look_cap":"Capitán","look_crown":"Campeón","look_cosmos":"Cosmos","award_go":"Primer paso","award_done":"Primera meta","award_five":"Choca esos cinco","award_mix":"Todoterreno","award_chain":"A buen ritmo","award_hundred":"Un centenar","award_week":"Siete días","award_orbit":"En órbita","award_champ":"Campeón","goal_go":"Registra tu primera serie","goal_done":"Completa el plan de un día","goal_five":"Completa 5 rondas en total","goal_mix":"Prueba 3 ejercicios diferentes","goal_chain":"Cumple tu meta 3 días de entrenamiento seguidos","goal_hundred":"Haz 100 repeticiones en total","goal_week":"Completa 7 días de entrenamiento","goal_orbit":"Completa 50 rondas en total","goal_champ":"Cumple tu meta diaria 30 veces","again":"Otra vez","resume":"Continuar","return":"Volver","timeUp":"Se acabó el tiempo","repeat":"Repetir","logSet":"Registrar serie","restOver":"Fin del descanso","confirmSet":"Se acabó el tiempo. Confirma la serie.","mute":"Silenciar temporizador","unmute":"Activar sonido del temporizador","rest":"Pausa","finish":"Fin","roundIndex":"Ronda {n} de {total}","setIndex":"Serie {n} de {total}","earnedDay":"+{n} XP hoy · Nivel {level}","lastSet":"Última serie","setDone":"Serie completada","earned":"Logrado el {date}","outOf":"{n} de {total}","preview":"Vista previa","level":"Nivel {n}","xpNext":"{xp} XP para el nivel {n}","tryOn":"Probar · Nivel {n}","currentLook":"Estilo actual","chooseLook":"Elegir estilo","previewHint":"Estás probando «{name}». Se desbloquea en el nivel {n}.","nextLook":"El estilo «{name}» se desbloquea en el nivel {n}.","allLooks":"¡Todos los estilos desbloqueados!","restToday":"Hoy toca descansar. Tu racha se mantiene.","xpExample":"Hoy tienes {sets}. Completa el plan para ganar {xp} XP en total.","readError":"No se pudo leer el historial. Los registros anteriores siguen intactos. Guarda una copia de los nuevos en Ajustes.","saveError":"No se guardaron los cambios. Exporta una copia en Ajustes antes de cerrar.","macNote":"Tu historial y tu personaje se guardan en este Mac. Guarda una copia para pasarlos al navegador o a otro dispositivo.","dayPercent":"{n} % completado","yesterday":"Ayer","setsOf":"{sets} de {qty}","setsLeft":"Quedan {sets} de {qty}","addSet":"Añadir serie","offTitle":"Plan de hoy","great":"¡Muy bien!","planDone":"Meta cumplida","finishRound":"Cerrar ronda","allDone":"Todas las rondas listas","rewards":"Premios","heroAwards":"Personaje y logros","guided":"Entrenamiento guiado con temporizador de descanso","newLevel":"Nivel {n} desbloqueado","unlocked":"Logro «{name}»","moreAwards":"y {n} más","undone":"Acción deshecha","applyTo":"Elegir días","invalidRounds":"Introduce un número entero de rondas entre 1 y 20.","invalidRest":"Introduce entre 0 y 600 segundos sin decimales. Usa 0 para entrenar sin pausas.","emptyPlan":"Añade un ejercicio o elige un día de descanso.","setsDay":"{sets} al día","moveDown":"Bajar","moveUp":"Subir","already":"Ya en tu plan","moveNote":"El nombre y la imagen se actualizan en todos los días. La cantidad se aplica al plan seleccionado.","repsSet":"Reps. por serie","secsSet":"Segundos por serie","needName":"Escribe un nombre para el ejercicio.","duplicate":"Ese ejercicio ya existe. Elígelo en la lista o cambia el nombre.","badQty":"Escribe un número entero del 1 al {max}.","restFor":"{time} de descanso","noRest":"sin descansos","pickDay":"Elige al menos un día.","defer":"Ya has anotado series hoy. Para este día los cambios se aplicarán la próxima semana. Los demás días seleccionados se actualizan ahora.","todayPlan":"El plan cambia desde hoy. Se conservan las series completadas. Las que faltan usarán los nuevos objetivos.","weeklyNote":"El plan se repite cada semana. Los entrenamientos anteriores se mantienen.","onlyDay":"Solo {day}","invalidPlan":"No se guardó el plan. Revisa los ejercicios y las series. Tus registros siguen intactos.","tempPlan":"Plan modificado para esta sesión","savedDelay":"Plan guardado. Se mantienen los registros de hoy","planSaved":"Plan guardado","openDay":"Abrir entrenamiento","openMonth":"Ver mes","openWeek":"Ver semana","thisWeek":"Semana","thisYear":"Año","showChart":"Mostrar en el gráfico","openRecord":"Ver día del récord","noPlan":"Hay descanso programado para este periodo.","activeDays":"Días activos","restoreCount":"La copia contiene {days} de actividad.","badFile":"No se pudo leer la copia. Elige un archivo JSON exportado desde Tempo.","restored":"Plan e historial restaurados","sessionOnly":"Datos cargados para esta sesión","newDay":"Nuevo día","synced":"Actualizado en otra ventana","seoTitle":"Tempo — Registro de entrenamientos en casa","seoDescription":"Planifica la semana, registra tus series y sigue tus récords. Tempo incluye temporizador de descanso y logros. Gratis, sin registro y sin conexión.","promoTitle":"Entrena a tu ritmo","promoLine":"Plan semanal · Tiempo · Récords","share":"Copiar enlace","shareInfo":"El enlace abre la aplicación sin tus datos.","copied":"Enlace copiado","appName":"Tempo — Diario de entrenamiento","nativeAbout":"Acerca de Tempo","nativeHide":"Ocultar Tempo","nativeQuit":"Salir de Tempo","nativeEdit":"Edición","cut":"Cortar","copy":"Copiar","paste":"Pegar","allText":"Seleccionar todo","nativeGuided":"Entrenamiento guiado","window":"Ventana","minimize":"Minimizar","open":"Abrir","theme":"Tema","system":"Sistema","light":"Claro","dark":"Oscuro","channelNews":"Retos y novedades en Telegram","channelName":"Tempo en Telegram","challenge":"Reto","threeOfSeven":"3 de 7","challengeRule":"Registra al menos una serie en tres días distintos de un periodo de siete días. Elige cuándo descansar.","look_neon":"Neón","look_newyear":"Año Nuevo","neonGift":"Gana dos estilos","neonEarned":"¡Dos estilos desbloqueados!","neonDays":"Días de entrenamiento","neonDaysDone":"Has completado tres días. Los dos estilos se quedan en tu colección. Elige uno.","challengeStart":"Ir al entrenamiento","wearLook":"Usar {name}","invite":"Invitar a alguien","inviteCopy":"Invitación copiada","inviteMessage":"¿Hacemos el reto 3 de 7? Elige un ejercicio y registra una serie tres días de la semana, a tu ritmo.","inviteIntro":"Reto 3 de 7 — Tempo","bench":"Press de banca","overhead":"Press militar","deadlift":"Peso muerto","curl":"Curl de bíceps","kg":"kg","weight":"Peso total","optionalWeight":"Opcional","badWeight":"Introduce un peso de 0 a 9999,99 kg con dos decimales como máximo.","editSets":"Registrar o editar una serie","lastSetLogged":"Última serie","volume":"Volumen","maxLoad":"Peso máximo","newSet":"Nueva serie","actualReps":"Repeticiones y peso","weightKg":"Peso, kg","setTarget":"Objetivo · {goal}","actualHint":"Anota las repeticiones y el peso total. Si no usas peso, deja el campo vacío.","weekRecap":"Resumen semanal","weekBefore":"Antes","weekNow":"Ahora","difference":"Cambio","volumeNote":"El volumen suma las repeticiones × kg de cada serie con peso registrado.","weekEmpty":"No hay series esta semana. Registra una o elige otra semana.","telegramShare":"Compartir en Telegram","reviewSummary":"Revisar el mensaje","includeSets":"Ejercicios y pesos (hasta 5)","telegramNote":"Elige un chat y confirma el envío en Telegram. Solo se comparten el texto y el enlace que ves aquí.","openTelegram":"Abrir Telegram","exerciseTime":"Tiempo","comparedWith":"Comparado con {period}","noBaseline":"Sin registros anteriores","reportCopied":"Resumen copiado","copySelected":"Texto seleccionado. Cópialo manualmente.","allMoves":"Todos","withWeight":"Con peso","sameSets":"Iguales","eachTarget":"Por serie","separateCount":"Cada fila es una serie. Indica las repeticiones y el peso total en kg. Si no usas peso, déjalo en blanco.","customRounds":"Cambiar las rondas no modifica el número de series configuradas por separado.","timedTargets":"Indica los segundos de cada serie.","previousSet":"La vez pasada","usePrevious":"Usar el resultado anterior","repeatShort":"Repetir","repeatWorkout":"Repetir entrenamiento","repeatHelp":"Las series del {date} serán objetivos del borrador. Tu historial se conserva.","myRoutines":"Mis planes","sendRoutine":"Compartir","home":"Casa","gym":"Gimnasio","slotHelp":"Guarda el plan del día elegido ({day}) o abre una plantilla para editarla.","noTemplateDay":"Abre una plantilla o pega un plan. Elige un día de entrenamiento para guardar una plantilla.","emptySlot":"Sin plantilla","saveHere":"Guardar aquí","replacePreset":"Reemplazar plantilla","replaceSlot":"¿Reemplazar «{name}»?","replaceHint":"Este plan reemplazará la plantilla guardada. Tu calendario seguirá igual.","presetSaved":"«{name}» guardado","replaceDraft":"Si continúas, se perderán los cambios del plan que no guardaste.","openInPlan":"Abrir en el plan","chooseAfterImport":"Revisa el borrador y elige los días al guardar","importRoutine":"Pegar un plan","pasteInstructions":"Pega un enlace de Tempo o texto. Un ejercicio por línea. Separa las series con una coma y un espacio.","pairOrder":"Orden de números","kgFirst":"kg × repeticiones","repsFirst":"Repeticiones × kg","countFirst":"Series × repeticiones","tryExample":"Insertar ejemplo","previewRoutine":"Revisar plan","fromFriend":"Plan compartido","checkRoutine":"Comprueba ejercicios, repeticiones y pesos. El calendario solo cambiará al elegir los días y guardar.","publicPlanInfo":"Cualquiera con el enlace verá los nombres de los ejercicios, los objetivos y el descanso. Tu perfil e historial se quedan en tu dispositivo.","badRoutine":"No se reconoce el plan. Revisa el texto o copia el enlace completo.","lineError":"Revisa la línea {n}. Hasta 12 ejercicios diferentes con 20 series cada uno como máximo.","pasteLinkInstead":"Pega el enlace en Plan → Mis planes → Pegar un plan.","plateShort":"Discos","platesTitle":"Calculadora de discos","plateTotal":"Peso total, kg","barWeight":"Barra, kg","perSide":"Por cada lado","plateInventory":"Mis discos","pairsHint":"A la izquierda, el peso de un disco. A la derecha, los pares disponibles, de 0 a 12.","pairCount":"Número de pares","newPlate":"Otro peso","removePlate":"Quitar peso","keepPairs":"Guardar equipo","pairsSaved":"Barra y discos guardados","plateExact":"Peso exacto","nearestBelow":"Peso inferior más cercano","bareBar":"Solo la barra","underBar":"El peso total es menor que el de la barra. Revisa ambos valores.","badEquipment":"Revisa barra, discos y pares. Escribe cada peso una sola vez.","enterTotal":"Indica el peso total con la barra.","useWeight":"Usar peso","planLink":"Enlace del plan","copyPlanLink":"Copiar enlace","wd0":"Lun","wd1":"Mar","wd2":"Mié","wd3":"Jue","wd4":"Vie","wd5":"Sáb","wd6":"Dom"},"fr":{"brand":"Tempo","language":"Langue","automatic":"Langue de l’appareil","history":"Historique","weekShort":"Lun,Mar,Mer,Jeu,Ven,Sam,Dim","complete":"Objectif atteint","partial":"En partie","thisMonth":"Ce mois","todayLink":"Séance du jour","settings":"Réglages","weeklyPlan":"Ma semaine","sound":"Son du minuteur","backup":"Sauvegarde","storageNote":"Tes données restent dans ce navigateur. Pour les transférer, exporte une sauvegarde et importe-la sur l’autre appareil.","export":"Sauvegarder","import":"Importer","legacy":"Les sauvegardes de toutes les versions de Tempo sont compatibles.","restoreTitle":"Restaurer la copie ?","restoreNote":"Cette copie remplacera ton programme, ton historique et ton personnage. Tu peux d’abord sauvegarder tes données actuelles.","saveCurrent":"Sauvegarder mes données","replaceData":"Remplacer les données","restTimer":"Minuteur de repos","start":"Démarrer","heroName":"Nom du personnage","save":"Enregistrer","howLevels":"Monter de niveau","perSet":"Par série","perDay":"Pour la séance complète","streak":"Série de jours","streakNote":"Termine tous les tours d’une journée d’entraînement pour prolonger ta série. Les jours de repos prévus la préservent.","looksAndAwards":"Styles et succès","levelNote":"Monte de niveau pour débloquer de nouveaux styles. Touche un succès pour voir son objectif. Si tu corriges une série, tes XP et tes succès sont recalculés.","gotIt":"Compris","award":"Succès","done":"Terminé","closeHistory":"Fermer l’historique","prevMonth":"Mois précédent","nextMonth":"Mois suivant","closeSettings":"Fermer les réglages","close":"Fermer","minimizeTimer":"Réduire le minuteur","restDuration":"Durée du repos","resetTimer":"Réinitialiser le minuteur","heroPlaceholder":"Par exemple, Tempo","removeSet":"Retirer une série","myHero":"Mon perso","howGrow":"Niveaux","looks":"Styles","autoLook":"Auto","awards":"Succès","heroLevel":"Niveau du personnage","toNextLevel":"Vers le prochain niveau","autoHint":"Utiliser le dernier style débloqué","today":"Aujourd’hui","progress":"Progrès","plan":"Planning","hero":"Perso","timer":"Minuteur","noScript":"Active JavaScript dans ton navigateur pour utiliser le suivi.","dayProgress":"Progrès du jour","undo":"Annuler","roundMany":"tours","logRound":"Valider un tour","workout":"Séance","off":"Repos","keepStreak":"Ta série continue.","editPlan":"Modifier le planning","sections":"Rubriques","tools":"Outils","workoutHistory":"Historique des séances","weekDays":"Jours de la semaine","roundsDay":"Tours du jour","undoLast":"Annuler la dernière action","overall":"Progression totale du jour","exercises":"Exercices","repeats":"Ce planning se répète chaque semaine","overview":"Aperçu de la semaine","rounds":"Tours","restSec":"Repos, s","eachRound":"À chaque tour","order":"Réorganiser","addMove":"Ajouter un exercice","restDay":"Jour de repos","offNote":"Ta série continue. Tu retrouveras tes exercices en réactivant la séance.","savePlan":"Enregistrer","schedule":"Planning","selectDay":"Choisir un jour à modifier","lessRounds":"Moins de tours","moreRounds":"Plus de tours","lessRest":"Réduire le repos","moreRest":"Prolonger le repos","savedWeek":"Planning enregistré pour les sept prochains jours.","unsaved":"Plan non enregistré","unsavedNote":"Changer de jour maintenant supprimera tes modifications.","backPlan":"Retour au planning","discard":"Ignorer les modifications","custom":"Exercice personnalisé","exercise":"Exercice","name":"Nom","reps":"Répétitions","seconds":"Secondes","illustration":"Illustration","eachSet":"Par série","add":"Ajouter","whichDays":"Quels jours ?","allWeek":"Tous les jours","weekdays":"Lun–Ven","movePlaceholder":"Ex. élévations des mollets","setType":"Type de série","less":"Réduire","more":"Augmenter","removeFromPlan":"Retirer du planning","week":"Semaine","month":"Mois","year":"Année","records":"Records","allTime":"Depuis le début","bestStreak":"Meilleure série","bestRounds":"Tours en un jour","fullDays":"Objectifs atteints","currentPeriod":"Période en cours","bestDay":"Record du jour","period":"Période","previous":"Période précédente","nextPeriod":"Période suivante","metric":"Indicateur","dataByDate":"Résultats par date","startTimer":"Lancer le minuteur","pause":"Pause","plus15":"+15 s","next":"Ensuite","skipRest":"Passer le repos","planComplete":"Séance terminée !","myProgress":"Mes progrès","undoSet":"Annuler la série","exit":"Quitter","minWorkout":"Réduire la séance","minKeep":"Réduire et garder les progrès","sets":"Séries","restart":"Recommencer","setsN":"série~séries","roundsN":"tour~tours","daysN":"jour~jours","movesN":"exercice~exercices","repsN":"rép.~rép.","repetitionsN":"répétition~répétitions","sec":"s","min":"min","hour":"h","push":"Pompes","abs":"Abdos","squat":"Squats","plank":"Gainage","lunge":"Fentes","pull":"Tractions","jack":"Jumping jacks","bridge":"Pont fessier","dumbbell":"Haltère","stopwatch":"Chronomètre","look_base":"Classique","look_sky":"Vague","look_speed":"Turbo","look_phones":"Rythme","look_cap":"Capitaine","look_crown":"Champion","look_cosmos":"Cosmos","award_go":"Premier pas","award_done":"Premier objectif","award_five":"Tape m’en cinq","award_mix":"Touche-à-tout","award_chain":"En rythme","award_hundred":"La centaine","award_week":"Sept sur sept","award_orbit":"En orbite","award_champ":"Champion","goal_go":"Enregistre ta première série","goal_done":"Termine le programme d’une journée","goal_five":"Termine 5 tours au total","goal_mix":"Essaie 3 exercices différents","goal_chain":"Atteins ton objectif 3 jours d’entraînement de suite","goal_hundred":"Fais 100 répétitions au total","goal_week":"Termine 7 journées d’entraînement","goal_orbit":"Termine 50 tours au total","goal_champ":"Atteins ton objectif quotidien 30 fois","again":"Encore","resume":"Reprendre","return":"Retour","timeUp":"Temps écoulé","repeat":"Répéter","logSet":"Valider la série","restOver":"Repos terminé","confirmSet":"Temps écoulé. Valide ta série.","mute":"Couper le son du minuteur","unmute":"Activer le son du minuteur","rest":"Repos","finish":"Arrivée","roundIndex":"Tour {n} sur {total}","setIndex":"Série {n} sur {total}","earnedDay":"+{n} XP aujourd’hui · Niveau {level}","lastSet":"Dernière série","setDone":"Série terminée","earned":"Obtenu le {date}","outOf":"{n} sur {total}","preview":"Aperçu","level":"Niveau {n}","xpNext":"{xp} XP avant le niveau {n}","tryOn":"Essayer · Niveau {n}","currentLook":"Style actuel","chooseLook":"Choisir ce style","previewHint":"Tu essaies « {name} ». Ce style se débloque au niveau {n}.","nextLook":"Le style « {name} » se débloque au niveau {n}.","allLooks":"Tous les styles sont débloqués !","restToday":"C’est un jour de repos. Ta série continue.","xpExample":"Au programme aujourd’hui, {sets}. Termine la séance pour gagner {xp} XP au total.","readError":"Historique illisible. Tes données existantes sont intactes. Sauvegarde les nouvelles dans les réglages.","saveError":"Modifications non enregistrées. Exporte une copie dans les réglages avant de quitter.","macNote":"Ton historique et ton personnage restent sur ce Mac. Exporte une copie pour les transférer vers un navigateur ou un autre appareil.","dayPercent":"{n} % terminé","yesterday":"Hier","setsOf":"{sets} de {qty}","setsLeft":"Reste {sets} de {qty}","addSet":"Ajouter une série","offTitle":"Au programme","great":"Bravo !","planDone":"Objectif atteint","finishRound":"Finir le tour","allDone":"Tous les tours terminés","rewards":"Récompenses","heroAwards":"Personnage et succès","guided":"Séance guidée avec minuteur de repos","newLevel":"Niveau {n} atteint","unlocked":"Succès « {name} »","moreAwards":"et {n} de plus","undone":"Annulé","applyTo":"Choisir les jours","invalidRounds":"Indique un nombre entier de tours entre 1 et 20.","invalidRest":"Indique un nombre entier de secondes entre 0 et 600. Choisis 0 pour ne pas faire de pause.","emptyPlan":"Ajoute un exercice ou choisis un jour de repos.","setsDay":"{sets} par jour","moveDown":"Descendre","moveUp":"Monter","already":"Déjà au programme","moveNote":"Le nom et l’image changent partout. La quantité concerne le programme sélectionné.","repsSet":"Rép. par série","secsSet":"Secondes par série","needName":"Donne un nom à l’exercice.","duplicate":"Cet exercice existe déjà. Sélectionne-le dans la liste ou change son nom.","badQty":"Indique un nombre entier entre 1 et {max}.","restFor":"{time} de repos","noRest":"sans pause","pickDay":"Choisis au moins un jour.","defer":"Tu as déjà enregistré des séries aujourd’hui. Pour ce jour, les changements prendront effet la semaine prochaine. Les autres jours sont mis à jour immédiatement.","todayPlan":"Le programme change dès aujourd’hui. Les séries effectuées restent enregistrées. Les suivantes ont de nouveaux objectifs.","weeklyNote":"Ce planning se répète chaque semaine. Les séances passées sont conservées.","onlyDay":"{day} seul","invalidPlan":"Plan non enregistré. Vérifie les exercices et le nombre de séries. Tes données sont intactes.","tempPlan":"Plan modifié pour cette session","savedDelay":"Plan enregistré. Les séries du jour sont conservées","planSaved":"Plan enregistré","openDay":"Ouvrir la séance","openMonth":"Voir le mois","openWeek":"Voir la semaine","thisWeek":"Semaine","thisYear":"Année","showChart":"Voir le graphique","openRecord":"Voir la journée du record","noPlan":"Repos prévu sur cette période.","activeDays":"Jours actifs","restoreCount":"Cette copie contient {days} d’activité.","badFile":"Copie illisible. Choisis un fichier JSON exporté depuis Tempo.","restored":"Programme et historique restaurés","sessionOnly":"Données ouvertes pour cette session","newDay":"Nouveau jour","synced":"Modification dans une autre fenêtre","seoTitle":"Tempo – Suivi des entraînements à la maison","seoDescription":"Planifie ta semaine, note tes séries et suis tes records. Tempo inclut un minuteur de repos et des succès. Gratuit, sans inscription et disponible hors ligne.","promoTitle":"À ton rythme","promoLine":"Planning · Minuteur · Records","share":"Copier le lien","shareInfo":"Le lien ouvre l’application sans tes données.","copied":"Lien copié","appName":"Tempo – Suivi sportif","nativeAbout":"À propos de Tempo","nativeHide":"Masquer Tempo","nativeQuit":"Quitter Tempo","nativeEdit":"Édition","cut":"Couper","copy":"Copier","paste":"Coller","allText":"Tout sélectionner","nativeGuided":"Séance guidée","window":"Fenêtre","minimize":"Réduire","open":"Ouvrir","theme":"Thème","system":"Système","light":"Clair","dark":"Sombre","channelNews":"Défis et actualités sur Telegram","channelName":"Tempo sur Telegram","challenge":"Défi","threeOfSeven":"3 sur 7","challengeRule":"Note au moins une série sur trois jours différents en sept jours. Choisis tes jours de repos.","look_neon":"Néon","look_newyear":"Nouvel An","neonGift":"Deux styles à gagner","neonEarned":"Les deux styles sont à toi !","neonDays":"Jours d’entraînement","neonDaysDone":"Trois jours validés. Les deux styles restent dans ta collection. Choisis celui que tu veux porter.","challengeStart":"Voir ma séance","wearLook":"Porter le style {name}","invite":"Inviter un ami","inviteCopy":"Invitation copiée","inviteMessage":"On tente le défi 3 sur 7 ? Chacun choisit un exercice et note une série trois jours dans la semaine, à son rythme.","inviteIntro":"Défi 3 sur 7 — Tempo","bench":"Développé couché","overhead":"Développé militaire","deadlift":"Soulevé de terre","curl":"Curl biceps","kg":"kg","weight":"Charge totale","optionalWeight":"Facultatif","badWeight":"Indique une charge entre 0 et 9 999,99 kg, avec deux décimales au maximum.","editSets":"Noter ou modifier une série","lastSetLogged":"Dernière série","volume":"Volume","maxLoad":"Charge max.","newSet":"Nouvelle série","actualReps":"Répétitions et charge","weightKg":"Charge, kg","setTarget":"Objectif · {goal}","actualHint":"Note les répétitions et la charge totale. Si tu n’utilises pas de charge, laisse la case vide.","weekRecap":"Bilan de la semaine","weekBefore":"Avant","weekNow":"Actuel","difference":"Écart","volumeNote":"Le volume additionne les répétitions × kg de chaque série avec une charge enregistrée.","weekEmpty":"Aucune série cette semaine. Ajoute une série ou choisis une autre semaine.","telegramShare":"Partager sur Telegram","reviewSummary":"Aperçu du message","includeSets":"Exercices et charges (5 max.)","telegramNote":"Choisis une discussion et confirme sur Telegram. Seuls le texte et le lien affichés seront partagés.","openTelegram":"Ouvrir Telegram","exerciseTime":"Durée","comparedWith":"Comparaison avec {period}","noBaseline":"Aucune donnée antérieure","reportCopied":"Bilan copié","copySelected":"Texte sélectionné. Copie-le manuellement.","allMoves":"Tous","withWeight":"Avec charge","sameSets":"Identiques","eachTarget":"Par série","separateCount":"Une ligne par série. Indique les répétitions et la charge totale en kg. Laisse la charge vide si nécessaire.","customRounds":"Le nombre de tours ne modifie pas les séries réglées individuellement.","timedTargets":"Indique la durée de chaque série en secondes.","previousSet":"La dernière fois","usePrevious":"Reprendre le résultat précédent","repeatShort":"Refaire","repeatWorkout":"Refaire la séance","repeatHelp":"Les séries du {date} deviennent les objectifs du brouillon. Ton historique reste intact.","myRoutines":"Mes plans","sendRoutine":"Partager","home":"Maison","gym":"Salle","slotHelp":"Enregistre le plan du jour choisi ({day}) ou modifie un modèle.","noTemplateDay":"Ouvre un modèle ou colle un plan. Choisis un jour d’entraînement pour enregistrer un modèle.","emptySlot":"Aucun modèle","saveHere":"Enregistrer ici","replacePreset":"Remplacer le modèle","replaceSlot":"Remplacer « {name} » ?","replaceHint":"Ce plan remplacera le modèle enregistré. Ton calendrier restera intact.","presetSaved":"« {name} » enregistré","replaceDraft":"En continuant, tu perdras les modifications du plan non enregistrées.","openInPlan":"Ouvrir dans le plan","chooseAfterImport":"Vérifie le brouillon et choisis les jours en enregistrant","importRoutine":"Coller un plan","pasteInstructions":"Colle un lien Tempo ou du texte. Une ligne par exercice. Sépare les séries par une virgule et une espace.","pairOrder":"Ordre des nombres","kgFirst":"kg × répétitions","repsFirst":"Répétitions × kg","countFirst":"Séries × répétitions","tryExample":"Insérer un exemple","previewRoutine":"Vérifier le plan","fromFriend":"Plan partagé","checkRoutine":"Vérifie les exercices, les répétitions et les charges. Le calendrier change seulement quand tu choisis les jours et enregistres.","publicPlanInfo":"Toute personne ayant le lien verra les noms des exercices, les objectifs et le repos. Ton profil et ton historique restent sur ton appareil.","badRoutine":"Plan illisible. Vérifie le texte ou copie le lien en entier.","lineError":"Vérifie la ligne {n}. Maximum 12 exercices différents et 20 séries par exercice.","pasteLinkInstead":"Colle le lien dans Plan → Mes plans → Coller un plan.","plateShort":"Disques","platesTitle":"Calcul des disques","plateTotal":"Poids total, kg","barWeight":"Barre, kg","perSide":"De chaque côté","plateInventory":"Mes disques","pairsHint":"À gauche, le poids d’un disque. À droite, le nombre de paires disponibles, de 0 à 12.","pairCount":"Nombre de paires","newPlate":"Ajouter un poids","removePlate":"Retirer le poids","keepPairs":"Enregistrer le matériel","pairsSaved":"Barre et disques enregistrés","plateExact":"Poids exact","nearestBelow":"Poids inférieur le plus proche","bareBar":"Barre seule","underBar":"Le poids total est inférieur au poids de la barre. Vérifie les deux valeurs.","badEquipment":"Vérifie la barre, les poids et les paires. Indique chaque poids une seule fois.","enterTotal":"Indique le poids total, barre comprise.","useWeight":"Utiliser ce poids","planLink":"Lien du plan","copyPlanLink":"Copier le lien","wd0":"Lun","wd1":"Mar","wd2":"Mer","wd3":"Jeu","wd4":"Ven","wd5":"Sam","wd6":"Dim"},"pl":{"brand":"Tempo","language":"Język","automatic":"Język urządzenia","history":"Historia","weekShort":"Pon,Wt,Śr,Czw,Pt,Sob,Ndz","complete":"Cel osiągnięty","partial":"Częściowo","thisMonth":"W miesiącu","todayLink":"Dzisiejszy trening","settings":"Ustawienia","weeklyPlan":"Plan tygodnia","sound":"Dźwięk minutnika","backup":"Kopia zapasowa","storageNote":"Dane są zapisane w tej przeglądarce. Aby przenieść je na inne urządzenie, zapisz kopię i wczytaj ją na nowym urządzeniu.","export":"Zapisz kopię","import":"Wczytaj","legacy":"Obsługuje kopie ze wszystkich wersji Tempo.","restoreTitle":"Przywrócić kopię?","restoreNote":"Kopia zastąpi Twój plan, historię i postać. Możesz najpierw zapisać aktualne dane.","saveCurrent":"Zapisz obecne dane","replaceData":"Zastąp dane","restTimer":"Minutnik przerwy","start":"Start","heroName":"Imię postaci","save":"Zapisz","howLevels":"Jak zdobywać poziomy","perSet":"Za każdą serię","perDay":"Za cały plan dnia","streak":"Dobra passa","streakNote":"Ukończ wszystkie rundy w dniu treningowym, aby przedłużyć passę. Zaplanowane dni odpoczynku jej nie przerywają.","looksAndAwards":"Stroje i osiągnięcia","levelNote":"Nowe poziomy odblokowują stroje. Dotknij osiągnięcia, by sprawdzić warunek. Po korekcie serii punkty XP i osiągnięcia zostaną przeliczone.","gotIt":"Rozumiem","award":"Osiągnięcie","done":"Gotowe","closeHistory":"Zamknij historię","prevMonth":"Poprzedni miesiąc","nextMonth":"Następny miesiąc","closeSettings":"Zamknij ustawienia","close":"Zamknij","minimizeTimer":"Zminimalizuj minutnik","restDuration":"Czas przerwy","resetTimer":"Wyzeruj minutnik","heroPlaceholder":"Na przykład Tempo","removeSet":"Usuń serię","myHero":"Moja postać","howGrow":"Poziomy","looks":"Stroje","autoLook":"Automatycznie","awards":"Osiągnięcia","heroLevel":"Poziom postaci","toNextLevel":"Do następnego poziomu","autoHint":"Wybierz ostatni odblokowany strój","today":"Dziś","progress":"Postępy","plan":"Plan","hero":"Postać","timer":"Minutnik","noScript":"Włącz JavaScript w przeglądarce, aby korzystać z aplikacji.","dayProgress":"Postęp dnia","undo":"Cofnij","roundMany":"rund","logRound":"Zapisz rundę","workout":"Trening","off":"Wolne","keepStreak":"Passa trwa dalej.","editPlan":"Zmień plan","sections":"Sekcje","tools":"Narzędzia","workoutHistory":"Historia treningów","weekDays":"Dni tygodnia","roundsDay":"Dzienne rundy","undoLast":"Cofnij ostatnią czynność","overall":"Łączny postęp dnia","exercises":"Ćwiczenia","repeats":"Plan powtarza się co tydzień","overview":"Przegląd tygodnia","rounds":"Rundy","restSec":"Przerwa, s","eachRound":"W każdej rundzie","order":"Kolejność","addMove":"Dodaj ćwiczenie","restDay":"Dzień odpoczynku","offNote":"Passa trwa dalej. Gdy ponownie włączysz trening, Twoje ćwiczenia nadal tu będą.","savePlan":"Zapisz plan","schedule":"Harmonogram","selectDay":"Wybierz dzień do edycji","lessRounds":"Mniej rund","moreRounds":"Więcej rund","lessRest":"Skróć przerwę","moreRest":"Wydłuż przerwę","savedWeek":"Zapisany plan na najbliższe siedem dni.","unsaved":"Niezapisany plan","unsavedNote":"Zmiana dnia spowoduje utratę niezapisanych zmian.","backPlan":"Wróć do planu","discard":"Odrzuć zmiany","custom":"Własne ćwiczenie","exercise":"Ćwiczenie","name":"Nazwa","reps":"Powtórzenia","seconds":"Sekundy","illustration":"Ilustracja","eachSet":"Na serię","add":"Dodaj","whichDays":"Które dni?","allWeek":"Cały tydzień","weekdays":"Pon–Pt","movePlaceholder":"Np. wspięcia na palce","setType":"Rodzaj serii","less":"Zmniejsz","more":"Zwiększ","removeFromPlan":"Usuń z planu","week":"Tydzień","month":"Miesiąc","year":"Rok","records":"Rekordy","allTime":"Łącznie","bestStreak":"Najlepsza passa","bestRounds":"Rundy w jeden dzień","fullDays":"Osiągnięte cele","currentPeriod":"Obecny okres","bestDay":"Najlepszy dzień","period":"Okres","previous":"Poprzedni okres","nextPeriod":"Następny okres","metric":"Wskaźnik","dataByDate":"Wyniki według daty","startTimer":"Uruchom minutnik","pause":"Pauza","plus15":"+15 s","next":"Następnie","skipRest":"Pomiń przerwę","planComplete":"Plan wykonany!","myProgress":"Moje postępy","undoSet":"Cofnij serię","exit":"Wyjdź","minWorkout":"Zminimalizuj trening","minKeep":"Zwiń i zachowaj postęp","sets":"Serie","restart":"Od początku","setsN":"seria~serie~serii","roundsN":"runda~rundy~rund","daysN":"dzień~dni~dni","movesN":"ćwiczenie~ćwiczenia~ćwiczeń","repsN":"powt.~powt.~powt.","repetitionsN":"powtórzenie~powtórzenia~powtórzeń","sec":"s","min":"min","hour":"godz.","push":"Pompki","abs":"Brzuszki","squat":"Przysiady","plank":"Deska","lunge":"Wykroki","pull":"Podciąganie","jack":"Pajacyki","bridge":"Mostki biodrowe","dumbbell":"Hantel","stopwatch":"Stoper","look_base":"Klasyk","look_sky":"Fala","look_speed":"Turbo","look_phones":"Rytm","look_cap":"Kapitan","look_crown":"Mistrz","look_cosmos":"Kosmos","award_go":"Pierwszy krok","award_done":"Pierwsza meta","award_five":"Piątka","award_mix":"Wszechstronność","award_chain":"W rytmie","award_hundred":"Setka","award_week":"Szczęśliwa siódemka","award_orbit":"Na orbicie","award_champ":"Mistrz","goal_go":"Zapisz pierwszą serię","goal_done":"Zrealizuj cały plan dnia","goal_five":"Ukończ łącznie 5 rund","goal_mix":"Wypróbuj 3 różne ćwiczenia","goal_chain":"Zrealizuj plan w 3 kolejne dni treningowe","goal_hundred":"Wykonaj łącznie 100 powtórzeń","goal_week":"Ukończ 7 dni treningowych","goal_orbit":"Ukończ łącznie 50 rund","goal_champ":"Zrealizuj cel dzienny 30 razy","again":"Jeszcze raz","resume":"Wznów","return":"Wróć","timeUp":"Koniec czasu","repeat":"Powtórz","logSet":"Zapisz serię","restOver":"Koniec przerwy","confirmSet":"Koniec czasu. Potwierdź serię.","mute":"Wycisz minutnik","unmute":"Włącz dźwięk minutnika","rest":"Przerwa","finish":"Meta","roundIndex":"Runda {n} z {total}","setIndex":"Seria {n} z {total}","earnedDay":"+{n} XP dzisiaj · Poziom {level}","lastSet":"Ostatnia seria","setDone":"Seria ukończona","earned":"Zdobyto {date}","outOf":"{n} z {total}","preview":"Podgląd","level":"Poziom {n}","xpNext":"{xp} XP do poziomu {n}","tryOn":"Przymierz · Poziom {n}","currentLook":"Obecny strój","chooseLook":"Wybierz strój","previewHint":"Przymierzasz „{name}”. Odblokujesz ten strój na poziomie {n}.","nextLook":"Strój „{name}” odblokujesz na poziomie {n}.","allLooks":"Wszystkie stroje odblokowane!","restToday":"Dziś odpoczywasz. Passa trwa dalej.","xpExample":"Plan na dziś obejmuje {sets}. Za wykonanie całości zdobędziesz {xp} XP.","readError":"Nie udało się odczytać historii. Poprzednie wpisy pozostały bez zmian. Zapisz kopię nowych w ustawieniach.","saveError":"Nie udało się zapisać zmian. Przed zamknięciem zapisz kopię w ustawieniach.","macNote":"Historia i postać są zapisane na tym Macu. Zapisz kopię, aby przenieść je do przeglądarki lub na inne urządzenie.","dayPercent":"Ukończono {n}%","yesterday":"Wczoraj","setsOf":"{sets} po {qty}","setsLeft":"Jeszcze {sets} po {qty}","addSet":"Dodaj serię","offTitle":"Plan na dziś","great":"Dobra robota!","planDone":"Cel osiągnięty","finishRound":"Zakończ rundę","allDone":"Wszystkie rundy ukończone","rewards":"Nagrody","heroAwards":"Postać i osiągnięcia","guided":"Trening krok po kroku z minutnikiem przerw","newLevel":"Nowy poziom {n}","unlocked":"Osiągnięcie „{name}”","moreAwards":"i jeszcze {n}","undone":"Cofnięto","applyTo":"Wybierz dni","invalidRounds":"Podaj całkowitą liczbę rund od 1 do 20.","invalidRest":"Podaj całkowitą liczbę sekund od 0 do 600. Wpisz 0, by ćwiczyć bez przerw.","emptyPlan":"Dodaj ćwiczenie lub wybierz dzień odpoczynku.","setsDay":"{sets} dziennie","moveDown":"Przenieś niżej","moveUp":"Przenieś wyżej","already":"Już w planie","moveNote":"Nazwa i obrazek zmienią się we wszystkich dniach. Liczba dotyczy wybranego planu.","repsSet":"Powtórzeń w serii","secsSet":"Sekund w serii","needName":"Wpisz nazwę ćwiczenia.","duplicate":"Takie ćwiczenie już istnieje. Wybierz je z listy lub zmień nazwę.","badQty":"Wpisz liczbę całkowitą od 1 do {max}.","restFor":"{time} przerwy","noRest":"bez przerw","pickDay":"Wybierz przynajmniej jeden dzień.","defer":"Dziś są już zapisane serie. Dla tego dnia zmiany wejdą w życie w przyszłym tygodniu. Pozostałe wybrane dni zmienią się od razu.","todayPlan":"Plan zmienia się od dziś. Wykonane serie pozostaną bez zmian, a pozostałe otrzymają nowe cele.","weeklyNote":"Plan powtarza się co tydzień. Poprzednie treningi pozostaną bez zmian.","onlyDay":"Tylko {day}","invalidPlan":"Nie zapisano planu. Sprawdź ćwiczenia i serie. Twoje wpisy pozostały bez zmian.","tempPlan":"Plan zmieniony na tę sesję","savedDelay":"Plan zapisany. Dzisiejsze wpisy pozostały bez zmian","planSaved":"Plan zapisany","openDay":"Otwórz trening","openMonth":"Zobacz miesiąc","openWeek":"Zobacz tydzień","thisWeek":"Tydzień","thisYear":"Rok","showChart":"Pokaż na wykresie","openRecord":"Otwórz dzień rekordu","noPlan":"W tym okresie zaplanowano odpoczynek.","activeDays":"Dni aktywne","restoreCount":"Kopia zawiera wpisy z {days}.","badFile":"Nie można odczytać kopii. Wybierz plik JSON wyeksportowany z Tempo.","restored":"Przywrócono plan i historię","sessionOnly":"Dane wczytano tylko na tę sesję","newDay":"Nowy dzień","synced":"Zaktualizowano w innym oknie","seoTitle":"Tempo — Dziennik domowych treningów i minutnik","seoDescription":"Zaplanuj tydzień, zapisuj serie i śledź rekordy. Tempo to darmowy dziennik treningów z minutnikiem przerw i osiągnięciami. Działa offline i bez rejestracji.","promoTitle":"Trenuj w swoim tempie","promoLine":"Plan · Minutnik · Rekordy","share":"Kopiuj link","shareInfo":"Link otwiera aplikację bez Twoich danych.","copied":"Skopiowano link","appName":"Tempo — Dziennik treningowy","nativeAbout":"O aplikacji Tempo","nativeHide":"Ukryj Tempo","nativeQuit":"Zakończ Tempo","nativeEdit":"Edycja","cut":"Wytnij","copy":"Kopiuj","paste":"Wklej","allText":"Zaznacz wszystko","nativeGuided":"Trening krok po kroku","window":"Okno","minimize":"Minimalizuj","open":"Otwórz","theme":"Motyw","system":"System","light":"Jasny","dark":"Ciemny","channelNews":"Wyzwania i nowości na Telegramie","channelName":"Tempo na Telegramie","challenge":"Wyzwanie","threeOfSeven":"3 z 7","challengeRule":"Zapisz co najmniej jedną serię w trzy różne dni w ciągu dowolnych siedmiu dni. Odpoczywaj, kiedy chcesz.","look_neon":"Neon","look_newyear":"Nowy Rok","neonGift":"Dwa stroje w nagrodę","neonEarned":"Oba stroje odblokowane!","neonDays":"Dni treningowe","neonDaysDone":"Trzy dni zaliczone. Oba stroje zostają w kolekcji. Wybierz, który założyć.","challengeStart":"Przejdź do treningu","wearLook":"Załóż strój „{name}”","invite":"Zaproś znajomych","inviteCopy":"Zaproszenie skopiowane","inviteMessage":"Spróbujmy wyzwania 3 z 7! Wybierz ćwiczenie i zapisz po jednej serii w trzy dni tygodnia, we własnym tempie.","inviteIntro":"Wyzwanie 3 z 7 — Tempo","bench":"Wyciskanie na ławce","overhead":"Wyciskanie stojąc","deadlift":"Martwy ciąg","curl":"Uginanie ramion","kg":"kg","weight":"Ciężar","optionalWeight":"Opcjonalnie","badWeight":"Podaj ciężar od 0 do 9999,99 kg z maksymalnie dwoma miejscami po przecinku.","editSets":"Zapisz lub popraw serię","lastSetLogged":"Ostatnia seria","volume":"Objętość","maxLoad":"Maks. ciężar","newSet":"Nowa seria","actualReps":"Powtórzenia i ciężar","weightKg":"Ciężar, kg","setTarget":"Plan · {goal}","actualHint":"Wpisz powtórzenia i łączny ciężar. Jeśli go nie używasz, pozostaw pole puste.","weekRecap":"Podsumowanie tygodnia","weekBefore":"Wcześniej","weekNow":"Teraz","difference":"Różnica","volumeNote":"Objętość to suma powtórzeń × kg dla serii z zapisanym ciężarem.","weekEmpty":"W tym tygodniu nie ma jeszcze serii. Dodaj serię lub wybierz inny tydzień.","telegramShare":"Udostępnij w Telegramie","reviewSummary":"Podgląd wiadomości","includeSets":"Ćwiczenia i ciężary (do 5)","telegramNote":"Wybierz czat i potwierdź wysyłkę w Telegramie. Udostępnisz wyłącznie widoczny tekst i link.","openTelegram":"Otwórz Telegram","exerciseTime":"Czas","comparedWith":"Porównanie z {period}","noBaseline":"Brak wcześniejszych wpisów","reportCopied":"Podsumowanie skopiowane","copySelected":"Tekst zaznaczony. Skopiuj go ręcznie.","allMoves":"Wszystkie","withWeight":"Z ciężarem","sameSets":"Jednakowo","eachTarget":"Dla każdej serii","separateCount":"Jeden wiersz to jedna seria. Wpisz powtórzenia i łączny ciężar w kg. Pole ciężaru może zostać puste.","customRounds":"Zmiana liczby rund nie zmienia liczby serii zaplanowanych osobno.","timedTargets":"Podaj czas każdej serii w sekundach.","previousSet":"Ostatnio","usePrevious":"Wstaw poprzedni wynik","repeatShort":"Powtórz","repeatWorkout":"Powtórz trening","repeatHelp":"Serie z dnia {date} staną się celami w nowym szkicu. Historia zostaje bez zmian.","myRoutines":"Moje plany","sendRoutine":"Udostępnij","home":"Dom","gym":"Siłownia","slotHelp":"Zapisz plan na wybrany dzień ({day}) lub otwórz szablon do edycji.","noTemplateDay":"Otwórz szablon lub wklej plan. Aby zapisać szablon, wybierz dzień treningowy.","emptySlot":"Brak szablonu","saveHere":"Zapisz tutaj","replacePreset":"Zastąp szablon","replaceSlot":"Zastąpić „{name}”?","replaceHint":"Ten plan zastąpi zapisany szablon. Harmonogram pozostanie bez zmian.","presetSaved":"Zapisano „{name}”","replaceDraft":"Jeśli przejdziesz dalej, utracisz niezapisane zmiany planu.","openInPlan":"Otwórz w planie","chooseAfterImport":"Sprawdź szkic i wybierz dni przy zapisywaniu","importRoutine":"Wklej plan","pasteInstructions":"Wklej link Tempo lub tekst. Każde ćwiczenie wpisz w osobnym wierszu. Serie oddziel przecinkiem i spacją.","pairOrder":"Kolejność liczb","kgFirst":"kg × powtórzenia","repsFirst":"Powtórzenia × kg","countFirst":"Serie × powtórzenia","tryExample":"Wstaw przykład","previewRoutine":"Sprawdź plan","fromFriend":"Udostępniony plan","checkRoutine":"Sprawdź ćwiczenia, powtórzenia i ciężar. Harmonogram zmieni się dopiero po wybraniu dni i zapisaniu.","publicPlanInfo":"Każdy, kto ma link, zobaczy nazwy ćwiczeń, cele i odpoczynek. Profil i historia pozostaną na urządzeniu.","badRoutine":"Nie udało się odczytać planu. Sprawdź tekst lub skopiuj cały link.","lineError":"Sprawdź wiersz {n}. Maksymalnie 12 różnych ćwiczeń po 20 serii.","pasteLinkInstead":"Wklej link w Plan → Moje plany → Wklej plan.","plateShort":"Talerze","platesTitle":"Kalkulator talerzy","plateTotal":"Łącznie, kg","barWeight":"Gryf, kg","perSide":"Na każdą stronę","plateInventory":"Moje talerze","pairsHint":"Z lewej waga jednego talerza, z prawej liczba dostępnych par od 0 do 12.","pairCount":"Liczba par","newPlate":"Inny ciężar","removePlate":"Usuń ciężar","keepPairs":"Zapisz sprzęt","pairsSaved":"Zapisano gryf i talerze","plateExact":"Dokładny ciężar","nearestBelow":"Najbliższy niższy ciężar","bareBar":"Sam gryf","underBar":"Łączny ciężar jest mniejszy niż waga gryfu. Sprawdź obie liczby.","badEquipment":"Sprawdź gryf, ciężary i liczbę par. Każdy ciężar wpisz tylko raz.","enterTotal":"Podaj łączny ciężar razem z gryfem.","useWeight":"Wstaw ciężar","planLink":"Link do planu","copyPlanLink":"Kopiuj link","wd0":"Pon","wd1":"Wt","wd2":"Śr","wd3":"Czw","wd4":"Pt","wd5":"Sob","wd6":"Ndz"},"pt":{"brand":"Tempo","language":"Idioma","automatic":"Idioma do dispositivo","history":"Histórico","weekShort":"Seg,Ter,Qua,Qui,Sex,Sáb,Dom","complete":"Meta atingida","partial":"Parcial","thisMonth":"No mês","todayLink":"Treino de hoje","settings":"Configurações","weeklyPlan":"Plano semanal","sound":"Som do timer","backup":"Backup","storageNote":"Os dados ficam neste navegador. Para trocar de dispositivo, exporte um backup e importe no outro aparelho.","export":"Salvar backup","import":"Importar","legacy":"Aceita backups de todas as versões do Tempo.","restoreTitle":"Restaurar backup?","restoreNote":"O backup vai substituir seu plano, histórico e personagem. Você pode salvar os dados atuais antes.","saveCurrent":"Salvar dados atuais","replaceData":"Substituir dados","restTimer":"Timer de descanso","start":"Iniciar","heroName":"Nome do personagem","save":"Salvar","howLevels":"Como subir de nível","perSet":"Por série","perDay":"Por concluir o plano do dia","streak":"Sequência","streakNote":"Complete todas as rodadas nos dias de treino para manter a sequência. Os dias de descanso programados não a interrompem.","looksAndAwards":"Visuais e conquistas","levelNote":"Suba de nível para liberar novos visuais. Toque na conquista para ver a meta. Ao corrigir uma série, seu XP e suas conquistas são recalculados.","gotIt":"Entendi","award":"Conquista","done":"Pronto","closeHistory":"Fechar histórico","prevMonth":"Mês anterior","nextMonth":"Próximo mês","closeSettings":"Fechar configurações","close":"Fechar","minimizeTimer":"Minimizar timer","restDuration":"Duração do descanso","resetTimer":"Zerar timer","heroPlaceholder":"Por exemplo, Tempo","removeSet":"Remover série","myHero":"Meu herói","howGrow":"Subir de nível","looks":"Visuais","autoLook":"Automático","awards":"Conquistas","heroLevel":"Nível do personagem","toNextLevel":"Até o próximo nível","autoHint":"Usar o último visual liberado","today":"Hoje","progress":"Progresso","plan":"Plano","hero":"Herói","timer":"Timer","noScript":"Ative o JavaScript no navegador para usar o aplicativo.","dayProgress":"Progresso diário","undo":"Desfazer","roundMany":"rodadas","logRound":"Contar rodada","workout":"Treinar","off":"Folga","keepStreak":"Sua sequência continua.","editPlan":"Editar plano","sections":"Seções","tools":"Ferramentas","workoutHistory":"Histórico de treinos","weekDays":"Dias da semana","roundsDay":"Rodadas do dia","undoLast":"Desfazer a última ação","overall":"Progresso total do dia","exercises":"Exercícios","repeats":"O plano se repete toda semana","overview":"Visão da semana","rounds":"Rodadas","restSec":"Pausa, s","eachRound":"A cada rodada","order":"Reordenar","addMove":"Adicionar exercício","restDay":"Dia de descanso","offNote":"Sua sequência continua. Os exercícios estarão aqui quando você reativar o treino.","savePlan":"Salvar plano","schedule":"Agenda","selectDay":"Escolher dia para editar","lessRounds":"Menos rodadas","moreRounds":"Mais rodadas","lessRest":"Encurtar o descanso","moreRest":"Prolongar o descanso","savedWeek":"Plano salvo para os próximos sete dias.","unsaved":"Plano não salvo","unsavedNote":"Se mudar de dia agora, você perderá as alterações.","backPlan":"Voltar ao plano","discard":"Descartar alterações","custom":"Exercício próprio","exercise":"Exercício","name":"Nome","reps":"Repetições","seconds":"Segundos","illustration":"Ilustração","eachSet":"Por série","add":"Adicionar","whichDays":"Quais dias?","allWeek":"Todos os dias","weekdays":"Seg–Sex","movePlaceholder":"Ex. elevação de panturrilha","setType":"Tipo de série","less":"Diminuir","more":"Aumentar","removeFromPlan":"Remover do plano","week":"Semana","month":"Mês","year":"Ano","records":"Recordes","allTime":"Total geral","bestStreak":"Melhor sequência","bestRounds":"Rodadas em um dia","fullDays":"Metas atingidas","currentPeriod":"Período atual","bestDay":"Melhor dia","period":"Período","previous":"Período anterior","nextPeriod":"Próximo período","metric":"Métrica","dataByDate":"Resultados por data","startTimer":"Iniciar timer","pause":"Pausa","plus15":"+15 s","next":"A seguir","skipRest":"Pular descanso","planComplete":"Plano concluído!","myProgress":"Meu progresso","undoSet":"Desfazer série","exit":"Sair","minWorkout":"Minimizar treino","minKeep":"Minimizar e manter o progresso","sets":"Séries","restart":"Reiniciar","setsN":"série~séries","roundsN":"rodada~rodadas","daysN":"dia~dias","movesN":"exercício~exercícios","repsN":"rep.~reps.","repetitionsN":"repetição~repetições","sec":"s","min":"min","hour":"h","push":"Flexões","abs":"Abdominais","squat":"Agachamentos","plank":"Prancha","lunge":"Afundos","pull":"Barra fixa","jack":"Polichinelos","bridge":"Elevação de quadril","dumbbell":"Halter","stopwatch":"Cronômetro","look_base":"Clássico","look_sky":"Onda","look_speed":"Turbo","look_phones":"Ritmo","look_cap":"Capitão","look_crown":"Campeão","look_cosmos":"Cosmos","award_go":"Primeiro passo","award_done":"Primeira meta","award_five":"Toca aqui","award_mix":"Versátil","award_chain":"No ritmo","award_hundred":"Cem vezes","award_week":"Sete dias","award_orbit":"Em órbita","award_champ":"Campeão","goal_go":"Registre a primeira série","goal_done":"Conclua o plano de um dia","goal_five":"Complete 5 rodadas ao todo","goal_mix":"Experimente 3 exercícios diferentes","goal_chain":"Atinja a meta em 3 dias de treino seguidos","goal_hundred":"Faça 100 repetições ao todo","goal_week":"Complete 7 dias de treino","goal_orbit":"Complete 50 rodadas ao todo","goal_champ":"Atinja a meta diária em 30 dias","again":"De novo","resume":"Continuar","return":"Voltar","timeUp":"Tempo esgotado","repeat":"Repetir","logSet":"Registrar série","restOver":"Fim do descanso","confirmSet":"Tempo esgotado. Confirme a série.","mute":"Silenciar timer","unmute":"Ativar som do timer","rest":"Pausa","finish":"Fim","roundIndex":"Rodada {n} de {total}","setIndex":"Série {n} de {total}","earnedDay":"+{n} XP hoje · Nível {level}","lastSet":"Última série","setDone":"Série concluída","earned":"Conquistado em {date}","outOf":"{n} de {total}","preview":"Prévia","level":"Nível {n}","xpNext":"{xp} XP até o nível {n}","tryOn":"Experimentar · Nível {n}","currentLook":"Visual atual","chooseLook":"Escolher visual","previewHint":"Você está experimentando “{name}”. Libere no nível {n}.","nextLook":"O visual “{name}” é liberado no nível {n}.","allLooks":"Todos os visuais liberados!","restToday":"Hoje é dia de descanso. Sua sequência continua.","xpExample":"Hoje são {sets}. Complete o plano para ganhar {xp} XP ao todo.","readError":"Não foi possível ler o histórico. Os registros antigos foram mantidos. Salve uma cópia dos novos nas configurações.","saveError":"Não foi possível salvar. Exporte um backup nas configurações antes de fechar.","macNote":"Seu histórico e personagem ficam neste Mac. Exporte um backup para transferi-los para um navegador ou outro dispositivo.","dayPercent":"{n}% concluído","yesterday":"Ontem","setsOf":"{sets} de {qty}","setsLeft":"Faltam {sets} de {qty}","addSet":"Adicionar série","offTitle":"Plano de hoje","great":"Muito bem!","planDone":"Meta atingida","finishRound":"Fechar rodada","allDone":"Todas as rodadas concluídas","rewards":"Prêmios","heroAwards":"Personagem e conquistas","guided":"Treino guiado com timer de descanso","newLevel":"Nível {n} liberado","unlocked":"Conquista “{name}”","moreAwards":"e mais {n}","undone":"Desfeito","applyTo":"Escolher dias","invalidRounds":"Digite um número inteiro de rodadas de 1 a 20.","invalidRest":"Digite um número inteiro entre 0 e 600 segundos. Use 0 para treinar sem pausas.","emptyPlan":"Adicione um exercício ou escolha um dia de descanso.","setsDay":"{sets} por dia","moveDown":"Mover para baixo","moveUp":"Mover para cima","already":"Já está no plano","moveNote":"Nome e imagem mudam em todos os dias. A quantidade vale para o plano escolhido.","repsSet":"Reps. por série","secsSet":"Segundos por série","needName":"Digite o nome do exercício.","duplicate":"Esse exercício já existe. Escolha na lista ou mude o nome.","badQty":"Digite um número inteiro de 1 a {max}.","restFor":"{time} de descanso","noRest":"sem pausas","pickDay":"Escolha ao menos um dia.","defer":"Você já registrou séries hoje. Para este dia, as mudanças valem a partir da semana que vem. Os outros dias mudam agora.","todayPlan":"O plano muda a partir de hoje. As séries feitas serão mantidas. As próximas usarão as novas metas.","weeklyNote":"O plano se repete toda semana. Os treinos anteriores ficam salvos.","onlyDay":"Só {day}","invalidPlan":"Plano não salvo. Confira os exercícios e as séries. Seus registros não mudaram.","tempPlan":"Plano alterado para esta sessão","savedDelay":"Plano salvo. Os registros de hoje foram mantidos","planSaved":"Plano salvo","openDay":"Abrir treino","openMonth":"Ver mês","openWeek":"Ver semana","thisWeek":"Semana","thisYear":"Ano","showChart":"Mostrar no gráfico","openRecord":"Ver dia do recorde","noPlan":"Há descanso programado para este período.","activeDays":"Dias ativos","restoreCount":"O backup contém {days} de atividades.","badFile":"Não foi possível ler o backup. Selecione um JSON exportado pelo Tempo.","restored":"Plano e histórico restaurados","sessionOnly":"Dados carregados só para esta sessão","newDay":"Novo dia","synced":"Atualizado em outra janela","seoTitle":"Tempo — Treinos em casa e timer de descanso","seoDescription":"Planeje a semana, registre suas séries e acompanhe recordes. O Tempo tem timer de descanso e conquistas. Grátis, sem cadastro e com acesso offline.","promoTitle":"Treine no seu ritmo","promoLine":"Plano semanal · Timer · Recordes","share":"Copiar link","shareInfo":"O link abre o aplicativo sem seus dados.","copied":"Link copiado","appName":"Tempo — Diário de treino","nativeAbout":"Sobre o Tempo","nativeHide":"Ocultar Tempo","nativeQuit":"Sair do Tempo","nativeEdit":"Editar","cut":"Recortar","copy":"Copiar","paste":"Colar","allText":"Selecionar tudo","nativeGuided":"Treino guiado","window":"Janela","minimize":"Minimizar","open":"Abrir","theme":"Tema","system":"Sistema","light":"Claro","dark":"Escuro","channelNews":"Desafios e novidades no Telegram","channelName":"Tempo no Telegram","challenge":"Desafio","threeOfSeven":"3 em 7","challengeRule":"Registre ao menos uma série em três dias diferentes dentro de sete dias. Escolha quando descansar.","look_neon":"Neon","look_newyear":"Ano Novo","neonGift":"Ganhe dois visuais","neonEarned":"Dois visuais liberados!","neonDays":"Dias de treino","neonDaysDone":"Três dias registrados. Os dois visuais ficam na sua coleção. Escolha um para usar.","challengeStart":"Ir para o treino","wearLook":"Usar {name}","invite":"Convidar alguém","inviteCopy":"Convite copiado","inviteMessage":"Vamos tentar o 3 em 7? Escolha um exercício e registre uma série em três dias na semana, no seu ritmo.","inviteIntro":"Desafio 3 em 7 — Tempo","bench":"Supino reto","overhead":"Desenvolvimento em pé","deadlift":"Levantamento terra","curl":"Rosca direta","kg":"kg","weight":"Carga total","optionalWeight":"Opcional","badWeight":"Informe uma carga de 0 a 9.999,99 kg com até duas casas decimais.","editSets":"Registrar ou editar uma série","lastSetLogged":"Última série","volume":"Volume","maxLoad":"Carga máxima","newSet":"Nova série","actualReps":"Repetições e carga","weightKg":"Carga, kg","setTarget":"Meta · {goal}","actualHint":"Anote as repetições e a carga total. Se não utilizar peso, deixe o campo em branco.","weekRecap":"Resumo da semana","weekBefore":"Antes","weekNow":"Agora","difference":"Diferença","volumeNote":"O volume soma as repetições × kg de cada série com carga registrada.","weekEmpty":"Ainda não há séries nesta semana. Registre uma série ou escolha outra semana.","telegramShare":"Compartilhar no Telegram","reviewSummary":"Conferir mensagem","includeSets":"Exercícios e cargas (até 5)","telegramNote":"Escolha uma conversa e confirme o envio no Telegram. Apenas o texto e o link exibidos serão compartilhados.","openTelegram":"Abrir Telegram","exerciseTime":"Tempo","comparedWith":"Comparação com {period}","noBaseline":"Sem registros anteriores","reportCopied":"Resumo copiado","copySelected":"Texto selecionado. Copie manualmente.","allMoves":"Todos","withWeight":"Com carga","sameSets":"Iguais","eachTarget":"Por série","separateCount":"Cada linha é uma série. Informe as repetições e a carga total em kg. Sem carga, deixe o campo em branco.","customRounds":"Alterar as rodadas não muda o número de séries configuradas individualmente.","timedTargets":"Informe os segundos de cada série.","previousSet":"Última vez","usePrevious":"Usar o resultado anterior","repeatShort":"Repetir","repeatWorkout":"Repetir treino","repeatHelp":"As séries de {date} viram metas no rascunho. O histórico fica intacto.","myRoutines":"Meus planos","sendRoutine":"Compartilhar","home":"Casa","gym":"Academia","slotHelp":"Salve o plano do dia escolhido ({day}) ou abra um modelo para editar.","noTemplateDay":"Abra um modelo ou cole um plano. Escolha um dia de treino para salvar um modelo.","emptySlot":"Sem modelo","saveHere":"Salvar aqui","replacePreset":"Substituir modelo","replaceSlot":"Substituir “{name}”?","replaceHint":"Este plano substituirá o modelo salvo. A agenda continuará igual.","presetSaved":"“{name}” salvo","replaceDraft":"Se continuar, você perderá as alterações do plano que ainda não salvou.","openInPlan":"Abrir no plano","chooseAfterImport":"Confira o rascunho e escolha os dias ao salvar","importRoutine":"Colar plano","pasteInstructions":"Cole um link do Tempo ou um texto. Um exercício por linha. Separe as séries com vírgula e espaço.","pairOrder":"Ordem dos números","kgFirst":"kg × repetições","repsFirst":"Repetições × kg","countFirst":"Séries × repetições","tryExample":"Inserir exemplo","previewRoutine":"Revisar plano","fromFriend":"Plano compartilhado","checkRoutine":"Confira os exercícios, as repetições e as cargas. A agenda só muda após você escolher os dias e salvar.","publicPlanInfo":"Quem tiver o link verá os nomes dos exercícios, as metas e o descanso. Seu perfil e histórico ficam no dispositivo.","badRoutine":"Plano não reconhecido. Confira o texto ou copie o link completo.","lineError":"Confira a linha {n}. Até 12 exercícios diferentes com até 20 séries cada.","pasteLinkInstead":"Cole o link em Plano → Meus planos → Colar plano.","plateShort":"Anilhas","platesTitle":"Calculadora de anilhas","plateTotal":"Peso total, kg","barWeight":"Barra, kg","perSide":"De cada lado","plateInventory":"Minhas anilhas","pairsHint":"À esquerda, o peso de uma anilha. À direita, o número de pares disponíveis, de 0 a 12.","pairCount":"Número de pares","newPlate":"Outro peso","removePlate":"Remover peso","keepPairs":"Salvar equipamento","pairsSaved":"Barra e anilhas salvas","plateExact":"Peso exato","nearestBelow":"Peso inferior mais próximo","bareBar":"Só a barra","underBar":"O peso total é menor que o da barra. Confira os dois valores.","badEquipment":"Confira a barra, as anilhas e os pares. Informe cada peso uma única vez.","enterTotal":"Informe o peso total com a barra.","useWeight":"Usar peso","planLink":"Link do plano","copyPlanLink":"Copiar link","wd0":"Seg","wd1":"Ter","wd2":"Qua","wd3":"Qui","wd4":"Sex","wd5":"Sáb","wd6":"Dom"}};
const languages={ru:'Русский',en:'English',de:'Deutsch',fr:'Français',es:'Español',pt:'Português',pl:'Polski'};
const localeTags={ru:'ru-RU',en:'en-US',de:'de-DE',fr:'fr-FR',es:'es-ES',pt:'pt-BR',pl:'pl-PL'};
const languageKey='temp.language.v1';
const isLang=key=>typeof key==='string' && Object.hasOwn(languages,key);
const deviceLanguage=()=>{
  const preferences=typeof navigator==='undefined'?['ru']:(navigator.languages?.length?navigator.languages:[navigator.language]);
  return preferences.map(v=>(v||'').toLowerCase().split(/[-_]/)[0]).find(isLang)||'en';
};
const storedLanguage=()=>{
  try{
    if(typeof window==='undefined')return 'auto';
    const saved=window.tempoLanguage||localStorage.getItem(languageKey);
    return isLang(saved)||saved==='auto'?saved:'auto';
  }catch{return 'auto';}
};
const routeLanguage=typeof document==='undefined'?'':document.documentElement.matches('[data-challenge],[data-plan-share]')?
  new URL(location.href).searchParams.get('lang'):document.documentElement.dataset.entry;
let languageMode=isLang(routeLanguage)?routeLanguage:storedLanguage();
let lang=languageMode==='auto'?deviceLanguage():languageMode;
let tag,pluralRules,countFormatter,daysFull,shortWeek,months,tinyMonths,calendarFormats;
function localizeFormats(){
  tag=localeTags[lang];
  pluralRules=new Intl.PluralRules(lang==='fr'?'fr-FR':tag);
  countFormatter=new Intl.NumberFormat(tag);
  const titleCase=s=>s[0].toLocaleUpperCase(tag)+s.slice(1);
  const wd=new Intl.DateTimeFormat(tag,{weekday:'long'});
  const month=new Intl.DateTimeFormat(tag,{month:'long'});
  const short=new Intl.DateTimeFormat(tag,{month:'short'});
  daysFull=Array.from({length:7},(_,i)=>titleCase(wd.format(new Date(2024,0,i+1,12))));
  months=Array.from({length:12},(_,i)=>titleCase(month.format(new Date(2024,i,1,12))));
  tinyMonths=months.map((s,i)=>short.format(new Date(2024,i,1,12)).replace(/\.$/,'').slice(0,3));
  shortWeek=t('weekShort').split(',');
  calendarFormats=['long','short'].flatMap(month=>[false,true].map(year=>new Intl.DateTimeFormat(tag,{day:'numeric',month,...year?{year:'numeric'}:{}})));
}
function t(key,params={}){
  if(/^wd[0-6]$/.test(key))return shortWeek[Number(key[2])];
  const value=translations[lang][key];
  if(typeof value!=='string')throw Error('Missing translation: '+lang+'/'+key);
  return value.replace(/{(\w+)}/g,(_,name)=>String(params[name]??''));
}
function noun(key,n){
  const words=t(key).split('~'),form=pluralRules.select(n);
  return words[form==='one'?0:form==='few'?1:words.length-1];
}
function fractionText(n,total){return t('outOf',{n,total});}
localizeFormats();
const $ = id=> document.getElementById(id);
const $$ = (selector,root=document)=>[...root.querySelectorAll(selector)];
const make = (name,cls,value) => {
  const el=document.createElement(name);
  if (cls) el.className=cls;
  if (value!==undefined) el.textContent=value;
  return el;
};
const copy = value=>JSON.parse(JSON.stringify(value));
const clamp = (x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const two = n=>String(n).padStart(2,'0');
const dayKey = date=>[date.getFullYear(),two(date.getMonth()+1),two(date.getDate())].join('-');
const newDay = ()=>dayKey(new Date());
const asDate = key=>{
  const [y,m,d]=key.split('-').map(Number);
  return new Date(y,m-1,d,12);
};
const shift = (key,n)=>{
  const d=asDate(key); d.setDate(d.getDate()+n);return dayKey(d);
};
const weekIndex = key=>(asDate(key).getDay()+6)%7;
const mondayOf = key=>shift(key,-weekIndex(key));
const firstOf = key=>key.slice(0,7)+'-01';
const addMonth = (key,step)=>{
  const date=asDate(firstOf(key)); date.setMonth(date.getMonth()+step); return dayKey(date);
};
const lastOf = key=>shift(addMonth(key,1),-1);
const cap = str=>str[0].toUpperCase()+str.slice(1);
const dateOnly=(key,short=false,includeYear=false)=>{
  const fmt=calendarFormats[(short?2:0)+(includeYear?1:0)];
  return fmt.format(asDate(key)).replace(/\s+[гр]\.$/u,'').replace(/\.$/,'');
};
const displayDay=(key,withYear=true)=>daysFull[weekIndex(key)]+', '+dateOnly(key,false,withYear);
const displayMonth=key=>months[Number(key.slice(5,7))-1]+' '+key.slice(0,4);
const number=n=>countFormatter.format(n);
const setsLabel=n=>number(n)+' '+noun('setsN',n);
const roundWord=n=>noun('roundsN',n);
const roundsLabel=n=>number(n)+' '+roundWord(n);
const daysLabel=n=>number(n)+' '+noun('daysN',n);
const movesLabel=n=>number(n)+' '+noun('movesN',n);
const timeText=s=>two(Math.floor(s/60))+':'+two(s%60);
const durationText=s=>[
  [Math.floor(s/3600),t('hour')],[Math.floor(s%3600/60),t('min')],[s%60,t('sec')]
].filter(pair=>pair[0]).map(([v,u])=>v+' '+u).join(' ')||'0 '+t('sec');
const qtyLabel=(n,unit,verbose=false)=>unit==='s'?durationText(n):number(n)+(verbose?' '+noun('repsN',n):'');
// Weight is optional. Leave it absent when the user has not recorded a load.
const validKg=kg=>Number.isFinite(kg)&&kg>=0&&kg<=9999.99&&Math.round(kg*100)/100===kg;
function readKg(value){
  const raw=value.trim();
  if(!raw)return undefined;
  if(!/^(?:\d+(?:[.,]\d{0,2})?|[.,]\d{1,2})$/.test(raw))return NaN;
  const kg=Number(raw.replace(',','.'));
  return validKg(kg)?kg:NaN;
}
const kgLabel=kg=>number(kg)+' '+t('kg');
const kgInput=kg=>kg==null?'':kg.toLocaleString(tag,{useGrouping:false,maximumFractionDigits:2});
const setLabel=(qty,unit,kg,verbose=true)=>kg==null?qtyLabel(qty,unit,verbose):number(qty)+' × '+kgLabel(kg);
const makeSet=(qty,kg)=>kg==null?qty:{qty,kg};
const setQty=value=>typeof value==='number'?value:value.qty;
const setWeight=value=>typeof value==='number'?undefined:value.kg;
const plannedSets=(item,plan)=>item.targets?.length??plan.rounds;
const scheduledRounds=plan=>Math.max(0,...plan.items.map(item=>plannedSets(item,plan)));
const plannedTotal=plan=>plan.items.reduce((total,it)=>total+plannedSets(it,plan),0);
const targetAt=(item,index)=>item.targets?.[Math.min(index,item.targets.length-1)]??item;
function goalsLabel(item,unit){
  if(!item.targets)return setLabel(item.qty,unit,item.kg);
  const weights=item.targets.map(s=>s.kg).filter(w=>w!=null);
  if(!weights.length)return setsLabel(item.targets.length);
  const min=Math.min(...weights),max=Math.max(...weights);
  return setsLabel(item.targets.length)+' · '+(min===max?'':number(min)+'–')+kgLabel(max);
}
const sum = row=>row.reduce((a,b)=>a+b,0);
const firstDay='1900-01-01';
const MAX_ITEMS=12, MAX_ROUNDS=20;
const defaults={
  push:{get name(){return t('push')},art:'push',unit:'rep',qty:20},
  abs:{get name(){return t('abs')},art:'abs',unit:'rep',qty:10},
  squat:{get name(){return t('squat')},art:'squat',unit:'rep',qty:15},
  plank:{get name(){return t('plank')},art:'plank',unit:'s',qty:30},
  lunge:{get name(){return t('lunge')},art:'lunge',unit:'rep',qty:12},
  pull:{get name(){return t('pull')},art:'pull',unit:'rep',qty:5},
  jack:{get name(){return t('jack')},art:'jack',unit:'s',qty:30},
  bridge:{get name(){return t('bridge')},art:'bridge',unit:'rep',qty:15},
  bench:{get name(){return t('bench')},art:'bench',unit:'rep',qty:10,strength:true},
  overhead:{get name(){return t('overhead')},art:'overhead',unit:'rep',qty:10,strength:true},
  deadlift:{get name(){return t('deadlift')},art:'deadlift',unit:'rep',qty:10,strength:true},
  curl:{get name(){return t('curl')},art:'curl',unit:'rep',qty:10,strength:true}
};
const arts=[...Object.keys(defaults),'dumbbell','stopwatch'];
const looks=[
  {id:'base',get title(){return t('look_base')},level:1,color:'#c1fa58',trim:'#fdfefa'},
  {id:'sky',get title(){return t('look_sky')},level:1,color:'#72deff',trim:'#fcffff'},
  {id:'speed',get title(){return t('look_speed')},level:2,color:'#ffae59',trim:'#fffaf3'},
  {id:'phones',get title(){return t('look_phones')},level:3,color:'#c5a6ff',trim:'#ffffff'},
  {id:'cap',get title(){return t('look_cap')},level:5,color:'#96efcc',trim:'#fffefa'},
  {id:'crown',get title(){return t('look_crown')},level:8,color:'#ffde54',trim:'#fff9da'},
  {id:'cosmos',get title(){return t('look_cosmos')},level:12,color:'#ffa3da',trim:'#fffefa'},
  {id:'neon',get title(){return t('look_neon')},challenge:true,color:'#57f7cd',trim:'#fffefa'},
  {id:'newyear',get title(){return t('look_newyear')},challenge:true,color:'#78ffda',trim:'#f9ffff'}
];
const stock=(n=5,p=20,a=10,rest=60)=>({rounds:n,rest,off:false,items:[{id:'push',qty:p},{id:'abs',qty:a}]});
const standard=stock();
const makeState=()=>({format:'temp-2',rules:{},days:{},custom:{},hero:{name:'Темп',look:'auto',named:false},rest:60,sound:true});
let state=makeState();
let today=newDay(), selected=today, currentView='day', activeMonth=firstOf(today);
let undoStack=[];
const namesOf=(id,source=state)=>Object.hasOwn(defaults,id)?defaults[id]:source.custom[id];
const qtyMax=unit=>unit==='s'?3600:999;
const scheduleCache=new WeakMap();
function timeline(source){
  if (!scheduleCache.has(source.rules)){
    const index=Array.from({length:7},()=>[]);
    for (const date of Object.keys(source.rules).sort()){
      for(const [d,plan] of Object.entries(source.rules[date])) index[Number(d)].push({date,plan});
    }
    scheduleCache.set(source.rules,index);
  }
  return scheduleCache.get(source.rules);
}
function planOn(key,source=state,weekday=weekIndex(key)){
  const changes=timeline(source)[weekday];
  let low=0, high=changes.length;
  while(low<high){
    const mid=(low+high)>>>1;
    if(changes[mid].date<=key) low=mid+1; else high=mid;
  }
  return low ? changes[low-1].plan : standard;
}
function stats(key,source=state){
  const plan=planOn(key,source),record=source.days[key]||{};
  const items=plan.off?[]:plan.items.map(goal=>{
    const {id,targets}=goal,goalN=plannedSets(goal,plan);
    const meta=namesOf(id,source),entries=record[id]||[],row=entries.map(setQty);
    const n=row.length,amount=sum(row);
    const {qty,kg}=targetAt(goal,n);
    const loads=entries.map(setWeight),hasLoads=loads.some(v=>v!=null);
    // Sum integer hundredths of kg so 3 × 1.15 kg is exactly 3.45 kg.
    const volume=loads.reduce((total,v,i)=>total+(v==null?0:Math.round(v*100)*row[i]),0);
    const trackWeight=meta.unit==='rep' && (!!targets||meta.strength||kg!=null||hasLoads||!!defaults[meta.art]?.strength);
    const limit=targets?sum(targets.map(s=>s.qty)):trackWeight?goalN*qty:amount+(goalN-n)*qty;
    return {...meta,id,qty,kg,targets,goalN,row,loads,hasLoads,volume,trackWeight,n,amount,limit};
  });
  const n=plan.off?0:scheduledRounds(plan);
  const counts=items.map(item=>item.n);
  const sets=sum(counts),total=plan.off?0:plannedTotal(plan),finished=!!total && sets===total;
  // A shorter exercise drops out after its own last set.
  const done=items.reduce((round,it)=>it.n<it.goalN?Math.min(round,it.n):round,n);
  const pending=items.filter(item=>item.n===done&&item.n<item.goalN);
  const percent=finished?100:total?Math.min(99,Math.round(100*sets/total)):0;
  return {key,plan,record,items,n,counts,sets,total,finished,done,pending,percent,off:plan.off};
}
const validDay=key=>/^\d{4}-\d{2}-\d{2}$/.test(key) && key>=firstDay && dayKey(asDate(key))===key;
const whole=(v,max,min=1)=>Number.isInteger(v) && v>=min && v<=max;
const object=v=>!!v && typeof v==='object' && !Array.isArray(v);
const tidyText=(s,max)=>typeof s==='string' && s.trim().length>0 && s.length<=max && !/[\x00-\x1f\x7f]/.test(s);
const validArt=art=>arts.includes(art);
const validCustomId=id=>/^u[a-z0-9]{6,30}$/.test(id);
function validSet(value,unit){
  if(typeof value==='number')return whole(value,qtyMax(unit));
  return unit==='rep'&&object(value)&&whole(value.qty,qtyMax('rep'))&&validKg(value.kg);
}
function readPlanItem(item,unit){
  check(whole(item.qty,qtyMax(unit)));
  if(item.kg===undefined)return {qty:item.qty};
  check(unit==='rep'&&validKg(item.kg));
  return {qty:item.qty,kg:item.kg};
}
function check(ok){if(!ok) throw Error('Invalid backup');}
function classic(raw){
  const legacy=JSON.parse(raw);
  check(legacy.format==='temp-1' && object(legacy.plans) && object(legacy.days) && [30,60,90,120].includes(legacy.rest));
  const result=makeState();
  result.rest=legacy.rest;
  for(const [date,values] of Object.entries(legacy.plans)){
    check(validDay(date) && Array.isArray(values) && values.length===3 && values.every((v,i)=>whole(v,i?999:20)));
    const day=stock(...values,legacy.rest);
    result.rules[date]=Object.fromEntries(shortWeek.map((_,i)=>[i,copy(day)]));
  }
  for(const [key,record] of Object.entries(legacy.days)){
    check(validDay(key) && Array.isArray(record) && record.length===2);
    const plan=planOn(key,result);
    check(record.every(r=>Array.isArray(r) && r.length<=plan.rounds && r.every(v=>whole(v,999))));
    const [push,abs]=record;
    if(push.length||abs.length)result.days[key]={...(push.length?{push}:{}),...(abs.length?{abs}:{})};
  }
  return result;
}
function validatePlan(plan,source){
  check(object(plan) && whole(plan.rounds,MAX_ROUNDS) && whole(plan.rest,600,0) && typeof plan.off==='boolean' &&
        Array.isArray(plan.items) && whole(plan.items.length,MAX_ITEMS));
  const used=new Set();
  const items=plan.items.map(item=>{
    check(object(item) && typeof item.id==='string' && (Object.hasOwn(defaults,item.id)||Object.hasOwn(source.custom,item.id)));
    check(!used.has(item.id));
    used.add(item.id);
    const unit=namesOf(item.id,source).unit;
    if(item.targets!==undefined){
      check(Array.isArray(item.targets) && whole(item.targets.length,MAX_ROUNDS));
      const targets=item.targets.map(target=>{
        check(object(target));return readPlanItem(target,unit);
      });
      return {id:item.id,...targets[0],targets};
    }
    return {id:item.id,...readPlanItem(item,unit)};
  });
  return {rounds:plan.rounds,off:plan.off,rest:plan.rest,items};
}
// A 3.1 tab or a 3.1 backup reader can still open the log and show the base Neon look.
function encodeState(data,space){
  if(data.hero.look!=='newyear')return JSON.stringify(data,null,space);
  return JSON.stringify({...data,hero:{...data.hero,look:'neon',variant:'newyear'}},null,space);
}
function decode(raw){
  const file=JSON.parse(raw);
  check(object(file));
  if (file.format==='temp-1') return classic(raw);
  check(['temp-2','temp-3','temp-4'].includes(file.format) && object(file.rules) && object(file.days) && object(file.custom) && object(file.hero));
  check([30,60,90,120].includes(file.rest) && typeof file.sound==='boolean' && tidyText(file.hero.name,24));
  check(file.hero.look==='auto'||looks.some(l=>l.id===file.hero.look));
  const data=makeState();
  data.format=file.format;
  data.hero={name:file.hero.name.trim(),look:file.hero.look,named:file.hero.named===true||file.hero.name!=='Темп'};data.sound=file.sound;data.rest=file.rest;
  if(file.hero.look==='neon' && file.hero.variant==='newyear')data.hero.look='newyear';
  for(const [id,item] of Object.entries(file.custom)){
    check(validCustomId(id) && object(item) && tidyText(item.name,36) && validArt(item.art) &&
      ['rep','s'].includes(item.unit) && whole(item.qty,qtyMax(item.unit)));
    data.custom[id]={name:item.name.trim(),art:item.art,unit:item.unit,...readPlanItem(item,item.unit)};
    if(item.kg!==undefined||defaults[item.art]?.strength)data.format='temp-3';
  }
  let advanced=file.format==='temp-4';
  if(file.templates!==undefined){
    check(object(file.templates));
    data.templates={};
    for(const [slot,packet] of Object.entries(file.templates)){
      check(slot==='home'||slot==='gym');
      const {plan,custom}=unpackRoutine(packet);
      data.templates[slot]=packRoutine(plan,custom);
    }
    advanced=true;
  }
  if(file.equipment!==undefined){
    data.equipment=readEquipment(file.equipment);
    advanced=true;
  }
  for(const [key,changes] of Object.entries(file.rules)){
    check(validDay(key) && object(changes));
    data.rules[key]={};
    for(const [index,plan] of Object.entries(changes)){
      check(/^[0-6]$/.test(index));
      const clean=validatePlan(plan,data);
      data.rules[key][index]=clean;
      if(clean.items.some(it=>it.targets||it.kg!==undefined||defaults[it.id]?.strength))data.format='temp-3';
      if(clean.items.some(it=>it.targets&&namesOf(it.id,data).unit==='s'))advanced=true;
    }
  }
  for(const [key,record] of Object.entries(file.days)){
    check(validDay(key) && object(record));
    const plan=planOn(key,data);
    check(!plan.off);
    const newRecord={};
    for(const [id,row] of Object.entries(record)){
      const item=plan.items.find(it=>it.id===id);
      check(item && Array.isArray(row) && row.length<=plannedSets(item,plan));
      const unit=namesOf(id,data).unit;
      check(row.every(v=>validSet(v,unit)));
      if(row.length)newRecord[id]=row.map(v=>{
        if(typeof v==='number')return v;
        data.format='temp-3';
        return makeSet(v.qty,v.kg);
      });
    }
    if(Object.keys(newRecord).length)data.days[key]=newRecord;
  }
  if(advanced)data.format='temp-4';
  return data;
}
// Experience is derived from saved sets. Correcting a mistake never awards duplicate points.
const baseXP=level=>100*(level-1)+25*(level-1)*(level-2)/2;
function levelFor(xp){
  let level=1;
  while(baseXP(level+1)<=xp)level++;
  return level;
}
const awardCatalog=[
  {id:'go',get name(){return t('award_go')},get desc(){return t('goal_go')},goal:1,key:'sets',icon:'bolt'},
  {id:'done',get name(){return t('award_done')},get desc(){return t('goal_done')},goal:1,key:'fullDays',icon:'flag'},
  {id:'five',get name(){return t('award_five')},get desc(){return t('goal_five')},goal:5,key:'rounds',icon:'hand'},
  {id:'mix',get name(){return t('award_mix')},get desc(){return t('goal_mix')},goal:3,key:'variety',icon:'mix'},
  {id:'chain',get name(){return t('award_chain')},get desc(){return t('goal_chain')},goal:3,key:'bestStreak',icon:'fire'},
  {id:'hundred',get name(){return t('award_hundred')},get desc(){return t('goal_hundred')},goal:100,key:'reps',icon:'hundred'},
  {id:'week',get name(){return t('award_week')},get desc(){return t('goal_week')},goal:7,key:'fullDays',icon:'medal'},
  {id:'orbit',get name(){return t('award_orbit')},get desc(){return t('goal_orbit')},goal:50,key:'rounds',icon:'planet'},
  {id:'champ',get name(){return t('award_champ')},get desc(){return t('goal_champ')},goal:30,key:'fullDays',icon:'cup'}
];
function hasTraining(from,before){
  if(!from||from>=before) return false;
  for(let key=from;key<before;key=shift(key,1)) if(!planOn(key).off) return true;
  return false;
}
let summaryMemo=null;
function invalidateSummary(){summaryMemo=null;}
function milestones(){
  if(summaryMemo && summaryMemo.date===today)return summaryMemo;
  const score={date:today,sets:0,rounds:0,reps:0,seconds:0,fullDays:0,activeDays:0,variety:0,streak:0,bestStreak:0,bestRounds:0,
    days:[],totals:{},best:{},dates:{},heaviest:{},unlocked:{},xp:0};
  let lastWin=null;
  for(const key of Object.keys(state.days).sort()){
    if(key>today) break;
    const day=stats(key);
    if(!day.sets)continue;
    score.days.push(key);
    score.activeDays++;
    score.sets+=day.sets;
    score.rounds+=day.done;
    if(day.done>score.bestRounds){score.bestRounds=day.done;score.dates.rounds=key;}
    for(const it of day.items){
      if(!it.amount)continue;
      score.totals[it.id]=(score.totals[it.id]||0)+it.amount;
      if(it.unit==='s')score.seconds+=it.amount;
      else score.reps+=it.amount;
      if(it.amount>(score.best[it.id]||0)){score.best[it.id]=it.amount;score.dates[it.id]=key;}
      it.loads.forEach((kg,i)=>{
        const best=score.heaviest[it.id];
        if(kg!=null&&(!best||kg>best.kg||kg===best.kg&&it.row[i]>best.qty))
          score.heaviest[it.id]={kg,qty:it.row[i],date:key};
      });
    }
    score.variety=Object.keys(score.totals).length;
    if(day.finished){
      score.fullDays++;
      score.streak=lastWin && !hasTraining(shift(lastWin,1),key)?score.streak+1:1;
      lastWin=key;
      if(score.streak>score.bestStreak){score.bestStreak=score.streak;score.dates.streak=key;}
    }
    for(const a of awardCatalog) if(!score.unlocked[a.id] && score[a.key]>=a.goal)score.unlocked[a.id]=key;
  }
  if(lastWin && hasTraining(shift(lastWin,1),today))score.streak=0;
  score.xp=score.sets*10+score.fullDays*25;
  score.level=levelFor(score.xp);
  score.week=challengeWeek(score.days,today);
  score.look=[...looks].reverse().find(l=>(l.challenge?!!score.week.earned:l.level<=score.level) && (state.hero.look===l.id ||
    (state.hero.look==='auto' && !l.challenge && l.id!=='sky')))||looks[0];
  return summaryMemo=score;
}
// Compare by exercise and set position. A missing set on a more recent day
// must not substitute set 1 for set 4 or accidentally compare with the future.
function previousSet(key,id,index,source=state){
  let date='';
  for(const d of Object.keys(source.days)){
    if(d<key&&d>date&&source.days[d][id]?.[index]!==undefined)date=d;
  }
  if(!date)return null;
  const entry=source.days[date][id][index];
  return {date,qty:setQty(entry),kg:setWeight(entry)};
}
function recordedRoutine(key,source=state){
  const day=stats(key,source);
  check(day.sets>0);
  const items=day.items.filter(it=>it.n).map(it=>{
    const targets=it.row.map((qty,i)=>it.loads[i]==null?{qty}:{qty,kg:it.loads[i]});
    return {id:it.id,...targets[0],targets};
  });
  return {off:false,rest:day.plan.rest,rounds:Math.max(...items.map(it=>it.targets.length)),items};
}

// The share format carries a single routine. Local IDs, account information,
// workout dates, completed sets, saved equipment and other plans never enter it.
// [version, rounds, rest, [[exercise, individual, [quantity, optional kg], ...], ...]]
function packRoutine(plan,custom){
  const clean=validatePlan(plan,{custom});
  check(!clean.off);
  return [1,clean.rounds,clean.rest,clean.items.map(item=>{
    const meta=custom[item.id];
    const identity=meta?[meta.name,meta.art,meta.unit]:item.id;
    const values=(item.targets||[item]).map(v=>v.kg==null?[v.qty]:[v.qty,v.kg]);
    return [identity,item.targets?1:0,...values];
  })];
}
function routineName(name){
  return name.trim().replace(/\s+/g,' ').toLowerCase();
}
function unpackRoutine(packet,local={},newId){
  check(Array.isArray(packet)&&packet.length===4&&packet[0]===1);
  const [,rounds,rest,rows]=packet;
  check(whole(rounds,MAX_ROUNDS)&&whole(rest,600,0)&&Array.isArray(rows)&&whole(rows.length,MAX_ITEMS));
  const custom=copy(local),used=new Set();
  const names=new Map(Object.entries(newId?{...defaults,...local}:local).map(([id,it])=>[routineName(it.name),id]));
  const items=rows.map((row,i)=>{
    check(Array.isArray(row)&&whole(row.length,MAX_ROUNDS+2,3));
    const [identity,each,...sets]=row;
    check(each===1||(each===0&&sets.length===1));
    let id=identity,unit,meta=null;
    if(typeof identity==='string'){
      check(Object.hasOwn(defaults,id));
      unit=defaults[id].unit;
    }else{
      check(Array.isArray(identity)&&identity.length===3);
      let [name,art,type]=identity;
      check(tidyText(name,36)&&validArt(art)&&['rep','s'].includes(type));
      name=name.trim();
      unit=type;
      const key=routineName(name);
      check(!used.has(key));
      used.add(key);
      const match=names.get(key);
      if(match&&custom[match]?.unit===unit)id=match;
      else{
        // A shared name must not rename an unrelated local exercise.
        let n=2;
        const original=name;
        while(names.has(routineName(name))){
          const suffix=' ('+(n++)+')';
          name=original.slice(0,36-suffix.length).trimEnd()+suffix;
        }
        id=newId?newId():'uplanxx'+i;
        check(validCustomId(id)&&!Object.hasOwn(custom,id));
        meta={name,art,unit};
        names.set(routineName(name),id);
      }
    }
    const targets=sets.map(s=>{
      check(Array.isArray(s)&&(s.length===1||s.length===2));
      return readPlanItem({qty:s[0],kg:s[1]},unit);
    });
    if(meta)custom[id]={...meta,...targets[0]};
    return {id,...targets[0],...(each?{targets}:{})};
  });
  return {plan:validatePlan({rounds,rest,off:false,items},{custom}),custom};
}
function encodeRoutine(packet){
  const chars=new TextEncoder().encode(JSON.stringify(packet));
  return btoa(String.fromCharCode(...chars)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeRoutine(code){
  check(typeof code==='string'&&code.length<=16384&&/^[\w-]+$/.test(code));
  const bytes=Uint8Array.from(atob(code.replace(/-/g,'+').replace(/_/g,'/')),ch=>ch.charCodeAt(0));
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}

// A line describes one exercise. Only accept explicit numbers. Space after
// a comma separates sets, while 82,5 remains a valid decimal weight.
function parseRoutineText(raw,order,rest,local={}){
  check(typeof raw==='string'&&raw.length<=12000&&['kg','rep','count'].includes(order));
  const rows=[],used=new Set();
  const nativeNames=new Map();
  for(const id of Object.keys(defaults)){
    for(const dict of Object.values(translations))nativeNames.set(routineName(dict[id]).replace(/ё/g,'е'),id);
  }
  const lines=raw.split(/\r?\n/);
  let max=0;
  for(let i=0;i<lines.length;i++){
    const line=lines[i].trim();
    if(!line)continue;
    try{
      check(rows.length<MAX_ITEMS);
      const parts=line.match(/^(.+?)\s*[:：]\s*(.+)$/);
      check(parts);
      const name=parts[1].trim().replace(/\s+/g,' '),key=routineName(name);
      check(tidyText(name,36));
      const known=Object.values(local).find(it=>routineName(it.name)===key);
      const id=known?null:nativeNames.get(key.replace(/ё/g,'е'));
      check(!used.has(id||key));
      used.add(id||key);
      const original=known||defaults[id];
      const timed=original?.unit==='s'||/(?:\d|\s)(?:с|s|sec|сек)\s*$/iu.test(parts[2]);
      const unit=timed?'s':'rep';
      check(!original||original.unit===unit);
      const identity=id||[known?.name||name,known?.art||(timed?'stopwatch':'dumbbell'),unit];
      const targets=[];
      const entries=parts[2].split(/[,;|]\s+|[;|]|,(?=\d)/g);
      // Preserve comma decimals for weighted sets even without a kg suffix.
      const values=/[xх×*]/iu.test(parts[2])?parts[2].split(/,\s+|[;|]/):entries;
      for(let value of values){
        value=value.trim().toLowerCase().replace(/\s+/g,'');
        if(timed)value=value.replace(/(?:с|s|sec|сек)$/u,'');
        const pair=value.split(/[xх×*]/u);
        check(pair.length<=2);
        let qty,mass,count=1;
        if(pair.length===1)qty=pair[0];
        else if(order==='count'){
          check(/^\d+$/.test(pair[0]));
          count=Number(pair[0]);qty=pair[1];
        }else{
          check(!timed);
          const kgFirst=/(?:kg|кг)$/.test(pair[0])||(!/(?:kg|кг)$/.test(pair[1])&&order==='kg');
          qty=pair[kgFirst?1:0];
          mass=readKg(pair[kgFirst?0:1].replace(/(?:kg|кг)$/,''));
          check(validKg(mass));
        }
        check(/^\d+$/.test(qty)&&whole(Number(qty),qtyMax(unit))&&whole(count,MAX_ROUNDS-targets.length));
        for(let j=0;j<count;j++)targets.push(mass==null?[Number(qty)]:[Number(qty),mass]);
      }
      max=Math.max(max,targets.length);
      rows.push([identity,1,...targets]);
    }catch{throw Object.assign(Error('Invalid exercise'),{line:i+1});}
  }
  check(rows.length);
  return [1,max,rest,rows];
}

function readEquipment(value){
  check(object(value)&&validKg(value.bar)&&Array.isArray(value.pairs)&&whole(value.pairs.length,12));
  const weights=new Set();
  const pairs=value.pairs.map(row=>{
    check(Array.isArray(row)&&row.length===2);
    const [kg,count]=row;
    check(validKg(kg)&&kg>0&&!weights.has(kg)&&whole(count,12,0));
    weights.add(kg);
    return [kg,count];
  });
  return {bar:value.bar,pairs};
}
// Bounded change-making on one side of the bar. Work in hundredths of kg,
// shrink by the common divisor, and choose the fewest plates at the heaviest
// reachable weight at or below the requested total.
function plateLoad(total,equipment){
  const {bar,pairs}=readEquipment(equipment);
  check(validKg(total)&&total>=bar);
  const cents=kg=>Math.round(kg*100);
  const limit=Math.floor((cents(total)-cents(bar))/2);
  const parts=pairs.filter(([kg,n])=>n&&cents(kg)<=limit).sort((a,b)=>b[0]-a[0]);
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const unit=parts.reduce((u,[kg])=>gcd(u,cents(kg)),0)||1;
  const max=Math.min(Math.floor(limit/unit),sum(parts.map(([kg,n])=>cents(kg)/unit*n)));
  const dp=new Uint8Array(max+1).fill(255);
  dp[0]=0;
  let bound=0;
  const picks=parts.map(([kg,n])=>{
    const cost=cents(kg)/unit,used=new Uint8Array(max+1);
    for(let i=0;i<n;i++){
      bound=Math.min(max,bound+cost);
      for(let v=bound;v>=cost;v--){
        if(dp[v-cost]+1<dp[v]){
          dp[v]=dp[v-cost]+1;
          used[v]=used[v-cost]+1;
        }
      }
    }
    return used;
  });
  let remaining=max;
  while(dp[remaining]===255)remaining--;
  const side=remaining*unit,load=[];
  for(let i=parts.length-1;i>=0;i--){
    const n=picks[i][remaining],kg=parts[i][0];
    if(n){load.unshift([kg,n]);remaining-=n*cents(kg)/unit;}
  }
  const weight=(cents(bar)+2*side)/100;
  return {weight,each:side/100,exact:weight===total,load};
}
const storeKey='temp.workout.v2';
const macSave=window.webkit?.messageHandlers?.tempoSave;
let nativeData=window.tempoSeed??null;
let lastStored=null, storageBlocked=false, outgoingNotice=0;
function icon(name){
  const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
  el.setAttribute('class','icon');el.setAttribute('aria-hidden','true');
  el.setAttribute('focusable','false');
  const use=document.createElementNS(el.namespaceURI,'use');
  use.setAttribute('href','#i-'+name);
  el.append(use);
  return el;
}
function iconTo(btn,name){
  btn.querySelector('use')?.setAttribute('href','#i-'+name);
}
function exerciseArt(art){
  return $('art-'+art).content.firstElementChild.cloneNode(true);
}
function labelButton(el,name){el.setAttribute('aria-label',name);el.title=name;}
function notify(text,millis=3000){
  clearTimeout(outgoingNotice);
  $('snack').textContent=text;
  $('snack').hidden=false;
  outgoingNotice=setTimeout(()=>{$('snack').hidden=true;},millis);
}
function message(el,text){el.textContent=text;el.hidden=!text;}
function openPanel(id){
  const el=$(id);
  if(!el.open)el.showModal();
  el.scrollTop=0;
}
function animate(el,name='pulse'){
  if(!el)return;
  el.classList.remove(name);void el.offsetWidth;el.classList.add(name);
}
function storageIssue(readError=false){
  storageBlocked=true;
  $('storage-warning').dataset.reason=readError?'read':'write';
  message($('storage-warning'),t(readError?'readError':'saveError'));
}
function readStorage(){
  if(storageBlocked)return false;
  let raw;
  try {raw=macSave?nativeData:localStorage.getItem(storeKey);}
  catch{storageIssue();return false;}
  if(raw===lastStored)return false;
  try{
    state=raw===null?makeState():decode(raw);
    lastStored=raw;undoStack=[];invalidateSummary();
    return true;
  }catch{storageIssue(true);return false;}
}
function persist(){
  invalidateSummary();
  if(storageBlocked)return false;
  try{
    const raw=encodeState(state);
    if(macSave){macSave.postMessage(raw);nativeData=raw;}
    else localStorage.setItem(storeKey,raw);
    lastStored=raw;return true;
  }catch{storageIssue();return false;}
}
if(macSave){
  document.documentElement.classList.add('mac');
  $('location-note').textContent=t('macNote');
  if(window.tempoReadError)storageIssue(true);
  addEventListener('tempo-save-error',()=>storageIssue());
}
readStorage();
if(!macSave && !lastStored && !storageBlocked){
  try{
    const original=localStorage.getItem('temp.workout.v1');
    if(original){state=classic(original);persist();}
  }catch{ /* A separate first-generation app may be unavailable in this browser. */ }
}

function simpleDayButton(key,inWeek=false){
  const day=make('button'), result=stats(key);
  const title=displayDay(key);
  const progress=result.off?', '+t('off'):result.finished?', '+t('complete'):result.percent?', '+t('dayPercent',{n:result.percent}):'';
  day.type='button';day.dataset.day=key;
  day.setAttribute(inWeek?'aria-description':'aria-label',title+progress);
  day.title=title+progress;
  if(key===today)day.setAttribute('aria-current','date');
  if(key>today||key<firstDay)day.disabled=true;
  if(result.finished)day.classList.add('full');
  else if(result.percent)day.classList.add('some');
  else if(result.off)day.classList.add('rest-day');
  const num=Number(key.slice(-2));
  if(inWeek){
    day.classList.add('week-day');
    day.setAttribute('aria-pressed',String(key===selected));
    day.append(make('small','',shortWeek[weekIndex(key)]),' ',make('b','',num));
  }else day.textContent=num;
  return day;
}
function segments(el,fractions,now,max,label){
  const n=fractions.length;
  if(el.childElementCount!==n){
    el.replaceChildren(...Array.from({length:n},()=>make('i')));
    el.classList.toggle('dense',n>7);
    el.classList.toggle('narrow',n>13);
  }
  Array.from(el.children).forEach((part,i)=>part.style.setProperty('--fraction',String(fractions[i])));
  el.setAttribute('aria-valuemax',String(max||1));
  el.setAttribute('aria-valuenow',String(now));
  el.setAttribute('aria-valuetext',label);
}
function drawHeading(){
  $('day-heading').textContent=selected===today?t('today'):selected===shift(today,-1)?t('yesterday'):t('workout');
  $('go-today').hidden=selected===today;
  document.querySelector('.date-block').classList.toggle('past',selected!==today);
  $('full-date').dateTime=selected;
  $('full-date').textContent=displayDay(selected,selected.slice(0,4)!==today.slice(0,4));
  const focused=$('week').contains(document.activeElement)?document.activeElement.dataset.day:'';
  const monday=mondayOf(selected);
  $('week').replaceChildren(...Array.from({length:7},(_,i)=>simpleDayButton(shift(monday,i),true)));
  if(focused)$('week').querySelector('[data-day="'+focused+'"]')?.focus({preventScroll:true});
}
function cardFor(it){
  const box=make('div');
  box.innerHTML=$('card-template').innerHTML.replaceAll('@@',it.id);
  const card=box.firstElementChild;
  card.querySelector('.exercise-top').append(exerciseArt(it.art));
  card.querySelector('h2').textContent=it.name;
  card.querySelector('.segments').setAttribute('aria-label',it.name);
  card.dataset.key=it.id;
  card.querySelector('.subtract').addEventListener('click',()=>mark(it.id,-1));
  card.querySelector('.add').addEventListener('click',()=>startLog(it.id));
  card.querySelector('.edit-sets').addEventListener('click',()=>openSetLog(it.id));
  card.querySelector('.logged-load').addEventListener('click',()=>openSetLog(it.id,'history'));
  return card;
}
function drawCards(day){
  const sig=JSON.stringify(day.items.map(it=>[it.id,it.name,it.art]));
  if($('exercises').dataset.structure!==sig){
    $('exercises').dataset.structure=sig;
    $('exercises').replaceChildren(...day.items.map(cardFor));
  }
  $('exercises').hidden=day.off;
  $('exercises').classList.toggle('solo',day.items.length===1);
  for(const item of day.items){
    const {id,n,qty,unit,amount,limit,row}=item;
    const complete=n>=item.goalN,mixed=row.some(value=>value!==qty),qtyText=unit==='s'?qty+' '+t('sec'):qty;
    $(id+'-caption').textContent=mixed
      ? complete?setsLabel(n)+' · '+t('done'):t('setsLeft',{sets:setsLabel(item.goalN-n),qty:qtyText})
      : t('setsOf',{sets:setsLabel(item.goalN),qty:qtyText});
    if(item.targets){
      $(id+'-caption').textContent=complete?setsLabel(n)+' · '+t('done'):
        t('setIndex',{n:n+1,total:item.goalN})+' · '+setLabel(qty,unit,item.kg);
    }else if(item.kg!=null)$(id+'-caption').textContent+=' · '+kgLabel(item.kg);
    labelButton($(id+'-sets'),item.name+' · '+$(id+'-caption').textContent+' · '+t('editSets'));
    const logged=$(id+'-load');
    logged.hidden=!(item.hasLoads||item.trackWeight&&n);
    if(!logged.hidden){
      const last=setLabel(row[n-1],unit,item.loads[n-1]),summary=make('span','load-summary');
      const vary=item.hasLoads&&item.loads.every(v=>v!=null)&&new Set(item.loads).size>1;
      const list=item.loads.map(v=>v==null?'—':number(v));
      const progression=(list.length>5?[list[0],'…',...list.slice(-3)]:list).join(' → ')+' '+t('kg');
      summary.append(make('strong','',vary?progression:t('lastSetLogged')+' · '+last));
      if(item.hasLoads)summary.append(make('span','',t('volume')+' · '+kgLabel(item.volume/100)));
      logged.replaceChildren(summary,icon('next'));
      labelButton(logged,item.name+' · '+t('editSets')+' · '+Array.from(summary.children,part=>part.textContent).join(', '));
    }
    const displayed=val=>unit==='s' && limit>=600 ? timeText(val):String(val);
    const v=displayed(amount),goal=displayed(limit);
    $(id+'-count').textContent=v;
    $(id+'-limit').textContent=goal+(unit==='s' && limit<600?' '+t('sec'):'');
    const length=v.length+goal.length+(unit==='s'&&limit<600?1:0);
    const totals=$(id+'-count').parentElement;
    totals.classList.toggle('long',length>6);
    totals.classList.toggle('longer',length>8);
    totals.classList.toggle('extra',length>10);
    $(id+'-card').classList.toggle('wide-numbers',length>6||qty>99||unit==='s');
    $(id+'-card').classList.toggle('timed-card',unit==='s');
    const minus=$(id+'-minus'),plus=$(id+'-plus');
    minus.disabled=n===0;
    labelButton(minus,item.name+', '+t('removeSet')+(n?' ('+setLabel(row[n-1],unit,item.loads[n-1],false)+')':''));
    plus.disabled=complete;
    iconTo(plus,complete?'check':'plus');
    plus.querySelector('span').textContent=complete?'':unit==='s'&&qty>=600?timeText(qty):qtyText;
    labelButton(plus,item.name+', '+(complete?t('complete'):t('addSet')+', '+setLabel(qty,unit,item.kg)));
    const label=t('setIndex',{n,total:item.goalN})+', '+fractionText(qtyLabel(amount,unit),qtyLabel(limit,unit));
    segments($(id+'-segments'),Array.from({length:item.goalN},(_,i)=>i<n?1:0),item.trackWeight?n:amount,item.trackWeight?item.goalN:limit,label);
  }
}
function scoreText(day){
  return day.off?t('restDay'):(t('roundIndex',{n:day.done,total:day.n})+'. '+day.items.map(it=>it.name+' '+fractionText(qtyLabel(it.amount,it.unit),qtyLabel(it.limit,it.unit))).join('. ')+'.');
}
function draw(){
  drawHeading();
  const day=stats(selected),uneven=day.items.some(it=>it.goalN>day.done&&it.n>day.done);
  const hero=$('hero');
  hero.classList.toggle('complete',day.finished);
  hero.classList.toggle('off',day.off);
  $('goal-name').textContent=day.off?t('offTitle'):day.finished?t('great'):t('dayProgress');
  iconTo(document.querySelector('.goal-name'),day.off?'rest':day.finished?'star':'target');
  $('day-off').hidden=!day.off;
  $('off-to-plan').hidden=selected!==today;
  for(const id of ['big-score','day-meter','day-actions'])$(id).hidden=day.off;
  $('rounds-done').textContent=day.done;
  $('rounds-goal').textContent=day.n;
  $('rounds-unit').textContent=roundWord(day.n);
  $('big-score').classList.toggle('double',day.n>9);
  $('percentage').textContent=day.percent+'%';
  segments($('all-segments'),Array.from({length:day.n},(_,i)=>day.items.filter(it=>it.n>i).length/day.items.filter(it=>it.goalN>i).length),day.percent,100,day.percent+'%. '+scoreText(day));
  $('add-round').disabled=day.finished||day.off;
  $('round-text').textContent=day.finished?t('planDone'):uneven?t('finishRound'):t('logRound');
  const desc=day.finished?t('allDone'):day.pending.map(it=>it.name+' · '+setLabel(it.qty,it.unit,it.kg)).join(', ');
  $('add-round').title=desc;
  $('add-round').setAttribute('aria-description',desc);
  $('undo').hidden=undoStack.length===0;
  $('start-workout').hidden=selected!==today;
  $('repeat-day').hidden=selected>=today||!day.sets;
  const toProfile=day.finished;
  iconTo($('start-workout'),toProfile?'star':'play');
  $('start-label').textContent=toProfile?t('rewards'):session && session.day===today?t('resume'):t('workout');
  $('start-workout').title=toProfile?t('heroAwards'):t('guided');
  $('start-workout').setAttribute('aria-haspopup',String(!toProfile));
  drawRunner($('day-hero'),milestones().look);
  drawCards(day);
  const promoButton=$('day-challenge');
  const winter=featuredReward(today)==='newyear';
  promoButton.classList.toggle('winter',winter);
  iconTo(promoButton,winter?'snow':'bolt');
  promoButton.classList.toggle('achieved',!!milestones().week.earned);
  labelButton(promoButton,t('inviteIntro')+' · '+milestones().week.completed.size+' / 3');
  if($('challenge').open)drawChallenge();
}
function showDay(key,announce=true){
  if(key>today||key<firstDay)return;
  if(key!==selected)undoStack=[];
  selected=key;$('hero').classList.remove('pulse');
  draw();
  if(announce)$('status').textContent=displayDay(selected)+'. '+scoreText(stats(selected));
}
function changeView(view,settings={}){
  if(!['day','progress','plan','hero'].includes(view))return;
  currentView=view;
  for(const btn of $$('.tabs button[data-view]')){
    const chosen=btn.dataset.view===view;
    $('view-'+btn.dataset.view).hidden=!chosen;
    if(chosen)btn.setAttribute('aria-current','page');
    else btn.removeAttribute('aria-current');
  }
  document.title=view==='day'?t('seoTitle'):t('brand')+' — '+$('nav-'+view).textContent.trim();
  if(view==='day')showDay(settings.key||today,false);
  if(view==='progress')drawProgress();
  if(view==='plan')openPlanner(settings.weekday);
  if(view==='hero'){
    $('nav-hero').querySelector('.new-badge').hidden=true;
    drawProfile();
  }
  window.scrollTo({top:0,behavior:'instant'});
  document.querySelector('main').scrollTop=0;
  if(settings.awards)requestAnimationFrame(()=>$('trophies').scrollIntoView({block:'start'}));
}
function rerender(){
  draw();
  if(currentView==='progress')drawProgress();
  if(currentView==='hero')drawProfile();
  if(currentView==='plan')openPlanner();
  if($('history').open)drawMonth();
}
function mark(kind,step=1,fromGuide=false,actual=null){
  if(readStorage()){onDataChange();return null;}
  if(refreshDay())return null;
  if(selected>today)return null;
  const before=stats(selected);
  if(before.off)return null;
  const old=milestones();
  let next=copy(before.record);
  if(kind==='undo'){
    if(!undoStack.length)return null;
    next=undoStack.pop();
  }else{
    if(kind==='round'){
      if(before.finished)return null;
      for(const item of before.pending){
        const value=actual?actual.values[item.id]:makeSet(item.qty,item.kg);
        if(!validSet(value,item.unit))return null;
        (next[item.id]??=[]).push(value);
      }
    }else{
      const item=before.items.find(it=>it.id===kind);
      if(!item)return null;
      const row=next[kind]??=[];
      if(step<0 && row.length)row.pop();
      else if(step>0){
        const value=actual?actual.values[kind]:makeSet(item.qty,item.kg);
        if(!validSet(value,item.unit))return null;
        if(actual?.index!=null){
          if(!whole(actual.index,row.length-1,0))return null;
          row[actual.index]=value;
        }else if(row.length<item.goalN)row.push(value);
        else return null;
      }else return null;
      if(!row.length)delete next[kind];
    }
    undoStack.push(copy(before.record));
    if(undoStack.length>300)undoStack.shift();
  }
  if(Object.keys(next).length)state.days[selected]=next;else delete state.days[selected];
  if(state.format==='temp-2'&&Object.values(next).some(row=>row.some(v=>typeof v!=='number')))state.format='temp-3';
  if(!fromGuide && selected===today && session)endSession();
  persist();
  draw();
  const after=stats(selected),now=milestones();
  const fresh=awardCatalog.filter(a=>now.unlocked[a.id]&&!old.unlocked[a.id]);
  if(kind!=='undo' && step>0){
    animate($('hero'));
    const won=!old.week.earned && now.week.earned;
    if(fresh.length || old.level<now.level || won){
      $('nav-hero').querySelector('.new-badge').hidden=false;
      if(!fromGuide){
        if(won)notify(t('neonEarned'));
        else if(now.level>old.level)notify(t('newLevel',{n:now.level})+' · '+number(now.xp)+' XP');
        else notify(t('unlocked',{name:fresh[0].name})+(fresh.length>1?' '+t('moreAwards',{n:fresh.length-1}):''));
      }
    }
  }
  after.items.forEach((it,i)=>{if(it.amount!==before.items[i].amount)animate($(it.id+'-count'),'bump');});
  $('status').textContent=(kind==='undo'?t('undone')+'. ':after.finished?t('planComplete')+' ':'')+scoreText(after);
  return {before,after,old,now,fresh};
}
let draft=null, editingMove=null, changingDay=null, arranging=false, chosenDays=new Set();
const nextDate=day=>shift(today,(day-weekIndex(today)+7)%7);
const regularPlan=day=>planOn(day===weekIndex(today)?shift(today,7):nextDate(day));
function startDraft(day){
  draft={day,plan:copy(regularPlan(day)),custom:copy(state.custom),changed:false};
  arranging=false;
  openPlanner();
}
function selectDay(day){
  if(day===draft?.day)return;
  if(draft?.changed){changingDay=day;openPanel('discard');return;}
  startDraft(day);
}
function draftItem(id){return defaults[id]||draft.custom[id];}
function describeSchedule(option,routine,daysName){
  const varied=routine.items.some(it=>it.targets);
  const count=plannedTotal(routine);
  const desc=routine.off?t('off'):roundsLabel(scheduledRounds(routine))+', '+movesLabel(routine.items.length)+(varied?', '+setsLabel(count):'');
  const more=option.querySelector('small');
  more.classList.toggle('varied',varied&&!routine.off);
  if(varied&&!routine.off){
    const compact=make('span','short-total');
    compact.append(icon('list'),number(count));
    more.replaceChildren(make('span','full-total',setsLabel(count)),compact);
  }else more.textContent=routine.off?t('rest'):routine.items.length+' × '+routine.rounds;
  option.title=daysName+', '+desc;
  option.setAttribute('aria-description',option.title);
}
function markDraft(){
  draft.changed=true;$('choose-days').textContent=t('savePlan');$('choose-days').append(icon('arrow'));
}
function openPlanner(day){
  if(!draft){startDraft(day??weekIndex(today));return;}
  if(Number.isInteger(day)&&day!==draft.day){selectDay(day);return;}
  const plan=draft.plan;
  const nodes=shortWeek.map((abbr,d)=>{
    const option=make('button','schedule-day');
    const routine=d===draft.day?plan:regularPlan(d);
    option.dataset.weekday=d;
    option.setAttribute('aria-pressed',String(d===draft.day));
    if(routine.off)option.classList.add('off');
    if(d===weekIndex(today))option.classList.add('is-today');
    const dayName=make('span','day-name',daysFull[d]);
    const short=make('span','day-short',abbr);
    option.append(dayName,short,make('small'));
    describeSchedule(option,routine,daysFull[d]);
    option.addEventListener('click',()=>selectDay(d));return option;
  });
  $('schedule-days').replaceChildren(...nodes);
  $('editing-day').textContent=daysFull[draft.day];
  $('plan-off').checked=plan.off;
  $('routine').hidden=plan.off;
  $('off-message').hidden=!plan.off;
  const allIndividual=plan.items.length>0&&plan.items.every(it=>it.targets);
  if(allIndividual)plan.rounds=scheduledRounds(plan);
  $('plan-rounds').disabled=allIndividual;
  $('plan-rounds').value=plan.rounds??'';
  $('plan-rest').value=plan.rest??'';
  $('choose-days').textContent=draft.changed?t('savePlan'):t('applyTo');
  $('choose-days').append(icon('arrow'));
  renderRoutine();reviewDraft();
}
function reviewDraft(){
  const p=draft.plan;
  let error='';
  if(!p.off){
    if(!whole(p.rounds,MAX_ROUNDS))error=t('invalidRounds');
    else if(!whole(p.rest,600,0))error=t('invalidRest');
    else if(!p.items.length)error=t('emptyPlan');
  }
  $$('[data-field]').forEach(btn=>{
    const f=$('plan-'+btn.dataset.field),dir=Number(btn.dataset.delta);
    btn.disabled=f.disabled||(dir<0?f.valueAsNumber<=Number(f.min):f.valueAsNumber>=Number(f.max));
  });
  message($('edit-error'),error);
  $('routine-size').textContent=p.off?t('restDay'):error?'':t('setsDay',{sets:setsLabel(plannedTotal(p))});
  const active=$('schedule-days').querySelector('[aria-pressed=true]');
  if(!error&&active)describeSchedule(active,p,daysFull[draft.day]);
  $('choose-days').disabled=!!error;
  $('share-plan').disabled=!!error||p.off;
  return !error;
}
function renderRoutine(){
  const rows=draft.plan.items;
  if(rows.length<2)arranging=false;
  $('sort-items').hidden=rows.length<2;
  $('sort-items').setAttribute('aria-pressed',String(arranging));
  $('sort-items').replaceChildren(icon(arranging?'check':'sort'),arranging?t('done'):t('order'));
  $('new-item').hidden=arranging||rows.length>=MAX_ITEMS;
  $('custom-count-note').hidden=!rows.some(it=>it.targets);
  const blocks=rows.map((entry,index)=>{
    const {id,kg,targets}=entry;
    const item=draftItem(id),row=make('div','edit-row');
    const btn=make('button','routine-item');
    btn.dataset.move=id;
    btn.classList.toggle('has-kg',kg!=null||!!targets);
    btn.append(exerciseArt(item.art),make('strong','',item.name),make('span','',goalsLabel(entry,item.unit)));
    btn.disabled=arranging;
    row.append(btn);
    if(!arranging){
      btn.append(icon('edit'));
      btn.addEventListener('click',()=>editMove(id,true));
    }else{
      const reorder=make('div','reorder');
      for(const delta of [-1,1]){
        const step=make('button','action-small'),to=index+delta;
        const arrow=delta===1?'down':'up';
        step.append(icon(arrow));
        labelButton(step,item.name+', '+t(delta===1?'moveDown':'moveUp'));
        step.disabled=to<0||to>=rows.length;
        step.addEventListener('click',()=>{
          [rows[index],rows[to]]=[rows[to],rows[index]];markDraft();renderRoutine();
          const controls=$$('.edit-row')[to].querySelectorAll('button.action-small');
          const preferred=controls[delta===1?1:0];
          (preferred.disabled?controls[delta===1?0:1]:preferred).focus({preventScroll:true});
        });
        reorder.append(step);
      }
      row.append(reorder);
    }
    return row;
  });
  $('routine-items').replaceChildren(...blocks);
}
function drawOverview(){
  const list=[];
  for(let n=0;n<7;n++){
    const date=shift(today,n),p=planOn(date);
    const piece=make('button','preview-day');
    const info=make('span');
    const day=daysFull[weekIndex(date)]+', '+dateOnly(date,true);
    const moves=p.off?t('off'):p.items.map(it=>namesOf(it.id).name+' '+goalsLabel(it,namesOf(it.id).unit)).join(' · ');
    info.append(make('strong','',day),make('small','',moves));
    piece.append(info,make('span','preview-n',p.off?'':roundsLabel(scheduledRounds(p))),icon('next'));
    piece.addEventListener('click',()=>{$('overview').close();selectDay(weekIndex(date));});
    list.push(piece);
  }
  $('week-overview').replaceChildren(...list);
  openPanel('overview');
}
function openLibrary(){
  const ids=draft.plan.items.map(row=>row.id), all={...draft.custom,...defaults};
  const cards=[];
  for(const [id,exercise] of Object.entries(all)){
    const row=make('button','library-item');
    row.dataset.library=id; row.disabled=ids.includes(id);
    if(exercise.strength||exercise.kg!=null||exercise.unit==='rep'&&
       (defaults[exercise.art]?.strength||exercise.art==='dumbbell'))row.dataset.strength='true';
    const caption=make('span');
    caption.append(make('strong','',exercise.name),make('small','',row.disabled?t('already'):setLabel(exercise.qty,exercise.unit,exercise.kg)));
    row.append(exerciseArt(exercise.art),caption,icon(row.disabled?'check':'plus'));
    row.addEventListener('click',()=>editMove(id,false));
    cards.push(row);
  }
  $('library-options').replaceChildren(...cards);
  filterLibrary('all');
  openPanel('library');
}
function filterLibrary(category){
  for(const button of $$('#library-filter button'))
    button.setAttribute('aria-pressed',String(button.dataset.equipment===category));
  for(const row of $$('#library-options button'))
    row.hidden=category==='weights'&&!row.dataset.strength;
}
const nextUid=()=> 'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function editMove(id,inPlan){
  const creating=!id, native=Object.hasOwn(defaults,id);
  const existing=creating?{name:'',art:'dumbbell',qty:10,unit:'rep'}:draftItem(id);
  const selected=draft.plan.items.find(it=>it.id===id);
  editingMove={...existing,id,inPlan,creating,native,individual:!!selected?.targets};
  $('target-list').replaceChildren();
  if(selected?.targets)fillSetTargets(selected.targets.map(s=>({qty:String(s.qty),kg:kgInput(s.kg)})));
  $('move-title').textContent=creating?t('custom'):existing.name;
  $('own-fields').hidden=native;
  $('custom-name').value=existing.name;
  $('custom-art').value=existing.art;
  $('item-qty').value=selected?.qty??existing.qty;
  $('item-qty').removeAttribute('aria-invalid');
  $('item-kg').value=kgInput(selected?selected.kg:existing.kg);
  $('item-kg').removeAttribute('aria-invalid');
  $('save-move').textContent=inPlan?t('done'):t('add');
  $('remove-move').hidden=!inPlan;
  message($('move-note'),!creating && !native && state.custom[id]?t('moveNote'):'');
  message($('move-error'),'');
  updateMove();
  openPanel('move');
}
function updateMove(){
  const {id,art,unit}=editingMove;
  $('move-preview').replaceChildren(exerciseArt(art));
  const unitTitle=unit==='rep'?t('repsSet'):t('secsSet');
  $('qty-label').textContent=unitTitle;
  showTargetMode();
  $('item-qty').max=String(qtyMax(unit));
  for (const btn of $$('button[data-unit]')){
    const checked=unit===btn.dataset.unit;
    btn.setAttribute('aria-pressed',String(checked));
    btn.disabled=!!state.custom[id] && !checked;
  }
  qtyBounds();
}
function qtyBounds(){
  $('qty-minus').disabled=$('item-qty').valueAsNumber<=1;
  $('qty-plus').disabled=$('item-qty').valueAsNumber>=Number($('item-qty').max);
}
function showTargetMode(){
  const rep=editingMove.unit==='rep',individual=editingMove.individual;
  $('target-unit').textContent=t(rep?'reps':'seconds');
  $('target-hint').textContent=t(rep?'separateCount':'timedTargets');
  $('target-weight').hidden=!rep;
  $('target-editor').classList.toggle('timed',!rep);
  for(const [i,row] of $$('#target-list .target-row').entries()){
    const qty=row.querySelector('.target-qty'),kg=row.querySelector('.target-kg');
    qty.max=String(qtyMax(editingMove.unit));
    qty.setAttribute('aria-label',t('setIndex',{n:i+1,total:$('target-list').childElementCount})+', '+t(rep?'reps':'seconds'));
    kg.hidden=!rep;kg.disabled=!rep;
  }
  $('target-editor').hidden=!individual;
  $('uniform-qty').hidden=individual;
  $('item-qty').disabled=individual;
  $('move-load').hidden=!rep||individual;
  $('item-kg').disabled=!rep||individual;
  $('move').classList.toggle('individual-sets',individual);
  for(const button of $$('#target-mode button'))
    button.setAttribute('aria-pressed',String((button.dataset.targetMode==='each')===individual));
}
function rawSetTargets(){
  return $$('#target-list .target-row').map(row=>({
    qty:row.querySelector('.target-qty').value,kg:row.querySelector('.target-kg').value
  }));
}
function fillSetTargets(goals){
  $('target-list').replaceChildren(...goals.map((goal,i)=>{
    const row=make('div','target-row'),which=t('setIndex',{n:i+1,total:goals.length});
    const qty=make('input','target-qty'),kg=make('input','target-kg');
    qty.type='number';qty.min='1';qty.max=String(qtyMax('rep'));qty.step='1';
    qty.inputMode='numeric';qty.value=goal.qty;qty.required=true;
    kg.type='text';kg.inputMode='decimal';kg.value=goal.kg;kg.placeholder='—';
    for(const input of [qty,kg]){
      input.autocomplete='off';
      input.setAttribute('aria-label',which+', '+t(input===qty?'reps':'weightKg'));
      input.setAttribute('aria-describedby','move-error');
      input.addEventListener('focus',()=>input.select());
      input.addEventListener('input',()=>{
        input.removeAttribute('aria-invalid');message($('move-error'),'');
      });
    }
    const remove=make('button','remove-target');remove.type='button';
    labelButton(remove,t('removeSet')+' '+(i+1));remove.append(icon('minus'));
    remove.disabled=goals.length===1;
    remove.addEventListener('click',()=>{
      const current=rawSetTargets();current.splice(i,1);fillSetTargets(current);
      $$('#target-list .remove-target')[Math.min(i,current.length-1)].focus();
    });
    row.append(make('strong','',number(i+1)),qty,kg,remove);
    return row;
  }));
  $('target-add').disabled=goals.length>=MAX_ROUNDS;
  showTargetMode();
  message($('move-error'),'');
}
function readSetTargets(item){
  const multi=item.individual;
  const rows=multi?$$('#target-list .target-row').map(row=>[
    row.querySelector('.target-qty'),item.unit==='rep'?row.querySelector('.target-kg'):null
  ]):[[$('item-qty'),item.unit==='rep'?$('item-kg'):null]];
  const invalid=(el,error)=>{
    el.setAttribute('aria-invalid','true');message($('move-error'),error);el.focus();
    el.scrollIntoView({block:'center'});return null;
  };
  const result=[];
  for(const [quantity,mass] of rows){
    const qty=quantity.valueAsNumber,max=qtyMax(item.unit);
    if(!whole(qty,max))return invalid(quantity,t('badQty',{max}));
    const kg=mass?readKg(mass.value):undefined;
    if(kg!==undefined && !validKg(kg))return invalid(mass,t('badWeight'));
    result.push(kg==null?{qty}:{qty,kg});
  }
  return result.length?result:null;
}
function bindTargets(){
  for(const button of $$('#target-mode button'))button.addEventListener('click',()=>{
    const each=button.dataset.targetMode==='each';
    if(editingMove.individual===each)return;
    if(each&&!$('target-list').childElementCount){
      const count=whole(draft.plan.rounds,MAX_ROUNDS)?draft.plan.rounds:1;
      fillSetTargets(Array.from({length:count},()=>({qty:$('item-qty').value,kg:$('item-kg').value})));
    }
    if(!each){
      const [first]=rawSetTargets();$('item-qty').value=first.qty;$('item-kg').value=first.kg;qtyBounds();
    }
    message($('move-error'),'');editingMove.individual=each;showTargetMode();
  });
  $('target-add').addEventListener('click',()=>{
    const rows=rawSetTargets();if(!rows.length||rows.length>=MAX_ROUNDS)return;
    fillSetTargets([...rows,rows.at(-1)]);
    const field=$$(editingMove.unit==='s'?'#target-list .target-qty':'#target-list .target-kg').at(-1);field.focus();field.scrollIntoView({block:'center'});
  });
}
function acceptMove(e){
  e.preventDefault();
  const item=editingMove;
  const name=$('custom-name').value.trim().replace(/\s+/g,' ');
  if(!item.native && !tidyText(name,36)){
    message($('move-error'),t('needName'));$('custom-name').focus();return;
  }
  if(!item.native && (item.creating||item.name!==name) && Object.entries({...defaults,...draft.custom}).some(([id,it])=>id!==item.id && it.name.toLocaleLowerCase(tag)===name.toLocaleLowerCase(tag))){
    message($('move-error'),t('duplicate'));return;
  }
  const goals=readSetTargets(item);
  if(!goals)return;
  const id=item.id||nextUid(),goal=goals[0];
  if(!item.native)draft.custom[id]={name,unit:item.unit,art:item.art,...goal};
  const entry={id,...goal};
  if(item.individual)entry.targets=goals;
  if(item.inPlan)draft.plan.items[draft.plan.items.findIndex(it=>it.id===id)]=entry;
  else draft.plan.items.push(entry);
  markDraft();openPlanner();
  $('move').close();$('library').close();
}
function compatible(day,plan){
  if(!day.sets)return true;
  return !plan.off && day.items.every(it=>!it.n || plan.items.some(v=>it.id===v.id && it.n<=plannedSets(v,plan)));
}
function needsDelay(){
  return chosenDays.has(weekIndex(today)) && !compatible(stats(today),draft.plan);
}
function refreshApply(){
  for(const btn of $$('#apply-days button'))btn.setAttribute('aria-pressed',String(chosenDays.has(Number(btn.dataset.target))));
  const p=draft.plan;
  $('plan-save').disabled=!chosenDays.size;
  $('apply-summary').textContent=p.off?t('off'):roundsLabel(scheduledRounds(p))+' · '+movesLabel(p.items.length)+' · '+(p.rest?t('restFor',{time:durationText(p.rest)}):t('noRest'));
  $('apply-note').textContent=!chosenDays.size?t('pickDay')
    :needsDelay()?t('defer')
    :chosenDays.has(weekIndex(today))&&stats(today).sets?t('todayPlan')
    :t('weeklyNote');
}
function chooseTargets(){
  if(!reviewDraft())return;
  chosenDays=new Set([draft.day]);
  $('only-current').textContent=t('onlyDay',{day:shortWeek[draft.day]});
  const buttons=shortWeek.map((day,i)=>{
    const btn=make('button','',day);btn.dataset.target=i;
    btn.title=daysFull[i];
    btn.addEventListener('click',()=>{if(chosenDays.has(i))chosenDays.delete(i);else chosenDays.add(i);refreshApply();});
    return btn;
  });
  $('apply-days').replaceChildren(...buttons);refreshApply();openPanel('apply-plan');
}
function applyDraft(){
  if(!chosenDays.size || !draft || !reviewDraft())return;
  if(readStorage()){onDataChange();return;}
  if(refreshDay())return;
  const rule=copy(draft.plan),dow=weekIndex(today),deferToday=needsDelay();
  if(rule.off && (!whole(rule.rounds,MAX_ROUNDS)||!whole(rule.rest,600,0)||!rule.items.length)){
    const base=regularPlan(draft.day);
    Object.assign(rule,copy(base),{off:true});
  }
  const rules=copy(state.rules),tomorrow=shift(today,1);
  for(const index of chosenDays){
    const from=index===dow && deferToday?tomorrow:today;
    if(rules[tomorrow]?.[index] && from===today){
      delete rules[tomorrow][index];
      if(!Object.keys(rules[tomorrow]).length)delete rules[tomorrow];
    }
    (rules[from]??={})[index]=copy(rule);
  }
  const candidate={...state,rules,custom:copy(draft.custom)};
  try{state=decode(JSON.stringify(candidate));}
  catch{message($('apply-note'),t('invalidPlan'));return;}
  const day=draft.day;
  const affectsToday=chosenDays.has(dow)&&!deferToday;
  if(affectsToday){undoStack=[];endSession();}
  const saved=persist();
  $('apply-plan').close();
  startDraft(day);
  draw();
  notify(!saved?t('tempPlan'):deferToday?t('savedDelay'):t('planSaved'));
}
function updateArtSelect(){
  const select=$('custom-art');
  const was=select.value;select.replaceChildren();
  const artLabels={dumbbell:t('dumbbell'),stopwatch:t('stopwatch'),...Object.fromEntries(Object.entries(defaults).map(([id,it])=>[id,it.name]))};
  for(const [id,label] of Object.entries(artLabels))$('custom-art').add(new Option(label,id));
  if(was)select.value=was;
}
function bindPlanner(){
  bindTargets();
  updateArtSelect();
  $('plan-off').addEventListener('change',()=>{
    draft.plan.off=$('plan-off').checked;markDraft();openPlanner();
  });
  for(const key of ['rounds','rest']){
    const el=$('plan-'+key);
    el.addEventListener('input',()=>{
      draft.plan[key]=Number.isFinite(el.valueAsNumber)?el.valueAsNumber:null;markDraft();reviewDraft();
    });
  }
  for(const btn of $$('[data-field]')){
    btn.addEventListener('click',()=>{
      const key=btn.dataset.field,field=$('plan-'+key);
      const n=Number(field.value)||0;
      field.value=clamp(Math.round(n)+Number(btn.dataset.delta),Number(field.min),Number(field.max));
      field.dispatchEvent(new Event('input'));
    });
  }
  $('sort-items').addEventListener('click',()=>{arranging=!arranging;renderRoutine();});
  $('open-overview').addEventListener('click',drawOverview);
  $('new-item').addEventListener('click',openLibrary);
  for(const filter of $$('#library-filter button'))
    filter.addEventListener('click',()=>filterLibrary(filter.dataset.equipment));
  $('create-own').addEventListener('click',()=>editMove(null,false));
  $('custom-art').addEventListener('change',e=>{editingMove.art=e.target.value;updateMove();});
  for(const btn of $$('[data-unit]'))btn.addEventListener('click',()=>{
    const auto=editingMove.art==='dumbbell'||editingMove.art==='stopwatch';
    editingMove.unit=btn.dataset.unit;
    if(auto){editingMove.art=editingMove.unit==='s'?'stopwatch':'dumbbell';$('custom-art').value=editingMove.art;}
    updateMove();
  });
  for (const n of [-1,1])$(n>0?'qty-plus':'qty-minus').addEventListener('click',()=>{
    const field=$('item-qty'),step=editingMove.unit==='s'?5:1;
    field.value=clamp(Math.round(Number(field.value))+n*step,1,Number(field.max));qtyBounds();
  });
  $('item-qty').addEventListener('input',()=>{
    qtyBounds();$('item-qty').removeAttribute('aria-invalid');message($('move-error'),'');
  });
  $('item-kg').addEventListener('input',()=>{if($('item-kg').hasAttribute('aria-invalid')){
    $('item-kg').removeAttribute('aria-invalid');message($('move-error'),'');
  }});
  $('move-form').addEventListener('submit',acceptMove);
  $('remove-move').addEventListener('click',()=>{
    draft.plan.items=draft.plan.items.filter(it=>it.id!==editingMove.id);
    markDraft();openPlanner();$('move').close();
  });
  $('drop-edits').addEventListener('click',()=>{$('discard').close();startDraft(changingDay);});
  $('choose-days').addEventListener('click',chooseTargets);
  $('all-days').addEventListener('click',()=>{chosenDays=new Set([0,1,2,3,4,5,6]);refreshApply();});
  $('weekdays').addEventListener('click',()=>{chosenDays=new Set([0,1,2,3,4]);refreshApply();});
  $('only-current').addEventListener('click',()=>{chosenDays=new Set([draft.day]);refreshApply();});
  $('plan-save').addEventListener('click',applyDraft);
}
let period='week',periodFocus=today,metric='rounds',selectedBucket=null;
function rangeFor(key,span){
  if(span==='week'){const start=mondayOf(key);return [start,shift(start,6)];}
  if(span==='month')return [firstOf(key),lastOf(key)];
  return [key.slice(0,4)+'-01-01',key.slice(0,4)+'-12-31'];
}
const minDay=(a,b)=>a<b?a:b;
function bucketsFor(start,end){
  const sections=[];
  let key=start;
  while(key<=end){
    let last=key;
    if(period==='month')last=minDay(shift(mondayOf(key),6),end);
    if(period==='year')last=lastOf(key);
    const startNum=Number(key.slice(-2)),endNum=Number(last.slice(-2));
    const label=period==='week'?shortWeek[weekIndex(key)]:period==='year'?tinyMonths[Number(key.slice(5,7))-1]:
      key===last?String(startNum):startNum+'–'+endNum;
    const tag=period==='week'?dateOnly(key):period==='year'?displayMonth(key):dateOnly(key,true)+(key===last?'':' – '+dateOnly(last,true));
    sections.push({start:key,end:last,label,tag,value:0,planned:0,done:0,sets:0,active:0,counts:{}});
    key=shift(last,1);
  }
  return sections;
}
function periodName(start,end){
  if(period==='year')return start.slice(0,4);
  if(period==='month')return displayMonth(start);
  const sameMonth=start.slice(0,7)===end.slice(0,7);
  const otherYear=end.slice(0,4)!==today.slice(0,4);
  if(lang==='en' && sameMonth){
    return dateOnly(start,true)+'–'+Number(end.slice(-2))+(otherYear?', '+end.slice(0,4):'');
  }
  const first=sameMonth?Number(start.slice(-2))+(lang==='de'?'.':''):dateOnly(start,true);
  return first+' – '+dateOnly(end,true,otherYear);
}
function changePeriod(by){
  const [start]=rangeFor(periodFocus,period);
  let next=period==='week'?shift(start,by*7):addMonth(start,by*(period==='month'?1:12));
  if(next>today||next<firstDay)return;
  periodFocus=next;selectedBucket=null;drawProgress();
}
const loadMetric=key=>key==='volume'||key.startsWith('peak:');
function fitChartNumbers(){
  const plot=$('plot');
  if(!plot.clientWidth)return;
  plot.classList.remove('hide-values');
  const crowded=$$('.bucket-tip',plot).some(el=>el.scrollWidth>el.parentElement.clientWidth-5);
  // The detail button and each bar's accessible description keep the exact value.
  if(crowded)plot.classList.add('hide-values');
}
function metricUnit(count){
  if(loadMetric(metric))return ' '+t('kg');
  if(metric==='rounds')return roundWord(count);
  if(metric==='sets')return noun('setsN',count);
  return namesOf(metric).unit==='s'?'':' '+noun('repetitionsN',count);
}
function metricValue(value){
  if(loadMetric(metric))return kgLabel(value/100);
  if(metric==='rounds')return roundsLabel(value);
  if(metric==='sets')return setsLabel(value);
  return qtyLabel(value,namesOf(metric).unit,true);
}
function drawProgress(){
  const score=milestones(),[start,end]=rangeFor(periodFocus,period);
  drawRecapButton(period==='week'?start:mondayOf(today));
  const volumes={};
  const groups=bucketsFor(start,end),totals={},ids=new Set();
  for(const g of groups){
    g.volume=0;
    for(let d=g.start;d<=g.end;d=shift(d,1)){
      const day=stats(d);
      if(!day.off)g.planned++;
      for(const row of day.items)ids.add(row.id);
      if(d>today)continue;
      if(day.sets)g.active++;
      g.done+=day.done;g.sets+=day.sets;
      for(const item of day.items){
        g.volume+=item.volume;
        volumes[item.id]=(volumes[item.id]||0)+item.volume;
        if(item.hasLoads){
          const key='peak:'+item.id;
          g.counts[key]=Math.max(g.counts[key]||0,...item.loads.map(v=>Math.round((v??0)*100)));
        }
        g.counts[item.id]=(g.counts[item.id]||0)+item.amount;
        totals[item.id]=(totals[item.id]||0)+item.amount;
      }
    }
  }
  for(const key of Object.keys(score.best))ids.add(key);
  const variants=[['rounds',t('rounds')],['sets',t('sets')],...[...ids].map(id=>[id,namesOf(id).name])];
  if(Object.keys(score.heaviest).length)variants.splice(2,0,['volume',t('volume')+' · '+t('kg')]);
  for(const id of ids)if(score.heaviest[id])variants.push(['peak:'+id,namesOf(id).name+' · '+t('maxLoad')]);
  if(!variants.some(([key])=>key===metric))metric='rounds';
  const selector=$('metric');
  selector.replaceChildren(...variants.map(([id,text])=>new Option(text,id)));
  selector.value=metric;
  const timed=metric!=='rounds' && metric!=='sets' && !loadMetric(metric) && namesOf(metric).unit==='s';
  for(const s of groups)s.value=metric==='rounds'?s.done:metric==='sets'?s.sets:metric==='volume'?s.volume:s.counts[metric]||0;
  const maximum=Math.max(1,...groups.map(g=>g.value));
  const total=metric.startsWith('peak:')?Math.max(0,...groups.map(g=>g.value)):sum(groups.map(g=>g.value));
  $('period-label').textContent=periodName(start,end);
  $('chart-prev').disabled=start<=firstDay;
  $('chart-next').disabled=end>=today;
  $('period-today').hidden=end>=today;
  $('metric-total').textContent=timed?durationText(total).trim():number(loadMetric(metric)?total/100:total);
  $('metric-total').classList.toggle('volume-number',loadMetric(metric));
  $('metric-total').classList.toggle('is-long',String($('metric-total').textContent).length>6);
  $('metric-unit').textContent=metricUnit(total);
  $('plot').dataset.period=period;
  const current=groups.find(g=>g.start===selectedBucket)||groups.find(g=>g.start<=today && g.end>=today)||
    groups.slice().reverse().find(g=>g.value>0)||groups[0];
  const choose=group=>{
    selectedBucket=group.start;
    const range=group.start===today?t('today'):group.tag;
    const detail=$('chart-detail');
    detail.querySelector('span').textContent=range+' · '+(!group.planned?t('off'):metricValue(group.value));
    detail.title=period==='week'?t('openDay'):period==='year'?t('openMonth'):t('openWeek');
    detail.onclick=()=>{
      if(period==='week')changeView('day',{key:group.start});
      else{
        period=period==='year'?'month':'week';
        periodFocus=group.start;selectedBucket=null;drawProgress();
      }
    };
    $$('#plot button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.bucket===selectedBucket)));
  };
  const bars=groups.map(g=>{
    const col=make('button','bucket');
    const rail=make('span','bar-rail'),bar=make('span','bar-part');
    const display=loadMetric(metric)?compactLoad(g.value):timed ? g.value>=60?Math.round(g.value/60)+'′':g.value+'″':g.value>9999?(g.value/1000).toFixed(1)+'k':g.value;
    const label=make('span','bucket-label',g.label);
    const val=make('span','bucket-tip',g.value?display:'');
    bar.style.height=String(Math.max(g.value>0?4:0,g.value/maximum*100))+'%';
    rail.append(bar);col.append(val,rail,label);
    col.dataset.bucket=g.start;
    col.disabled=g.start>today;
    if(!g.planned)col.classList.add('no-plan');
    col.title=g.tag+' · '+metricValue(g.value);
    col.setAttribute('aria-description',g.tag+' · '+(g.planned?metricValue(g.value):t('off')));
    col.addEventListener('click',()=>choose(g));return col;
  });
  $('plot').replaceChildren(...bars);choose(current);
  fitChartNumbers();
  for(const btn of $$('button[data-period]'))btn.setAttribute('aria-pressed',String(btn.dataset.period===period));
  $('best-chain').textContent=daysLabel(score.bestStreak);
  $('best-day').textContent=number(score.bestRounds);
  $('full-total').textContent=number(score.fullDays);
  $('stats-awards').textContent=t('awards')+' · '+Object.keys(score.unlocked).length+' / '+awardCatalog.length;
  $('period-moves').textContent=t('exercise');
  $('total-label').textContent=period==='week'?t('thisWeek'):period==='month'?t('thisMonth'):t('thisYear');
  const rows=[];
  for(const id of ids){
    const it=namesOf(id);
    const row=make('div','move-columns move-stats');
    const name=make('button','move-name');
    name.append(exerciseArt(it.art),make('strong','',it.name));
    name.title=t('showChart');
    name.addEventListener('click',()=>{metric=id;drawProgress();$('metric').focus({preventScroll:true});$('view-progress').scrollIntoView({block:'start'});});
    const best=make('button','best-record');
    best.disabled=!score.best[id];
    best.append(make('strong','',qtyLabel(score.best[id]||0,it.unit)));
    if(score.best[id]){
      best.append(make('small','',dateOnly(score.dates[id],true,score.dates[id].slice(0,4)!==today.slice(0,4))));
      best.title=t('openRecord');
      best.addEventListener('click',()=>changeView('day',{key:score.dates[id]}));
    }
    const currentPeriod=make('strong','period-value',qtyLabel(totals[id]||0,it.unit));
    row.append(name,currentPeriod,best,make('span','all-value',qtyLabel(score.totals[id]||0,it.unit)));
    rows.push(row);
    const peak=score.heaviest[id];
    if(peak){
      const info=make('div','load-stats'),weight=make('button','max-load');
      weight.append(icon('chart'),make('strong','',t('maxLoad')+' · '+kgLabel(peak.kg)));
      weight.dataset.peak=id;
      labelButton(weight,it.name+' · '+t('showChart')+' · '+t('maxLoad'));
      weight.addEventListener('click',()=>{metric='peak:'+id;drawProgress();$('metric').focus({preventScroll:true});$('view-progress').scrollIntoView({block:'start'});});
      const date=make('button','max-load');
      date.append(make('span','',dateOnly(peak.date,true,peak.date.slice(0,4)!==today.slice(0,4))),icon('next'));
      labelButton(date,it.name+' · '+t('openRecord')+' · '+date.textContent);
      date.addEventListener('click',()=>changeView('day',{key:peak.date}));
      info.append(make('span','',t('volume')+' · '+kgLabel((volumes[id]||0)/100)),weight,date);
      rows.push(info);
    }
  }
  if(!rows.length)rows.push(make('p','no-exercises',t('noPlan')));
  $('progress-items').replaceChildren(...rows);
}
function drawMonth(){
  const start=activeMonth,last=lastOf(start);
  $('history-month').textContent=displayMonth(start);
  $('prev-month').disabled=start<=firstDay;
  $('next-month').disabled=start>=firstOf(today);
  const days=[];
  let rounds=0,sets=0,sessions=0;
  for(let key=start;key<=last;key=shift(key,1)){
    const btn=simpleDayButton(key);
    if(key===start)btn.style.gridColumnStart=String(weekIndex(start)+1);
    days.push(btn);
    if(key<=today && state.days[key]){
      const day=stats(key);
      rounds+=day.done;sets+=day.sets;
      if(day.sets)sessions++;
    }
  }
  $('calendar').replaceChildren(...days);
  $('month-stats').replaceChildren(...[[t('activeDays'),sessions],[t('rounds'),rounds],[t('sets'),sets]].map(([label,n])=>{
    const el=make('div');el.append(make('dt','',label),make('dd','',number(n)));return el;
  }));
  $('history-today').hidden=currentView==='day' && selected===today && start===firstOf(today);
}
function bindProgress(){
  window.addEventListener('resize',()=>{if(currentView==='progress')fitChartNumbers()});
  document.fonts?.ready.then(()=>{if(currentView==='progress')fitChartNumbers()});
  for(const btn of $$('[data-period]'))btn.addEventListener('click',()=>{
    if(btn.dataset.period===period)return;
    const [start,end]=rangeFor(periodFocus,period);
    periodFocus=today>=start && today<=end?today:selectedBucket||periodFocus;
    period=btn.dataset.period;selectedBucket=null;drawProgress();
  });
  $('metric').addEventListener('change',e=>{metric=e.target.value;drawProgress();});
  $('chart-prev').addEventListener('click',()=>changePeriod(-1));
  $('chart-next').addEventListener('click',()=>changePeriod(1));
  $('period-today').addEventListener('click',()=>{periodFocus=today;selectedBucket=null;drawProgress();});
  $('stats-to-hero').addEventListener('click',()=>changeView('hero',{awards:true}));
  $('open-history').addEventListener('click',()=>{
    sync();
    activeMonth=currentView==='progress'?firstOf(minDay(today,periodFocus)):currentView==='day'?firstOf(selected):firstOf(today);
    drawMonth();openPanel('history');
  });
  for (const [id,by] of [['prev-month',-1],['next-month',1]])$(id).addEventListener('click',()=>{
    const month=addMonth(activeMonth,by);
    if(month>=firstDay && month<=today){activeMonth=month;drawMonth();}
  });
  $('calendar').addEventListener('click',e=>{
    const button=e.target.closest('button[data-day]');
    if(button&&!button.disabled){$('history').close();changeView('day',{key:button.dataset.day});}
  });
  $('history-today').addEventListener('click',()=>{$('history').close();changeView('day');});
}
let previewLook=null;
function runnerArt(look,mini=false){
  const node=$(mini?'face-template':'runner-template').content.firstElementChild.cloneNode(true);
  node.dataset.look=look.id;
  node.style.setProperty('--tone',look.color);
  node.style.setProperty('--trim',look.trim);
  return node;
}
function drawRunner(host,look){
  if(host.dataset.look===look.id && host.firstElementChild)return;
  host.dataset.look=look.id;
  host.replaceChildren(runnerArt(look));
}
function awardArt(award){
  const picture=icon('star');
  picture.setAttribute('class','award-art');
  picture.querySelector('use').setAttribute('href','#award-'+award.icon);
  return picture;
}
function showAward(award){
  const score=milestones(),obtained=score.unlocked[award.id];
  $('award-picture').replaceChildren(awardArt(award));
  $('award-title').textContent=award.name;
  $('award-desc').textContent=award.desc+'.';
  $('award-status').textContent=obtained?t('earned',{date:dateOnly(obtained,false,true)}):fractionText(number(Math.min(award.goal,score[award.key])),number(award.goal));
  $('award-status').classList.toggle('earned',!!obtained);
  openPanel('award-info');
}
function drawProfile(lookId=null){
  previewLook=lookId;
  const score=milestones(),level=score.level,low=baseXP(level),high=baseXP(level+1);
  const showing=looks.find(s=>s.id===lookId)||score.look;
  drawRunner($('profile-art'),showing);
  $('profile-banner').classList.toggle('preview',!!lookId);
  $('level-number').textContent=lookId?t('preview'):t('level',{n:level});
  $('xp-total').textContent=number(score.xp)+' XP';
  $('pet-name').textContent=state.hero.named?state.hero.name:t('brand');
  $('pet-name').classList.toggle('long-name',state.hero.name.length>9);
  $('pet-name').classList.toggle('longest-name',state.hero.name.length>15);
  $('streak').querySelector('span').textContent=t('streak')+' · '+daysLabel(score.streak);
  $('xp-caption').textContent=t('xpNext',{xp:number(high-score.xp),n:level+1});
  const bar=$('xp-bar');
  bar.setAttribute('aria-valuemin',String(low));
  bar.setAttribute('aria-valuemax',String(high));
  bar.setAttribute('aria-valuenow',String(score.xp));
  bar.querySelector('i').style.width=((score.xp-low)/(high-low)*100)+'%';
  $('auto-look').checked=state.hero.look==='auto';
  const choices=looks.map(look=>{
    const locked=look.challenge?!score.week.earned:look.level>level,main=look.id===score.look.id,preview=look.id===lookId;
    const button=make('button','look');
    button.dataset.look=look.id;
    button.classList.toggle('locked',locked);
    button.classList.toggle('is-preview',preview);
    button.setAttribute('aria-pressed',String(main));
    const lookArt=make('span','look-picture');
    lookArt.append(runnerArt(look,true));
    if(locked||main)lookArt.append(icon(locked?'lock':'check'));
    button.append(lookArt,make('span','',look.title));
    button.title=locked?(look.challenge?t('inviteIntro'):t('tryOn',{n:look.level})):main?t('currentLook'):t('chooseLook');
    if(locked)button.setAttribute('aria-label',look.title+', '+button.title);
    button.addEventListener('click',()=>{
      if(readStorage()){onDataChange();return;}
      if(look.challenge && locked){showChallenge(look.id);return;}
      if(locked)drawProfile(look.id===previewLook?null:look.id);
      else{
        state.hero.look=look.id;persist();drawProfile();draw();
      }
      animate($('profile-banner'));
      if($('profile-banner').getBoundingClientRect().bottom<100)$('profile-banner').scrollIntoView({block:'start'});
    });
    return button;
  });
  $('looks').replaceChildren(...choices);
  const upcoming=looks.find(s=>s.level>level);
  $('look-note').textContent=lookId?t('previewHint',{name:showing.title,n:showing.level}):
    upcoming?t('nextLook',{name:upcoming.title,n:upcoming.level}):score.week.earned?t('allLooks'):t('neonGift');
  const unlocks=Object.keys(score.unlocked).length;
  $('awards-total').textContent=unlocks+' / '+awardCatalog.length;
  const badges=awardCatalog.map(award=>{
    const unlocked=score.unlocked[award.id];
    const button=make('button','medallion'+(unlocked?' unlocked':''));
    button.dataset.award=award.id;
    const disc=make('span','disc');
    disc.append(awardArt(award));
    const info=make('span','medal-copy');
    info.append(make('strong','',award.name),make('small','',unlocked?dateOnly(unlocked,false,true):fractionText(number(score[award.key]),number(award.goal))));
    button.title=award.desc;
    button.append(disc,info,icon(unlocked?'check':'lock'));
    button.addEventListener('click',()=>showAward(award));
    return button;
  });
  $('awards').replaceChildren(...badges);
}
function bindProfile(){
  $('name-change').addEventListener('click',()=>{
    $('name-input').value=state.hero.named?state.hero.name:t('brand');
    openPanel('rename');$('name-input').select();
  });
  $('rename-form').addEventListener('submit',e=>{
    e.preventDefault();
    if(readStorage()){onDataChange();return;}
    const name=$('name-input').value.trim().replace(/\s+/g,' ');
    if(!tidyText(name,24)){$('name-input').focus();return;}
    state.hero.name=name;state.hero.named=true;persist();$('rename').close();drawProfile();
  });
  $('about-xp').addEventListener('click',()=>{
    const day=stats(today);
    $('experience-example').textContent=day.off?t('restToday'):
      t('xpExample',{sets:setsLabel(day.total),xp:number(day.total*10+25)});
    openPanel('about-level');
  });
  $('auto-look').addEventListener('change',()=>{
    if(readStorage()){onDataChange();return;}
    state.hero.look=$('auto-look').checked?'auto':milestones().look.id;
    persist();drawProfile();draw();
  });
}
const newClock=seconds=>({length:seconds*1000,left:seconds*1000,until:0,status:'idle'});
const clockSeconds=clock=>Math.max(0,Math.ceil(clock.left/1000));
let solo=newClock(state.rest),session=null,heartbeat=0,ringTimeout=0,signal=null;
const clockStorage='temp.session.v2';
function armSignal(){
  if(!state.sound)return;
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx)return;
    if(!signal)signal=new Ctx();
    if(signal.state==='suspended')signal.resume().catch(()=>{});
  }catch{}
}
function ding(){
  if(!state.sound||!signal||signal.state!=='running')return;
  try{
    const tone=signal.createOscillator(),gain=signal.createGain(),now=signal.currentTime;
    tone.type='sine';tone.frequency.value=820;
    gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.14,now+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,now+.48);
    tone.connect(gain);gain.connect(signal.destination);tone.start();tone.stop(now+.5);
  }catch{}
}
function runClock(clock){
  if(clock.status==='ended')clock.left=clock.length;
  clock.until=Date.now()+clock.left;clock.status='running';
}
function pauseClock(clock){
  if(clock.status!=='running')return;
  clock.left=Math.max(0,clock.until-Date.now());
  clock.status=clock.left>0?'paused':'ended';
}
function toggleClock(clock){
  armSignal();
  if(clock.status==='running')pauseClock(clock);
  else runClock(clock);
  rememberTime();tick();
}
function fingerprint(day=stats(today)){return JSON.stringify([day.key,day.plan,day.record]);}
function rememberTime(){
  try{
    if(!session && (solo.status==='idle'||solo.status==='ended')){
      sessionStorage.removeItem(clockStorage);return;
    }
    const saved=session&&session.phase!=='end'?{...session,canUndo:false}:null;
    sessionStorage.setItem(clockStorage,JSON.stringify({solo,saved,signature:saved?fingerprint():null}));
  }catch{}
}
function validClock(t){
  return object(t) && whole(t.length,7200000) && whole(t.left,t.length,0) && Number.isFinite(t.until) &&
    ['running','paused','idle','ended'].includes(t.status);
}
function restoreTime(){
  try{
    const data=JSON.parse(sessionStorage.getItem(clockStorage));
    if(!object(data))return;
    if(validClock(data.solo)&&data.solo.length===state.rest*1000)solo=data.solo;
    const pending=data.saved,day=stats(today);
    if(pending&&pending.day===today&&data.signature===fingerprint(day)&&day.pending.length&&['rest','move'].includes(pending.phase)){
      const needsClock=pending.phase==='rest'||day.pending[0].unit==='s';
      if(needsClock?validClock(pending.timer):!pending.timer){
        session={day:today,phase:pending.phase,canUndo:false,timer:pending.timer,startingXP:Math.min(milestones().xp,Number(pending.startingXP)||0)};
      }
    }
  }catch{}
}
function paintClock(){
  const time=timeText(clockSeconds(solo));
  $('timer-display').textContent=time;
  $('countdown').style.strokeDashoffset=String(100-100*solo.left/solo.length);
  $('timer-start').textContent=({running:t('pause'),paused:t('resume'),ended:t('again'),idle:t('start')})[solo.status];
  for(const btn of $$('.time-picks [data-seconds]'))btn.setAttribute('aria-pressed',String(Number(btn.dataset.seconds)===state.rest));
  const launch=$('open-timer'),label=$('timer-label');
  const current=session?session.timer:solo;
  const on=current?.status==='running'||current?.status==='paused';
  const end=current?.status==='ended';
  launch.classList.toggle('ticking',on||!!session);
  launch.classList.toggle('rang',end);
  launch.classList.toggle('paused',current?.status==='paused');
  const main=session?t('workout'):t('restTimer');
  const value=on?timeText(clockSeconds(current)):end?t('done'):session?t('return'):t('timer');
  label.textContent=value;
  labelButton(launch,on?main+', '+value+(current.status==='paused'?', '+t('pause'):''):end?t('timeUp'):main);
  if(!session||!current)return;
  const remaining=timeText(clockSeconds(current)),running=current.status==='running';
  if(session.phase==='rest'){
    $('rest-value').textContent=remaining;
    $('rest-ring').style.strokeDashoffset=String(100-100*current.left/current.length);
    iconTo($('rest-toggle'),running?'pause':'play');
    $('rest-toggle').querySelector('span').textContent=running?t('pause'):t('resume');
    $('rest-add').disabled=current.length>=600000;
  }else if(session.phase==='move'){
    $('coach-amount').textContent=remaining;
    $('coach-amount').classList.toggle('time-over',end);
    $('timed-toggle').querySelector('span').textContent=running?t('pause'):current.status==='paused'?t('resume'):end?t('repeat'):t('startTimer');
    iconTo($('timed-toggle'),running?'pause':'play');
    if(end)$('coach-done').querySelector('span').textContent=t('logSet');
  }
}
function tick(){
  clearTimeout(heartbeat);
  const c=session?session.timer:solo;
  if(c && c.status==='running'){
    c.left=clamp(c.until-Date.now(),0,c.length);
    if(c.left<=0){
      c.status='ended';
      ding();
      if(session && session.phase==='rest'){
        prepareMove();
        $('status').textContent=t('restOver')+'. '+stats(today).pending[0].name;
        if(!$('coach').open)notify(t('restOver')+' · '+stats(today).pending[0].name);
        return;
      }
      if(session){
        $('status').textContent=t('confirmSet');
        if(!$('coach').open)notify(t('confirmSet'));
      }else{
        $('status').textContent=t('restOver');
        if(!$('timer').open)notify(t('restOver'));
        clearTimeout(ringTimeout);
        ringTimeout=setTimeout(()=>{if(solo.status==='ended'&&!$('timer').open)resetSolo();},12000);
      }
      rememberTime();
    }else heartbeat=setTimeout(tick,Math.min(200,c.left));
  }
  paintClock();
}
function resetSolo(){
  clearTimeout(ringTimeout);solo=newClock(state.rest);rememberTime();tick();
}
function soundUI(){
  $('timer-audio').checked=state.sound;
  iconTo($('coach-sound'),state.sound?'sound':'muted');
  labelButton($('coach-sound'),state.sound?t('mute'):t('unmute'));
  $('coach-sound').setAttribute('aria-pressed',String(state.sound));
}
function setSound(enabled){
  if(readStorage()){onDataChange();return;}
  state.sound=enabled;persist();soundUI();
  if(enabled)armSignal();
}
function endSession(){
  if(!session)return;
  session=null;
  $('coach').close();
  rememberTime();tick();
}
function prepareMove(){
  if(!session)return;
  const day=stats(today),item=day.pending[0];
  if(!item){endSession();draw();return;}
  session.phase='move';
  session.timer=item.unit==='s'?newClock(item.qty):null;
  rememberTime();paintCoach();tick();
}
function paintCoach(){
  if(!session)return;
  const day=stats(today),mode=session.phase,item=day.pending[0];
  $('coach').dataset.phase=mode;
  $('coach-title').textContent=mode==='rest'?t('rest'):mode==='end'?t('finish'):t('roundIndex',{n:day.done+1,total:day.n});
  for(const phase of ['move','rest','end'])$('coach-'+phase).hidden=mode!==phase;
  $('session-foot').hidden=mode==='end';
  $('coach-undo').hidden=!session.canUndo||!undoStack.length;
  const track=$('coach-track');
  track.style.setProperty('--done',day.percent+'%');
  track.setAttribute('aria-valuenow',String(day.sets));track.setAttribute('aria-valuemax',String(day.total));
  if(mode==='end'){
    const result=milestones();
    drawRunner($('end-art'),result.look);animate($('coach-celebrate'));
    $('coach-result').textContent=roundsLabel(day.done)+' · '+setsLabel(day.sets);
    const earned=day.sets*10+25;
    $('coach-reward').textContent=t('earnedDay',{n:number(earned),level:result.level});
  }else if(mode==='rest'){
    $('rest-art').replaceChildren(exerciseArt(item.art));
    $('rest-next').textContent=item.name+' · '+setLabel(item.qty,item.unit,item.kg);
  }else{
    const candidate=day.items.find(it=>it.goalN>day.done+1&&(it.id===item.id||it.n===day.done+1));
    const target=candidate&&targetAt(candidate,day.done+1);
    const next=day.pending[1]||(candidate?{...candidate,qty:target.qty,kg:target.kg}:null);
    $('exercise-figure').replaceChildren(exerciseArt(item.art));
    $('coach-set').textContent=t('setIndex',{n:day.sets+1,total:day.total});
    $('coach-name').textContent=item.name;
    $('coach-amount').classList.remove('time-over');
    $('coach-amount').textContent=item.unit==='s'?timeText(item.qty):setLabel(item.qty,item.unit,item.kg);
    $('coach-amount').classList.toggle('has-kg',item.kg!=null);
    const previous=previousSet(day.key,item.id,item.n);
    message($('coach-previous'),previous?lastSetText(previous,item.unit):'');
    $('coach-next').textContent=next?t('next')+' · '+next.name+' · '+setLabel(next.qty,next.unit,next.kg):t('lastSet');
    $('coach-actual').hidden=item.unit==='s'||item.trackWeight;
    $('timed-controls').hidden=item.unit!=='s';
    $('coach-done').querySelector('span').textContent=item.unit==='s'?t('setDone'):item.trackWeight?t('actualReps'):t('done')+' · +'+item.qty;
  }
  soundUI();paintClock();
  $('coach').scrollTop=0;
}
function startSession(){
  sync();
  if(stats(today).finished){changeView('hero',{awards:true});return;}
  if(stats(today).off)return;
  if(currentView!=='day'||selected!==today)changeView('day');
  armSignal();
  if(!session){
    if(solo.status==='running')pauseClock(solo);
    session={day:today,phase:'move',startingXP:milestones().xp,canUndo:false,timer:null};
    prepareMove();
  }else paintCoach();
  draw();
  openPanel('coach');
}
function logGuided(actual=null){
  if(!session||session.phase!=='move'||session.day!==today||selected!==today)return;
  const item=stats(today).pending[0];
  if(!item)return;
  if(item.trackWeight&&!actual){openSetLog(item.id,'guide');return;}
  const result=mark(item.id,1,true,actual);
  if(!result||!session)return;
  session.canUndo=true;
  const day=result.after;
  if(day.finished){
    session.phase='end';session.timer=null;
  }else if(day.plan.rest){
    session.phase='rest';session.timer=newClock(day.plan.rest);
    runClock(session.timer);
  }else {prepareMove();return;}
  rememberTime();paintCoach();tick();
}
function bindWorkout(){
  $('open-timer').addEventListener('click',()=>{
    tick();
    if(session){startSession();return;}
    openPanel('timer');
  });
  $('timer').addEventListener('close',()=>{if(solo.status==='ended')resetSolo();});
  for(const btn of $$('button[data-seconds]'))btn.addEventListener('click',()=>{
    if(readStorage()){onDataChange();return;}
    const seconds=Number(btn.dataset.seconds);
    if(seconds===state.rest)return;
    state.rest=seconds;persist();resetSolo();
  });
  $('timer-start').addEventListener('click',()=>toggleClock(solo));
  $('timer-reset').addEventListener('click',resetSolo);
  $('start-workout').addEventListener('click',startSession);
  $('coach-done').addEventListener('click',()=>logGuided());
  $('coach-actual').addEventListener('click',()=>{
    const item=stats(today).pending[0];
    if(item&&session?.phase==='move')openSetLog(item.id,'guide');
  });
  $('coach').addEventListener('close',()=>{
    if(session?.phase==='end')endSession();
    draw();
  });
  $('coach-undo').addEventListener('click',()=>{
    if(!session?.canUndo)return;
    const result=mark('undo',-1,true);
    if(!result||!session)return;
    session.canUndo=false;prepareMove();
  });
  $('coach-exit').addEventListener('click',()=>{endSession();draw();});
  $('coach-stats').addEventListener('click',()=>{endSession();period='week';periodFocus=today;selectedBucket=null;changeView('progress');});
  $('coach-sound').addEventListener('click',()=>setSound(!state.sound));
  $('rest-skip').addEventListener('click',prepareMove);
  $('rest-toggle').addEventListener('click',()=>{if(session?.phase==='rest')toggleClock(session.timer);});
  $('rest-add').addEventListener('click',()=>{
    if(session?.phase!=='rest')return;
    const c=session.timer,add=Math.min(15000,600000-c.length);
    c.length+=add;c.left+=add;
    if(c.status==='running')c.until+=add;
    rememberTime();tick();
  });
  $('timed-toggle').addEventListener('click',()=>{if(session?.phase==='move' && session.timer)toggleClock(session.timer);});
  $('timed-reset').addEventListener('click',prepareMove);
}
const publicBase='https://jenyademchenko35-web.github.io/tempo-workout/';
const served=/^https?:$/.test(location.protocol);
const appRoot=served?new URL(document.documentElement.dataset.base||'./',location.href):null;
function applyStaticText(root=document.body){
  const nodes=document.createTreeWalker(root,NodeFilter.SHOW_COMMENT);
  while(nodes.nextNode()){
    const n=nodes.currentNode;
    if(n.data.startsWith('loc:') && n.nextSibling?.nodeType===Node.TEXT_NODE)n.nextSibling.data=t(n.data.slice(4));
  }
  for(const attr of ['aria-label','placeholder','title']){
    const token='data-msg-'+attr;
    for(const node of $$('['+token+']',root))node.setAttribute(attr,t(node.getAttribute(token)));
  }
}
function languageUI(){
  document.documentElement.lang=lang;
  document.documentElement.dataset.script=lang==='ru'?'cyrl':'latn';
  document.querySelector('meta[name="description"]').setAttribute('content',t('seoDescription'));
  document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute('content',t('brand'));
  const manifest=document.querySelector('link[rel="manifest"]');
  if(manifest&&appRoot)manifest.href=new URL(lang+'/manifest.webmanifest',appRoot).href;
  applyStaticText();
  document.title=currentView==='day'?t('seoTitle'):t('brand')+' — '+t(currentView);
  $('lang-code').textContent=lang.toUpperCase();
  $('active-language').textContent=languages[lang];
  $('language-name').textContent=languages[lang];
  $('language-name').lang=lang;
  $('open-language').setAttribute('aria-label',t('language')+' · '+lang.toUpperCase()+' · '+languages[lang]);
  $('open-language').title=t('language')+' · '+languages[lang];
  $('public-link').hidden=true;
  $('public-link').value=publicBase+lang+'/';
  $('copy-link-title').textContent=t('share');
  if(macSave)$('location-note').textContent=t('macNote');
  if(storageBlocked)storageIssue($('storage-warning').dataset.reason==='read');
  const list=['auto',...Object.keys(languages)].map(key=>{
    const isAuto=key==='auto';
    const btn=make('button','locale-choice');
    btn.dataset.locale=key;
    btn.setAttribute('aria-pressed',String(languageMode===key));
    const name=make('span','locale-name',isAuto?t('automatic'):languages[key]);name.lang=isAuto?lang:key;
    if(isAuto)btn.append(icon('globe'),name,make('small','',languages[deviceLanguage()]));
    else btn.append(make('small','locale-letters',key.toUpperCase()),name);
    if(key===languageMode)btn.append(icon('check'));
    btn.addEventListener('click',()=>chooseLanguage(key));
    return btn;
  });
  $('language-list').replaceChildren(...list);
  if(window.webkit?.messageHandlers?.tempoLocale)window.webkit.messageHandlers.tempoLocale.postMessage({mode:languageMode,language:lang});
}
function chooseLanguage(next,persistChoice=true){
  if(next!=='auto'&&!isLang(next))return;
  languageMode=next;
  lang=next==='auto'?deviceLanguage():next;
  localizeFormats();
  if(persistChoice){
    try{localStorage.setItem(languageKey,next);}catch{}
    if(appRoot && document.documentElement.hasAttribute('data-entry')){
      const url=new URL(next==='auto'?'./':next+'/',appRoot);
      try{history.replaceState(null,'',url);}catch{}
    }
  }
  $('language').close();
  clearTimeout(outgoingNotice);$('snack').hidden=true;$('status').textContent='';
  message($('file-error'),'');
  languageUI();
  updateArtSelect();
  invalidateSummary();
  rerender();
  if(session)paintCoach();
  soundUI();paintClock();
}
function bindLanguages(){
  languageUI();
  for(const id of ['open-language','settings-language'])$(id).addEventListener('click',()=>openPanel('language'));
  window.addEventListener('languagechange',()=>{if(languageMode==='auto')chooseLanguage('auto',false);});
  $('copy-link').addEventListener('click',async()=>{
    const field=$('public-link'),button=$('copy-link-title');
    try{
      if(window.webkit?.messageHandlers?.tempoShare)window.webkit.messageHandlers.tempoShare.postMessage(lang);
      else await navigator.clipboard.writeText(field.value);
      button.textContent=t('copied');
      setTimeout(()=>{button.textContent=t('share');},2500);
    }catch{field.hidden=false;field.focus();field.select();}
  });
}
const appearanceKey='temp.appearance.v1';
const colorPreference=window.matchMedia('(prefers-color-scheme: dark)');
function currentAppearance(){
  try{return window.tempoTheme||localStorage.getItem(appearanceKey)||'system';}
  catch{return 'system';}
}
let appearance=currentAppearance();
function applyAppearance(choice,save=false){
  appearance=['light','dark'].includes(choice)?choice:'system';
  const theme=appearance==='system'?(colorPreference.matches?'dark':'light'):appearance;
  document.documentElement.dataset.theme=theme;
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#111310':'#f5f6f2';
  for(const btn of $$('button[data-appearance]'))btn.setAttribute('aria-pressed',String(appearance===btn.dataset.appearance));
  if(save)try{localStorage.setItem(appearanceKey,appearance);}catch{}
  if(window.webkit?.messageHandlers?.tempoAppearance){
    window.webkit.messageHandlers.tempoAppearance.postMessage({mode:appearance,theme});
  }
}
function bindAppearance(){
  applyAppearance(appearance);
  for(const btn of $$('button[data-appearance]')){
    btn.addEventListener('click',()=>applyAppearance(btn.dataset.appearance,true));
  }
  colorPreference.addEventListener('change',()=>{if(appearance==='system')applyAppearance(appearance);});
  addEventListener('storage',e=>{if(e.key===appearanceKey||e.key===null)applyAppearance(currentAppearance());});
}
// A qualifying window can start on any local date, including across months or years.
function challengeWeek(activeDays,day){
  let earned=null,begin=null;
  for(let i=2;i<activeDays.length;i++){
    if(activeDays[i]<=day && activeDays[i-2]>=shift(activeDays[i],-6)){
      earned=activeDays[i];begin=activeDays[i-2];break;
    }
  }
  const cutoff=shift(day,-6);
  if(!begin)begin=activeDays.find(key=>key>=cutoff&&key<=day)||day;
  const end=shift(begin,6);
  const completed=new Set(activeDays.filter(key=>key>=begin && key<=(earned||day)));
  return {earned,begin,end,completed};
}
// Both looks are earned together. Local dates only affect the initial preview.
function featuredReward(day){
  const mmdd=day.slice(5);
  return mmdd>='12-01'||mmdd<='01-14'?'newyear':'neon';
}
let previewReward=null;
function drawReward(){
  const score=milestones(),got=!!score.week.earned;
  const reward=looks.find(look=>look.challenge && look.id===(previewReward||featuredReward(today)));
  const stage=$('reward-stage');
  if(stage.dataset.look!==reward.id){
    stage.dataset.look=reward.id;
    $('neon-head').replaceChildren(runnerArt(reward,true));
  }
  for(const button of $$('#reward-choice button'))
    button.setAttribute('aria-pressed',String(button.dataset.reward===reward.id));
  const isWearing=score.look.id===reward.id;
  $('begin-challenge').textContent=got?(isWearing?t('myHero'):t('wearLook',{name:reward.title})):
    t(stats(today).off?'today':'challengeStart');
}
function drawChallenge(){
  const score=milestones(),week=score.week;
  const got=!!week.earned;
  const progress=week.completed.size+' / 3';
  drawReward();
  $('challenge-gift').textContent=t(got?'neonEarned':'neonGift');
  $('challenge-rule').textContent=t(got?'neonDaysDone':'challengeRule');
  $('challenge-count').textContent=progress;
  $('challenge-range').textContent=dateOnly(week.begin,true)+' – '+dateOnly(week.end,true);
  $('challenge-week').replaceChildren(...Array.from({length:7},(_,i)=>{
    const date=shift(week.begin,i),done=week.completed.has(date);
    const cell=make('span','challenge-date'+(done?' achieved':''));
    cell.title=displayDay(date)+(done?' · '+t('done'):'');
    cell.setAttribute('aria-label',cell.title);cell.setAttribute('role','img');
    cell.append(make('small','',shortWeek[weekIndex(date)]),done?icon('check'):make('b','',Number(date.slice(-2))));
    if(date===today)cell.setAttribute('aria-current','date');
    if(date>today)cell.classList.add('upcoming');
    return cell;
  }));
  $('challenge').classList.toggle('won',got);
}
function showChallenge(lookId){
  sync();
  previewReward=looks.find(look=>look.challenge && look.id===lookId)?.id || featuredReward(today);
  $('invite-fallback').hidden=true;
  $('invite-feedback').hidden=true;
  drawChallenge();
  openPanel('challenge');
}
async function inviteFriend(){
  // No names, statistics, referral IDs, or private data are included.
  const shareURL=publicBase+'3/?lang='+lang;
  const shareText=t('inviteMessage');
  const message=shareText+'\n'+shareURL+'\n\n'+t('channelName')+' · '+$('challenge-telegram').href;
  const field=$('invite-fallback');
  const feedback=$('invite-feedback');
  field.hidden=true;feedback.hidden=true;
  if(navigator.share && !macSave){
    try{
      await navigator.share({title:t('inviteIntro'),text:shareText+'\n'+t('channelName')+' · '+$('challenge-telegram').href,url:shareURL});
      return;
    }catch(error){if(error.name==='AbortError')return;}
  }
  try{
    if(macSave && window.webkit?.messageHandlers?.tempoInvite){
      window.webkit.messageHandlers.tempoInvite.postMessage(lang);
    }else await navigator.clipboard.writeText(message);
    feedback.textContent=t('inviteCopy');feedback.hidden=false;
  }catch{
    field.value=message;field.hidden=false;field.focus();field.select();
  }
}
function bindChallenge(){
  $('day-challenge').addEventListener('click',()=>showChallenge());
  for(const button of $$('#reward-choice button')){
    button.addEventListener('click',()=>{
      previewReward=button.dataset.reward;
      drawReward();
    });
  }
  $('invite-friend').addEventListener('click',inviteFriend);
  $('begin-challenge').addEventListener('click',()=>{
    if(readStorage()){onDataChange();return;}
    const score=milestones();
    $('challenge').close();
    if(score.week.earned){
      if(score.look.id!==previewReward){
        state.hero.look=previewReward;persist();draw();
      }
      changeView('hero');animate($('profile-banner'));
    }else changeView('day');
  });
  if(document.documentElement.hasAttribute('data-challenge')){
    showChallenge();
    $('challenge').addEventListener('close',()=>{
      if(appRoot)history.replaceState(null,'',new URL(lang+'/',appRoot));
    },{once:true});
  }
}
// The same editor records individual sets, incomplete rounds and guided sets.
let setDraft=null;
function startLog(kind){
  if(readStorage()){onDataChange();return;}
  if(refreshDay())return;
  const day=stats(selected);
  const items=kind==='round'?day.pending:day.items.filter(it=>it.id===kind);
  if(items.some(it=>it.trackWeight))openSetLog(kind);
  else mark(kind);
}
function openSetLog(kind,mode='single'){
  if(readStorage()){onDataChange();return;}
  if(refreshDay()||selected>today)return;
  const day=stats(selected),isRound=kind==='round';
  const items=isRound?day.pending:day.items.filter(it=>it.id===kind);
  if(!items.length||day.off)return;
  const item=items[0],editing=!isRound&&mode!=='guide'&&item.n&&(item.n===item.goalN||mode==='history');
  setDraft={day,kind,mode:isRound?'round':mode,items,index:editing?item.n-1:null,stamp:fingerprint(day)};
  $('log-date').textContent=displayDay(selected,selected.slice(0,4)!==today.slice(0,4));
  $('set-log').classList.toggle('round-log',isRound);
  renderSetLog();
  openPanel('set-log');
  revealLogChoice();
}
function logInput(item,kind,label,value){
  const wrapper=make('label','set-input'),input=make('input');
  input.id='log-'+kind+'-'+item.id;
  input.autocomplete='off';
  input.setAttribute('aria-describedby','log-error');
  if(kind==='kg'){
    input.type='text';input.inputMode='decimal';input.placeholder='—';input.value=kgInput(value);
  }else{
    input.type='number';input.inputMode='numeric';input.step='1';input.min='1';
    input.max=String(qtyMax(item.unit));input.required=true;input.value=String(value);
  }
  input.addEventListener('focus',()=>input.select());
  input.addEventListener('input',()=>{
    input.removeAttribute('aria-invalid');
    message($('log-error'),'');
  });
  wrapper.append(make('span','',label),input);
  return wrapper;
}
function renderSetLog(){
  if(!setDraft)return;
  const {items,mode,index,day}=setDraft,first=items[0],isRound=mode==='round';
  const editing=index!==null;
  const title=isRound?t('roundIndex',{n:day.done+1,total:day.n}):first.name;
  $('log-title').textContent=title;
  $('save-set').textContent=editing?t('save'):isRound?t('logRound'):t('logSet');
  message($('log-error'),'');
  const log=$('logged-sets');
  log.hidden=isRound||mode==='guide'||first.n===0;
  log.replaceChildren();
  if(!log.hidden){
    const selectSet=(i,caption)=>{
      const button=make('button','log-pick');
      button.type='button';
      button.dataset.index=i===null?'new':String(i);
      button.setAttribute('aria-pressed',String(i===index));
      if(i===null)button.append(icon('plus'));
      else button.append(make('small','',String(i+1)));
      button.append(make('span','',caption));
      button.addEventListener('click',()=>{
        if(!setDraft||i===setDraft.index)return;
        setDraft.index=i;renderSetLog();
        $('logged-sets').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
      });
      return button;
    };
    first.row.forEach((v,i)=>log.append(selectSet(i,setLabel(v,first.unit,first.loads[i]))));
    if(first.n<first.goalN)log.append(selectSet(null,t('newSet')));
  }
  $('log-fields').replaceChildren(...items.map(item=>{
    const row=make('fieldset','log-row');
    const which=editing?index+1:item.n+1;
    const goal=targetAt(item,which-1);
    const hint=setLabel(goal.qty,item.unit,goal.kg);
    const legend=make('legend','',isRound?item.name:t('setIndex',{n:which,total:item.goalN}));
    const target=make('p','log-goal',t('setTarget',{goal:hint}));
    const inputs=make('div','set-inputs');
    const qty=editing?item.row[index]:item.qty;
    const kg=editing?item.loads[index]:item.targets?item.kg:(item.kg??item.loads.at(-1));
    inputs.append(logInput(item,'qty',t(item.unit==='s'?'seconds':'reps'),qty));
    if(item.unit==='rep')inputs.append(logInput(item,'kg',t('weightKg'),kg));
    row.append(legend,target,inputs);
    appendSetTools(row,inputs,item,previousSet(day.key,item.id,which-1));
    return row;
  }));
  $('log-help').hidden=!items.some(it=>it.unit==='rep');
  revealLogChoice();
}
function revealLogChoice(){
  const log=$('logged-sets'),active=log.querySelector('[aria-pressed=true]');
  if(active&&!log.hidden)log.scrollTop=active.offsetTop+active.offsetHeight-log.clientHeight;
}
function bindSetLog(){
  const panel=$('set-log');
  panel.addEventListener('close',()=>{if(!panel.open)setDraft=null});
  $('log-form').addEventListener('submit',e=>{
    e.preventDefault();
    if(!setDraft||!panel.open)return;
    if(readStorage()){onDataChange();return;}
    if(refreshDay())return;
    const {day,kind,mode,items,index,stamp}=setDraft;
    if(selected!==day.key || stamp!==fingerprint(stats(selected)) ||
       (mode==='guide'&&(!session||session.phase!=='move'||stats(today).pending[0]?.id!==kind))){
      panel.close();notify(t('synced'));return;
    }
    const values={};
    const invalid=(field,reason)=>{
      field.setAttribute('aria-invalid','true');message($('log-error'),reason);field.focus();
    };
    for(const item of items){
      const qtyEl=$('log-qty-'+item.id),mass=$('log-kg-'+item.id);
      const qty=qtyEl.valueAsNumber,max=qtyMax(item.unit),kg=mass?readKg(mass.value):undefined;
      if(!whole(qty,max))return invalid(qtyEl,t('badQty',{max}));
      if(kg!==undefined&&!validKg(kg))return invalid(mass,t('badWeight'));
      values[item.id]=makeSet(qty,kg);
    }
    panel.close();
    if(mode==='guide')logGuided({values,index});
    else mark(kind,1,false,{values,index});
  });
}
// Compare calendar weeks through the same weekday. All dates use the local day.
function weekTotals(start,end,source=state){
  const total={start,end,active:0,rounds:0,sets:0,reps:0,seconds:0,volume:0,loaded:0,xp:0,moves:{},days:[]};
  for(let i=0;i<7;i++){
    const date=shift(start,i);
    if(date>end){total.days.push(null);continue;}
    const day=stats(date,source);
    total.days.push(day.sets);
    if(!day.sets)continue;
    total.active++;total.rounds+=day.done;total.sets+=day.sets;
    total.xp+=day.sets*10+(day.finished?25:0);
    for(const it of day.items){
      if(!it.n)continue;
      if(it.unit==='s')total.seconds+=it.amount;
      else total.reps+=it.amount;
      total.volume+=it.volume;
      const move=total.moves[it.id]??={id:it.id,name:it.name,unit:it.unit,sets:0,amount:0,volume:0,peak:null};
      move.sets+=it.n;move.amount+=it.amount;move.volume+=it.volume;
      it.loads.forEach((kg,n)=>{
        if(kg==null)return;
        total.loaded++;
        const qty=it.row[n];
        if(!move.peak||kg>move.peak.kg||(kg===move.peak.kg&&qty>move.peak.qty))
          move.peak={kg,qty,date};
      });
    }
  }
  return total;
}
function compareWeek(anchor,now=today,source=state){
  const start=mondayOf(anchor>now?now:anchor),last=shift(start,6);
  const end=now<last?now:last;
  const current=weekTotals(start,end,source);
  const previous=weekTotals(shift(start,-7),shift(end,-7),source);
  return {current,previous};
}
function recapDates(span){
  const showYear=span.start.slice(0,4)!==today.slice(0,4)||span.end.slice(0,4)!==today.slice(0,4);
  const from=dateOnly(span.start,true,showYear);
  return span.start===span.end?from:from+' – '+dateOnly(span.end,true,showYear);
}
function compactLoad(cents){
  const kg=cents/100;
  if(kg>=1000){
    const scale=kg>=1e9?1e9:kg>=1e6?1e6:1e3;
    return number(Math.round(kg/scale*10)/10)+(scale===1e9?'B':scale===1e6?'M':'k');
  }
  return number(kg);
}
function recapMetrics({current,previous}){
  const fields=[['active','activeDays'],['sets','sets'],['rounds','rounds'],['reps','reps']];
  if(current.seconds||previous.seconds)fields.push(['seconds','exerciseTime']);
  if(current.loaded||previous.loaded)fields.push(['volume','volume']);
  fields.push(['xp','XP']);
  return fields.map(([key,label])=>{
    const format=v=>key==='volume'?kgLabel(v/100):key==='seconds'?durationText(v):number(v);
    const diff=current[key]-previous[key];
    const hasPrev=!!previous.active&&(key!=='volume'||previous.loaded>0);
    const hasNow=key!=='volume'||current.loaded>0;
    const canCompare=hasPrev&&hasNow;
    return {key,label:label==='XP'?label:t(label),
      value:hasNow?format(current[key]):'—',before:hasPrev?format(previous[key]):'—',
      diff:canCompare?diff:null,
      delta:canCompare?(diff>0?'+':diff<0?'−':'')+format(Math.abs(diff)):'—'};
  });
}
function rankedMoves(week){
  return Object.values(week.moves).sort((a,b)=>Number(!!b.peak)-Number(!!a.peak)||b.sets-a.sets);
}
function recapText(report,includeMoves=false){
  const {current,previous}=report;
  const lines=[t('brand')+' · '+t('weekRecap'),recapDates(current),''];
  for(const m of recapMetrics(report)){
    if(m.value==='—')continue;
    lines.push(m.label+' · '+m.value+(m.diff!==null&&m.diff!==0?' ('+m.delta+')':''));
  }
  if(previous.active)lines.push(t('comparedWith',{period:recapDates(previous)}));
  if(includeMoves){
    lines.push('');
    for(const move of rankedMoves(current).slice(0,5)){
      const best=move.peak;
      const data=best?t('maxLoad')+' '+setLabel(best.qty,'rep',best.kg):qtyLabel(move.amount,move.unit,true);
      lines.push(move.name+' · '+data);
    }
  }
  return lines.join('\n');
}
function recapLink(text){
  return 'https://t.me/share/url?url='+encodeURIComponent(publicBase+lang+'/')+'&text='+encodeURIComponent(text);
}
let weeklyReport=null;
function drawRecapButton(start){
  const end=shift(start,6);
  const week=weekTotals(start,end<today?end:today);
  $('week-recap').dataset.from=start;
  $('recap-brief').textContent=recapDates(week)+' · '+setsLabel(week.sets)+(week.loaded?' · '+kgLabel(week.volume/100):'');
}
function drawRecap(anchor){
  weeklyReport=compareWeek(anchor);
  const {current,previous}=weeklyReport;
  $('recap-dates').textContent=recapDates(current);
  $('recap-prev').disabled=current.start<=firstDay;
  $('recap-next').disabled=shift(current.start,7)>today;
  $('recap-days').textContent=number(current.active)+' / '+number(current.days.filter(d=>d!==null).length);
  $('recap-xp').textContent=number(current.xp)+' XP';
  $('recap-calendar').replaceChildren(...current.days.map((n,i)=>{
    const date=shift(current.start,i),el=make('span','recap-day');
    el.classList.toggle('has-sets',!!n);
    el.classList.toggle('ahead',n===null);
    if(date===today)el.setAttribute('aria-current','date');
    const caption=displayDay(date)+(n===null?'':' · '+setsLabel(n));
    el.setAttribute('role','img');el.setAttribute('aria-label',caption);el.title=caption;
    el.append(make('small','',shortWeek[i]),n?icon('check'):make('b','',Number(date.slice(-2))));
    return el;
  }));
  $('recap-vs').textContent=t('comparedWith',{period:recapDates(previous)})+
    (previous.active?'':' · '+t('noBaseline'));
  $('recap-values').replaceChildren(...recapMetrics(weeklyReport).map(m=>{
    const load=m.key==='volume';
    const format=value=>load?value.replace(' '+t('kg'),''):value;
    const tr=make('tr'),heading=make('th','',load?m.label+', '+t('kg'):m.label);
    heading.scope='row';tr.dataset.metric=m.key;
    tr.append(heading,make('td','before',format(m.before)),make('td','now',format(m.value)),
      make('td',m.diff>0?'gain':'diff',format(m.delta)));
    return tr;
  }));
  $('volume-note').hidden=!current.loaded&&!previous.loaded;
  const moves=rankedMoves(current);
  $('recap-movements').hidden=!moves.length;
  $('recap-exercises').replaceChildren(...moves.map(move=>{
    const row=make('div','recap-move'),old=previous.moves[move.id];
    const total=make('div','movement-top');
    total.append(make('strong','',move.name),make('span','',setsLabel(move.sets)+' · '+qtyLabel(move.amount,move.unit,true)));
    row.append(total);
    if(move.peak){
      const format=p=>setLabel(p.qty,'rep',p.kg);
      row.append(make('small','',t('maxLoad')+' · '+(old?.peak?format(old.peak)+' → ':'')+format(move.peak)));
      row.append(make('small','',t('volume')+' · '+(old?.peak?kgLabel(old.volume/100)+' → ':'')+kgLabel(move.volume/100)));
    }else if(old){
      row.append(make('small','',t(move.unit==='s'?'exerciseTime':'reps')+' · '+
        qtyLabel(old.amount,move.unit)+' → '+qtyLabel(move.amount,move.unit)));
    }
    return row;
  }));
  $('recap-empty').hidden=current.active!==0;
  $('recap-preview').disabled=!current.active;
  $('recap').scrollTop=0;
}
function drawShareText(){
  const text=recapText(weeklyReport,$('share-exercises').checked);
  $('week-copy-text').value=publicBase+lang+'/\n'+text;
  $('week-copy-text').scrollTop=0;
  $('week-telegram').href=recapLink(text);
  message($('shared-feedback'),'');
}
function bindRecap(){
  $('week-recap').addEventListener('click',()=>{
    sync();
    drawRecap($('week-recap').dataset.from);
    openPanel('recap');
  });
  for(const [id,n] of [['recap-prev',-7],['recap-next',7]])
    $(id).addEventListener('click',()=>drawRecap(shift(weeklyReport.current.start,n)));
  $('recap-preview').addEventListener('click',()=>{
    if(!weeklyReport?.current.active)return;
    $('share-exercises').checked=false;drawShareText();openPanel('week-share');
  });
  $('share-exercises').addEventListener('change',drawShareText);
  $('week-share').addEventListener('close',()=>{
    if($('week-share').open)return;
    $('week-telegram').removeAttribute('href');
    $('week-copy-text').value='';$('share-exercises').checked=false;
  });
  $('week-copy').addEventListener('click',async()=>{
    const field=$('week-copy-text');
    try{
      await navigator.clipboard.writeText(field.value);
      message($('shared-feedback'),t('reportCopied'));
    }catch{field.focus();field.select();message($('shared-feedback'),t('copySelected'));}
  });
}
// Compare the current entry with the same numbered set on a previous date.
function lastSetText(last,unit){
  return t('previousSet')+' · '+dateOnly(last.date,true,last.date.slice(0,4)!==today.slice(0,4))+
    ' · '+setLabel(last.qty,unit,last.kg);
}
function appendSetTools(row,inputs,item,last){
  const qty=inputs.querySelector('input'),weight=inputs.querySelector('input[type=text]');
  if(last){
    const box=make('div','last-record'),fill=make('button','last-fill');
    fill.type='button';
    fill.append(make('span','',lastSetText(last,item.unit)),icon('undo'));
    labelButton(fill,t('usePrevious')+' · '+lastSetText(last,item.unit));
    const delta=make('small','last-delta');
    delta.setAttribute('aria-live','polite');
    const compare=()=>{
      const q=qty.valueAsNumber,kg=weight?readKg(weight.value):undefined;
      const changes=[];
      if(whole(q,qtyMax(item.unit))&&q!==last.qty){
        changes.push((q>last.qty?'+':'−')+qtyLabel(Math.abs(q-last.qty),item.unit,true));
      }
      if(validKg(kg)&&last.kg!=null&&kg!==last.kg){
        changes.push((kg>last.kg?'+':'−')+kgLabel(Math.abs(Math.round(kg*100)-Math.round(last.kg*100))/100));
      }
      message(delta,changes.join('  ·  '));
    };
    fill.addEventListener('click',()=>{
      qty.value=last.qty;
      if(weight)weight.value=kgInput(last.kg);
      for(const field of inputs.querySelectorAll('input'))field.dispatchEvent(new Event('input',{bubbles:true}));
    });
    inputs.addEventListener('input',compare);
    compare();box.append(fill,delta);
    row.insertBefore(box,inputs);
  }
  if(weight){
    const button=make('button','tiny-link load-calc');
    button.type='button';button.append(icon('plates'),t('platesTitle'));
    button.setAttribute('aria-haspopup','dialog');
    button.addEventListener('click',()=>openPlates(weight));
    row.append(button);
  }
}

function routineDetails(plan){
  return movesLabel(plan.items.length)+' · '+setsLabel(plannedTotal(plan))+' · '+t('rest')+' '+durationText(plan.rest);
}
function routineRow(item,plan,custom){
  const meta=namesOf(item.id,{custom});
  const result=make('div','preview-item'),info=make('div'),values=make('div','preview-targets');
  if(item.targets){
    for(const goal of item.targets)values.append(make('span','',setLabel(goal.qty,meta.unit,goal.kg,true)));
  }else{
    values.append(make('span','',setsLabel(plan.rounds)+' · '+setLabel(item.qty,meta.unit,item.kg,true)));
  }
  info.append(make('strong','',meta.name),values);
  result.append(exerciseArt(meta.art),info);
  return result;
}
let nextRoutine=null;
function previewRoutine(data,title,about,mode='load',slot=''){
  const {plan,custom}=data,sharing=mode==='share',saving=mode==='save';
  nextRoutine={...data,mode,slot,day:currentView==='plan'&&draft?draft.day:weekIndex(today)};
  $('preview-title').textContent=title;
  $('preview-about').textContent=about;
  $('preview-details').textContent=routineDetails(plan);
  $('preview-list').replaceChildren(...plan.items.map(item=>routineRow(item,plan,custom)));
  $('export-routine').hidden=!sharing;
  $('use-routine').hidden=sharing;
  $('preview-warning').hidden=saving||!draft?.changed;
  $('apply-routine').querySelector('span').textContent=saving?t('replacePreset'):t('openInPlan');
  message($('preview-error'),'');
  message($('link-feedback'),'');
  if(sharing){
    $('routine-link').value=publicBase+'plan/?lang='+lang+'#plan='+encodeRoutine(packRoutine(plan,custom));
    $('send-routine').hidden=macSave||!navigator.share;
  }
  openPanel('routine-preview');
}
function readPlanLink(value){
  const link=new URL(value);
  check(link.origin===new URL(publicBase).origin&&link.pathname.startsWith(new URL(publicBase).pathname));
  check(link.hash.startsWith('#plan='));
  return unpackRoutine(decodeRoutine(link.hash.slice(6)),state.custom,nextUid);
}
function incomingRoutine(){
  if(!location.hash.startsWith('#plan='))return;
  const code=location.hash.slice(6);
  const clean=appRoot&&document.documentElement.hasAttribute('data-plan-share')?
    new URL(lang+'/',appRoot):location.href.split('#')[0];
  try{history.replaceState(null,'',clean);}catch{}
  // Leave an open form untouched. The full link can also be pasted in My plans.
  if(document.querySelector('dialog[open]')){notify(t('pasteLinkInstead'),6000);return;}
  try{
    const data=unpackRoutine(decodeRoutine(code),state.custom,nextUid);
    previewRoutine(data,t('fromFriend'),t('checkRoutine'));
  }catch{notify(t('badRoutine'),6000);}
}
function applyRoutine(){
  if(!nextRoutine||!$('routine-preview').open||nextRoutine.mode==='share')return;
  if(readStorage()){onDataChange();return;}
  if(refreshDay()){$('routine-preview').close();return;}
  const {plan,custom,day,mode,slot}=nextRoutine;
  if(mode==='save'){
    if(savePreset(slot))$('routine-preview').close();
    else message($('preview-error'),t('saveError'));
    return;
  }
  // Import is a draft only. The existing weekday picker and compatibility
  // checks are the only path that changes the user's training schedule.
  for(const id of ['routine-preview','routine-paste','presets'])$(id).close();
  draft={day,plan:copy(plan),custom:copy(custom),changed:true};
  arranging=false;
  changeView('plan');
  notify(t('chooseAfterImport'));
}
function savePreset(slot){
  if(readStorage()){onDataChange();return false;}
  if(!draft||draft.plan.off||!reviewDraft())return false;
  const before=state;
  const templates={...state.templates,[slot]:packRoutine(draft.plan,draft.custom)};
  state={...state,templates,format:'temp-4'};
  if(!persist()){
    state=before;message($('slot-feedback'),t('saveError'));return false;
  }
  renderPresets();
  message($('slot-feedback'),t('presetSaved',{name:t(slot)}));
  return true;
}
function renderPresets(){
  const allowed=!draft.plan.off&&reviewDraft();
  message($('presets-about'),allowed?t('slotHelp',{day:daysFull[draft.day]}):t('noTemplateDay'));
  message($('slot-feedback'),'');
  $('routine-slots').replaceChildren(...['home','gym'].map(slot=>{
    const packet=state.templates?.[slot];
    const data=packet?unpackRoutine(packet,state.custom,nextUid):null;
    const card=make('section','slot-card'),name=make('h3');
    name.append(icon(slot==='home'?'home':'plates'),t(slot));
    const summary=data?data.plan.items.map(it=>namesOf(it.id,data).name).join(' · '):t('emptySlot');
    const actions=make('div','kit-actions'),save=make('button','secondary');
    save.dataset.saveSlot=slot;
    save.textContent=packet?t('replacePreset'):t('saveHere');
    save.disabled=!allowed;
    labelButton(save,save.textContent+' · '+t(slot));
    save.addEventListener('click',()=>{
      if(packet)previewRoutine(draft,t('replaceSlot',{name:t(slot)}),t('replaceHint'),'save',slot);
      else savePreset(slot);
    });
    if(data){
      const load=make('button','dark',t('open'));
      load.dataset.loadSlot=slot;labelButton(load,t('open')+' · '+t(slot));
      load.addEventListener('click',()=>previewRoutine(data,t(slot),t('checkRoutine')));
      actions.append(load);
    }
    actions.append(save);
    card.append(name,make('p','',summary),actions);
    return card;
  }));
}
function pasteExample(){
  const order=$('paste-order').value;
  return t('bench')+': '+(order==='kg'?'100×10, 110×8, 115×6, 120×4':order==='rep'?'10×100, 8×110, 6×115, 4×120':'4×10')+
    '\n'+t('push')+': 20, 20, 15\n'+t('plank')+': 30 '+t('sec')+', 45 '+t('sec');
}
function checkPaste(){
  const raw=$('paste-text').value.trim();
  message($('paste-error'),'');
  try{
    const data=/^https?:\/\//i.test(raw)?readPlanLink(raw):unpackRoutine(
      parseRoutineText(raw,$('paste-order').value,whole(draft.plan.rest,600,0)?draft.plan.rest:60,state.custom),
      state.custom,nextUid);
    previewRoutine(data,t('previewRoutine'),t('checkRoutine'));
  }catch(err){
    message($('paste-error'),err.line?t('lineError',{n:err.line}):t('badRoutine'));
  }
}
function bindRoutines(){
  $('repeat-day').addEventListener('click',()=>{
    if(readStorage()){onDataChange();return;}
    if(selected>=today||!stats(selected).sets)return;
    previewRoutine({plan:recordedRoutine(selected),custom:state.custom},t('repeatWorkout'),
      t('repeatHelp',{date:dateOnly(selected,false,selected.slice(0,4)!==today.slice(0,4))}));
  });
  $('open-presets').addEventListener('click',()=>{renderPresets();openPanel('presets');});
  $('share-plan').addEventListener('click',()=>{
    if(!draft||draft.plan.off||!reviewDraft())return;
    previewRoutine(draft,t('sendRoutine'),t('publicPlanInfo'),'share');
  });
  $('open-paste').addEventListener('click',()=>{
    message($('paste-error'),'');$('paste-text').placeholder=pasteExample();
    $('fill-example').hidden=!!$('paste-text').value;
    openPanel('routine-paste');
  });
  $('paste-order').addEventListener('change',()=>{$('paste-text').placeholder=pasteExample();});
  $('fill-example').addEventListener('click',()=>{
    $('paste-text').value=pasteExample();$('fill-example').hidden=true;
    message($('paste-error'),'');$('paste-text').focus();
  });
  $('paste-text').addEventListener('input',()=>{
    message($('paste-error'),'');$('fill-example').hidden=!!$('paste-text').value;
  });
  $('check-paste').addEventListener('click',checkPaste);
  $('apply-routine').addEventListener('click',applyRoutine);
  $('routine-preview').addEventListener('close',()=>{
    if($('routine-preview').open)return;
    nextRoutine=null;
    $('routine-link').value='';$('preview-list').replaceChildren();
  });
  $('copy-routine').addEventListener('click',async()=>{
    const field=$('routine-link');
    try{
      await navigator.clipboard.writeText(field.value);
      message($('link-feedback'),t('copied'));
    }catch{field.focus();field.select();message($('link-feedback'),t('copySelected'));}
  });
  $('routine-link').addEventListener('click',e=>e.target.select());
  $('send-routine').addEventListener('click',async()=>{
    try{await navigator.share({title:t('brand'),url:$('routine-link').value});}
    catch(e){if(e.name!=='AbortError')$('copy-routine').click();}
  });
  addEventListener('hashchange',incomingRoutine);
  incomingRoutine();
}

// The calculator is a separate tool. Opening it never records a workout.
const starterEquipment={bar:20,pairs:[[25,1],[20,2],[15,1],[10,1],[5,1],[2.5,1],[1.25,1],[0.5,0]]};
let massField=null,plateSuggestion=null;
function openPlates(field=null){
  massField=field;
  const equipment=state.equipment||starterEquipment;
  $('plate-bar').value=kgInput(equipment.bar);
  const kg=field?readKg(field.value):undefined;
  const planned=draft?.plan.items.find(it=>it.kg!=null)?.kg;
  $('plate-total').value=kgInput(validKg(kg)?kg:field?undefined:(planned??100));
  $('plate-total').placeholder='100';
  $('inventory').open=false;
  $('inventory-rows').replaceChildren(...equipment.pairs.map(([weight,n])=>inventoryRow(weight,n)));
  $('use-mass').hidden=!field;
  paintPlates();openPanel('plate-calc');
}
function inventoryRow(weight,n){
  const row=make('div','pair-row'),value=make('input','pair-weight'),count=make('input','pair-count');
  value.type='text';value.inputMode='decimal';value.value=kgInput(weight);value.autocomplete='off';
  value.placeholder='—';value.setAttribute('aria-label',t('weightKg'));
  count.type='number';count.inputMode='numeric';count.min=0;count.max=12;count.step=1;count.value=n;
  count.setAttribute('aria-label',t('pairCount'));
  const step=amount=>{
    const button=make('button','action-small');
    button.append(icon(amount===1?'plus':'minus'));
    labelButton(button,t(amount===1?'more':'less')+' · '+t('pairCount'));
    button.addEventListener('click',()=>{
      count.value=clamp(Math.round(Number(count.value))+amount,0,12);
      paintPlates();
    });
    return button;
  };
  const remove=make('button','delete-pair');
  remove.append(icon('bin'));labelButton(remove,t('removePlate'));
  remove.addEventListener('click',()=>{
    row.remove();paintPlates();$('add-pair').focus({preventScroll:true});
  });
  const label=make('label','pair-kg');
  label.append(value,make('span','',t('kg')));
  row.append(label,step(-1),count,step(1),remove);
  return row;
}
function currentEquipment(){
  return readEquipment({bar:readKg($('plate-bar').value),pairs:$$('.pair-row').map(row=>[
    readKg(row.querySelector('.pair-weight').value),row.querySelector('.pair-count').valueAsNumber
  ])});
}
function paintBar(load){
  const arm=make('div','bar-sleeve');
  for(const [kg,n] of load){
    for(let i=0;i<n;i++){
      const plate=make('i');
      plate.style.setProperty('--diameter',Math.round(28+Math.min(1,Math.sqrt(kg/25))*72)+'%');
      plate.dataset.size=kg>=20?'large':kg>=10?'medium':'small';
      arm.prepend(plate);
    }
  }
  $('loaded-bar').replaceChildren(arm,make('i','bar-grip'),arm.cloneNode(true));
}
function paintPlates(){
  plateSuggestion=null;
  $('use-mass').disabled=true;
  $('use-mass').textContent=t('useWeight');
  $('plate-result').hidden=true;
  message($('plate-error'),'');message($('pairs-feedback'),'');
  $('plate-error').classList.remove('hint');
  const rows=$$('.pair-row');
  $('add-pair').disabled=rows.length>=12;
  for(const row of rows)row.querySelector('.delete-pair').disabled=rows.length<=1;
  $('keep-pairs').disabled=true;
  let equipment;
  try{equipment=currentEquipment();}
  catch{message($('plate-error'),t('badEquipment'));return;}
  $('keep-pairs').disabled=false;
  const total=readKg($('plate-total').value);
  $('plate-error').classList.toggle('hint',total===undefined);
  if(total===undefined){
    message($('plate-error'),t('enterTotal'));return;
  }
  if(!validKg(total)){message($('plate-error'),t('badWeight'));return;}
  if(total<equipment.bar){message($('plate-error'),t('underBar'));return;}
  const result=plateLoad(total,equipment);
  $('plate-result').hidden=false;
  $('plate-result').classList.toggle('approximate',!result.exact);
  $('plate-status').textContent=result.exact?t('plateExact'):
    t('nearestBelow')+' (−'+kgLabel((Math.round(total*100)-Math.round(result.weight*100))/100)+')';
  $('plate-weight').textContent=kgLabel(result.weight);
  $('plate-each').textContent=kgLabel(result.each);
  paintBar(result.load);
  $('plate-recipe').replaceChildren(...result.load.map(([kg,n])=>make('span','',number(n)+' × '+kgLabel(kg))));
  if(!result.load.length)$('plate-recipe').append(make('span','',t('bareBar')));
  plateSuggestion=result.weight;
  $('use-mass').disabled=false;
  $('use-mass').textContent=t('useWeight')+' · '+kgLabel(plateSuggestion);
}
function bindKit(){
  bindRoutines();
  $('open-plates').addEventListener('click',()=>openPlates());
  $('plate-calc').addEventListener('input',paintPlates);
  $('plate-calc').addEventListener('close',()=>{
    if(!$('plate-calc').open){massField=null;plateSuggestion=null;}
  });
  $('add-pair').addEventListener('click',()=>{
    if($$('.pair-row').length>=12)return;
    const row=inventoryRow(undefined,1);
    $('inventory-rows').append(row);paintPlates();row.querySelector('input').focus();
  });
  $('keep-pairs').addEventListener('click',()=>{
    if(readStorage()){onDataChange();return;}
    let equipment;
    try{equipment=currentEquipment();}catch{paintPlates();return;}
    const before=state;
    state={...state,equipment,format:'temp-4'};
    const saved=persist();
    if(!saved)state=before;
    message($('pairs-feedback'),t(saved?'pairsSaved':'saveError'));
  });
  $('use-mass').addEventListener('click',()=>{
    if(!massField?.isConnected||!validKg(plateSuggestion))return;
    massField.value=kgInput(plateSuggestion);
    massField.dispatchEvent(new Event('input',{bubbles:true}));
    $('plate-calc').close();
  });
}
let incoming=null,dayAlarm=0;
function saveCopy(){
  if(readStorage())onDataChange();
  const text=encodeState(state,2),name=t('brand')+'-3-'+today+'.json';
  if(window.webkit?.messageHandlers?.tempoBackup){
    window.webkit.messageHandlers.tempoBackup.postMessage({text,name});return;
  }
  const link=make('a');
  const url=URL.createObjectURL(new Blob([text],{type:'application/json;charset=utf-8'}));
  link.href=url;link.download=name;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),20000);
}
function bindSettings(){
  $('open-settings').addEventListener('click',()=>{
    sync();soundUI();message($('file-error'),'');$('public-link').hidden=true;openPanel('settings');
  });
  $('settings-plan').addEventListener('click',()=>{$('settings').close();changeView('plan');});
  $('timer-audio').addEventListener('change',e=>setSound(e.target.checked));
  $('export').addEventListener('click',saveCopy);$('export-before').addEventListener('click',saveCopy);
  $('import').addEventListener('click',()=>$('file').click());
  $('file').addEventListener('change',async e=>{
    const file=e.target.files[0];e.target.value='';
    message($('file-error'),'');
    if(!file)return;
    try{
      check(file.size<=12800000);
      const data=decode(await file.text());
      if(!$('settings').open)return;
      incoming=data;
      const n=Object.keys(data.days).length;
      $('restore-count').textContent=t('restoreCount',{days:daysLabel(n)});
      openPanel('restore');
    }catch{message($('file-error'),t('badFile'));}
  });
  $('restore').addEventListener('close',()=>{incoming=null;});
  $('confirm-load').addEventListener('click',()=>{
    if(!incoming)return;
    state=incoming;incoming=null;
    endSession();storageBlocked=false;message($('storage-warning'),'');
    const saved=persist();
    undoStack=[];draft=null;
    resetSolo();periodFocus=today;period='week';metric='rounds';selectedBucket=null;
    $('restore').close();$('settings').close();changeView('day');
    notify(saved?t('restored'):t('sessionOnly'));
  });
}
function nextMidnight(){
  clearTimeout(dayAlarm);
  const next=new Date();next.setHours(24,0,0,25);
  dayAlarm=setTimeout(()=>{if(!refreshDay())nextMidnight();},Math.max(1,next-Date.now()));
}
function refreshDay(){
  const actual=newDay();
  if(actual===today)return false;
  const old=today;
  today=actual;
  if(selected===old||selected>today){selected=today;undoStack=[];}
  if(periodFocus===old||periodFocus>today){periodFocus=today;selectedBucket=null;}
  if(activeMonth===firstOf(old)||activeMonth>today)activeMonth=firstOf(today);
  if($('apply-plan').open)$('apply-plan').close();
  if($('set-log').open)$('set-log').close();
  for(const id of ['week-share','recap'])if($(id).open)$(id).close();
  if(!draft?.changed)draft=null;
  endSession();invalidateSummary();rerender();nextMidnight();
  notify(t('newDay')+' · '+dateOnly(today));
  return true;
}
function onDataChange(){
  endSession();undoStack=[];draft=null;
  for(const panel of $$('dialog[open]'))if(panel.id!=='history')panel.close();
  resetSolo();rerender();
  notify(t('synced'));
}
function sync(){
  if(readStorage())onDataChange();
  refreshDay();tick();
}
for(const panel of $$('dialog')){
  for(const cls of $$('[data-close]',panel))cls.addEventListener('click',()=>panel.close());
  let outside=false;
  panel.addEventListener('pointerdown',e=>{outside=e.target===panel;});
  panel.addEventListener('click',e=>{if(outside && e.target===panel)panel.close();outside=false;});
  panel.addEventListener('close',()=>{outside=false;});
}
for(const btn of $$('.tabs button[data-view]'))btn.addEventListener('click',()=>{sync();changeView(btn.dataset.view);});
$('week').addEventListener('click',event=>{
  const btn=event.target.closest('button[data-day]');if(btn&&!btn.disabled)showDay(btn.dataset.day);
});
$('go-today').addEventListener('click',()=>changeView('day'));
$('add-round').addEventListener('click',()=>startLog('round'));
$('undo').addEventListener('click',()=>mark('undo',-1));
$('off-to-plan').addEventListener('click',()=>changeView('plan',{weekday:weekIndex(today)}));
bindAppearance();bindLanguages();bindWorkout();bindPlanner();bindProgress();bindProfile();bindSettings();bindSetLog();bindRecap();
restoreTime();draw();tick();nextMidnight();
bindChallenge();bindKit();
addEventListener('storage',e=>{if(e.key===storeKey||e.key===null)sync();});
addEventListener('pageshow',sync);
addEventListener('focus',sync);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync();});
if ('serviceWorker' in navigator && appRoot) {
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register(new URL('sw.js',appRoot),{
      scope:appRoot.href, updateViaCache:'none'
    }).catch(()=>{});
  },{once:true});
}
})();
