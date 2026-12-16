import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

const ru = {
  home: 'Главная', schedule: 'Запланировать', join: 'Присоединиться', settings: 'Настройки',
  meeting: 'Комната встречи', welcome: 'Добро пожаловать', tagline: 'Общайтесь без границ',
  create: 'Новая встреча', upcoming: 'Предстоящие', recent: 'Недавние',
  total: 'Всего встреч', minutes: 'Минут в эфире', empty: 'Пока нет встреч. Создайте первую.',
  soon: 'Эта страница появится на следующем этапе.', min: 'мин', instant: 'Быстрая встреча',
  goodMorning: 'Доброе утро', goodAfternoon: 'Добрый день', goodEvening: 'Добрый вечер',
  today: 'Сегодня', viewAll: 'Все встречи', quickJoin: 'Быстрое подключение',
  meetingId: 'ID встречи', copy: 'Копировать', copied: 'Скопировано',
  camera: 'Камера', microphone: 'Микрофон', chat: 'Чат', participants: 'Участники',
  leave: 'Покинуть', more: 'Ещё', shareScreen: 'Демонстрация экрана', stopShare: 'Остановить демонстрацию',
  send: 'Отправить', messagePlaceholder: 'Напишите сообщение...',
  invite: 'Пригласить', leaveConfirm: 'Покинуть встречу?', leaveConfirmText: 'Вы сможете вернуться по ссылке-приглашению.',
  cancel: 'Отмена', leaveMeeting: 'Покинуть встречу', backDashboard: 'На главную',
  title: 'Название', description: 'Описание', date: 'Дата', time: 'Время', duration: 'Длительность',
  meetingOptions: 'Параметры встречи', waitingRoom: 'Зал ожидания', recordMeeting: 'Запись встречи',
  createAndJoin: 'Создать и войти', success: 'Встреча создана', invitation: 'Ссылка-приглашение',
  meetingIdLabel: 'ID встречи или ссылка', displayName: 'Ваше имя', joinMeeting: 'Присоединиться',
  joinPreview: 'Предпросмотр перед входом', invalidMeeting: 'Введите корректный ID встречи',
  profile: 'Профиль', appearance: 'Оформление', language: 'Язык', audioVideo: 'Аудио и видео',
  notifications: 'Уведомления', save: 'Сохранить', saved: 'Настройки сохранены',
  name: 'Имя', email: 'Электронная почта', theme: 'Тема', dark: 'Тёмная', light: 'Светлая',
  system: 'Системная', speaker: 'Динамики', noise: 'Подавление шума',
  notificationMeeting: 'Напоминания о встречах', notificationChat: 'Сообщения в чате',
  calls: 'встречи', titleRequired: 'Добавьте название встречи',
  dateInPast: 'Выберите время в будущем',
  dashHeadline: 'Хорошие беседы', dashAccent: 'начинаются здесь,',
  dashCopy: 'Неважно, где ваши близкие — соберите их вокруг одного разговора.',
  yourPeople: 'Ваши люди', oneTapAway: 'всего в одном касании',
  peopleInvited: 'участника приглашено', teamCall: 'Командная встреча',
  scheduleEyebrow: 'ПЛАНИРУЕМ ВМЕСТЕ', scheduleHeadlineA: 'Немного места',
  scheduleHeadlineB: 'для хорошего разговора.', scheduleCopy: 'Назначьте время и позовите тех, кто важен.',
  details: 'ДЕТАЛИ', durationHint: 'ОКОЛО 2 МИНУТ', ready: 'ВСЁ ГОТОВО',
  joinEyebrow: 'ЗАХОДИТЕ', joinHeadlineA: 'Комната', joinHeadlineB: 'уже ждёт.',
  joinCopy: 'Введите код встречи или ссылку-приглашение. Устройтесь поудобнее — мы проверим, всё ли готово.',
  previewLabel: 'ВАШ ПРЕДПРОСМОТР', microphoneReady: 'Микрофон готов', microphoneOff: 'Микрофон выключен',
  preferencesEyebrow: 'ПАРАМЕТРЫ', settingsHeadlineA: 'Сделайте Joluu', settingsHeadlineB: 'своим.',
  settingsCopy: 'Небольшие настройки, чтобы каждый звонок ощущался по-вашему.',
  identitySettings: 'ПРОФИЛЬ', languageSettings: 'ЯЗЫК', appearanceSettings: 'ВНЕШНИЙ ВИД',
  callQuality: 'КАЧЕСТВО ЗВОНКА', keepInTouch: 'УВЕДОМЛЕНИЯ', defaultOutput: 'По умолчанию',
  roomConversation: 'РАЗГОВОР', roomMeta: '4 человека · закрытая комната',
  live: 'В ЭФИРЕ', connected: 'Подключено', speaking: 'Говорит',
  screenShareTitle: 'Поделитесь тем, что важно.', screenShareCopy: 'Демонстрация экрана включена в тестовой комнате.',
  captions: 'Субтитры', captionsOn: 'Вкл.', raiseHand: 'Поднять руку', lowerHand: 'Опустить руку',
  you: 'Вы', inRoom: 'В комнате', peopleHere: 'здесь',
  mute: 'Выключить микрофон', turnOnMic: 'Включить микрофон',
  turnOffCamera: 'Выключить камеру', turnOnCamera: 'Включить камеру',
  liveCaptions: 'Субтитры', handRaised: 'Рука поднята',
  inThisConversation: 'В ЭТОМ РАЗГОВОРЕ', roomFooter: 'ПОСЛЕДНИЙ ШАГ',
  cityConnected: 'Бишкек · подключение установлено',
  cameraOn: 'Камера включена', cameraOff: 'Камера выключена',
}
export type Key = keyof typeof ru

const ky: Record<Key, string> = {
  home: 'Башкы бет', schedule: 'Пландоо', join: 'Кошулуу', settings: 'Жөндөөлөр',
  meeting: 'Жолугушуу бөлмөсү', welcome: 'Кош келиңиз', tagline: 'Чек арасыз байланышыңыз',
  create: 'Жаңы жолугушуу', upcoming: 'Алдыдагы', recent: 'Акыркы',
  total: 'Жалпы жолугушуулар', minutes: 'Эфирдеги мүнөттөр', empty: 'Азырынча жолугушуу жок. Биринчисин түзүңүз.',
  soon: 'Бул барак кийинки этапта кошулат.', min: 'мүн', instant: 'Тез жолугушуу',
  goodMorning: 'Кутмандуу эртең менен', goodAfternoon: 'Кутмандуу күн', goodEvening: 'Кутмандуу кеч',
  today: 'Бүгүн', viewAll: 'Бардык жолугушуулар', quickJoin: 'Тез кошулуу',
  meetingId: 'Жолугушуу ID', copy: 'Көчүрүү', copied: 'Көчүрүлдү',
  camera: 'Камера', microphone: 'Микрофон', chat: 'Чат', participants: 'Катышуучулар',
  leave: 'Чыгуу', more: 'Дагы', shareScreen: 'Экранды көрсөтүү', stopShare: 'Көрсөтүүнү токтотуу',
  send: 'Жөнөтүү', messagePlaceholder: 'Билдирүү жазыңыз...',
  invite: 'Чакыруу', leaveConfirm: 'Жолугушуудан чыгасызбы?', leaveConfirmText: 'Чакыруу шилтемеси аркылуу кайра кирсеңиз болот.',
  cancel: 'Жокко чыгаруу', leaveMeeting: 'Жолугушуудан чыгуу', backDashboard: 'Башкы бетке',
  title: 'Аталышы', description: 'Сүрөттөмө', date: 'Күн', time: 'Убакыт', duration: 'Узактыгы',
  meetingOptions: 'Жолугушуу параметрлері', waitingRoom: 'Күтүү бөлмөсү', recordMeeting: 'Жолугушууну жаздыруу',
  createAndJoin: 'Түзүү жана кирүү', success: 'Жолугушуу түзүлдү', invitation: 'Чакыруу шилтемеси',
  meetingIdLabel: 'Жолугушуу ID же шилтеме', displayName: 'Аты-жөнүңүз', joinMeeting: 'Кошулуу',
  joinPreview: 'Кирүүдөн мурун алдын ала көрүү', invalidMeeting: 'Жолугушуунун туура ID-син киргизиңиз',
  profile: 'Профиль', appearance: 'Көрүнүш', language: 'Тил', audioVideo: 'Аудио жана видео',
  notifications: 'Эскертүүлөр', save: 'Сактоо', saved: 'Жөндөөлөр сакталды',
  name: 'Аты', email: 'Электрондук почта', theme: 'Тема', dark: 'Караңгы', light: 'Жарык',
  system: 'Системалык', speaker: 'Колонкалар', noise: 'Шууну басуу',
  notificationMeeting: 'Жолугушуу эскертүүлөрү', notificationChat: 'Чат билдирүүлөрү',
  calls: 'жолугушуу', titleRequired: 'Жолугушуунун аталышын жазыңыз',
  dateInPast: 'Келечектеги убакытты тандаңыз',
  dashHeadline: 'Жакшы баарлашуу', dashAccent: 'ушул жерден башталат,',
  dashCopy: 'Жакындарыңыз кайда болбосун — баарын бир сүйлөшүүгө чогултуңуз.',
  yourPeople: 'Жакындарыңыз', oneTapAway: 'бир баскыч аралыкта',
  peopleInvited: 'катышуучу чакырылды', teamCall: 'Командалык жолугушуу',
  scheduleEyebrow: 'БИРГЕ ПЛАНДАЙЛЫ', scheduleHeadlineA: 'Жакшы сүйлөшүүгө',
  scheduleHeadlineB: 'бир аз убакыт бөлүңүз.', scheduleCopy: 'Убакыт белгилеп, маанилүү адамдарды чакырыңыз.',
  details: 'МААЛЫМАТ', durationHint: 'БОЛЖОЛ МЕНЕН 2 МҮНӨТ', ready: 'ДАЯР',
  joinEyebrow: 'КИРИҢИЗ', joinHeadlineA: 'Бөлмөңүз', joinHeadlineB: 'сизди күтөт.',
  joinCopy: 'Жолугушуу кодун же чакыруу шилтемесин киргизиңиз. Биз баары даяр экенин текшеребиз.',
  previewLabel: 'АЛДЫН АЛА КӨРҮҮ', microphoneReady: 'Микрофон даяр', microphoneOff: 'Микрофон өчүк',
  preferencesEyebrow: 'ЖӨНДӨӨЛӨР', settingsHeadlineA: 'Joluuну', settingsHeadlineB: 'өзүңүзгө ылайыктаңыз.',
  settingsCopy: 'Ар бир чалууну өзүңүзгө ыңгайлуу кылган жөндөөлөр.',
  identitySettings: 'ПРОФИЛЬ', languageSettings: 'ТИЛ', appearanceSettings: 'КӨРҮНҮШ',
  callQuality: 'ЧАЛУУ САПАТЫ', keepInTouch: 'ЭСКЕРТҮҮЛӨР', defaultOutput: 'Демейки',
  roomConversation: 'СҮЙЛӨШҮҮ', roomMeta: '4 катышуучу · жабык бөлмө',
  live: 'ТҮЗ ЭФИР', connected: 'Туташты', speaking: 'Сүйлөп жатат',
  screenShareTitle: 'Маанилүү нерсени бөлүшүңүз.', screenShareCopy: 'Экран көрсөтүү демо бөлмөдө иштеп жатат.',
  captions: 'Субтитрлер', captionsOn: 'Күйүк', raiseHand: 'Кол көтөрүү', lowerHand: 'Колду түшүрүү',
  you: 'Сиз', inRoom: 'Бөлмөдө', peopleHere: 'катышуучу',
  mute: 'Микрофонду өчүрүү', turnOnMic: 'Микрофонду күйгүзүү',
  turnOffCamera: 'Камераны өчүрүү', turnOnCamera: 'Камераны күйгүзүү',
  liveCaptions: 'Субтитрлер', handRaised: 'Кол көтөрүлдү',
  inThisConversation: 'БУЛ СҮЙЛӨШҮҮДӨ', roomFooter: 'АКЫРКЫ КАДАМ',
  cityConnected: 'Бишкек · туташуу орнотулду',
  cameraOn: 'Камера күйүк', cameraOff: 'Камера өчүк',
}

export type Language = 'ru' | 'ky'
type Value = { language: Language; setLanguage: (l: Language) => void; t: (k: Key) => string }
const Context = createContext<Value | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() =>
    localStorage.getItem('language') === 'ky' ? 'ky' : 'ru')

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
  }, [language])

  const t = (key: Key) => (language === 'ru' ? ru : ky)[key]
  return <Context.Provider value={{ language, setLanguage, t }}>{children}</Context.Provider>
}

export function useLanguage() {
  const value = useContext(Context)
  if (!value) throw new Error('LanguageProvider is missing')
  return value
}
