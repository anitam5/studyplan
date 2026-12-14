(async () => {
  const STORAGE_KEY = "planer-nauki-v1";
  const ONBOARDING_KEY = "estudyante-onboarding-complete-v1";
  const DEVICE_MODE_KEY = "estudyante-device-mode-v1";
  const COLORS = ["#F28C38", "#E9A45E", "#D97852", "#A7AD70", "#D78B6E", "#C8A15A", "#73A895", "#CB8067"];
  const GREETINGS = [
    "Miło Cię widzieć!",
    "Zaczynamy? Nauka czeka!",
    "Każdy krok przybliża do celu!",
    "Nauka we własnym tempie — zaczynamy!",
    "Przed nami dobry tydzień!",
    "Czas na naukę — działamy!",
    "Mały krok też prowadzi do celu!"
  ];
  const LAST_GREETING_KEY = "studyplan-last-greeting-v1";
  const DAY_NAMES = ["pon.", "wt.", "śr.", "czw.", "pt.", "sob.", "niedz."];
  const DAY_FULL_NAMES = ["poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota", "niedziela"];
  const PRIORITY_LABELS = { low: "Niski", medium: "Normalny", high: "Wysoki" };
  const ASSESSMENT_LABELS = { quiz: "Kartkówka", test: "Sprawdzian", exam: "Egzamin", "written-work": "Praca pisemna" };
  const DIFFICULTY_DURATIONS = { easy: 180, medium: 300, hard: 480, "very-hard": 720 };
  const DIFFICULTY_LABELS = { easy: "Łatwy", medium: "Średni", hard: "Trudny", "very-hard": "Bardzo trudny" };
  const TOPICS = [
    { keys: ["ulamki", "ułamek", "ulamek", "licznik", "mianownik"], title: "Ułamki zwykłe", explain: "Ułamek zapisuje część całości. Licznik (na górze) mówi, ile części bierzemy, a mianownik (na dole) — na ile równych części podzielono całość.", analogy: "Wyobraź sobie pizzę podzieloną na 8 kawałków. Jeśli zjesz 3 kawałki, zjesz 3/8 pizzy.", example: "Przy dodawaniu 1/4 + 2/4 mianownik pozostaje taki sam, a dodajemy liczniki: 1/4 + 2/4 = 3/4.", quiz: "Ile wynosi 2/5 + 1/5? Spróbuj samodzielnie, zanim sprawdzisz wynik." },
    { keys: ["rownani", "równani", "x =", "niewiadom", "równanie"], title: "Równania", explain: "Równanie to zagadka z liczbą ukrytą pod literą. Obie strony znaku „=” muszą mieć tę samą wartość. Aby znaleźć niewiadomą, wykonuj to samo działanie po obu stronach.", analogy: "Wyobraź sobie wagę: jeśli zdejmiesz 3 kg z lewej szalki, zdejmij też 3 kg z prawej, aby zachować równowagę.", example: "x + 3 = 8. Odejmij 3 po obu stronach: x = 8 − 3, więc x = 5.", quiz: "Spróbuj rozwiązać równanie x + 6 = 14. Jakie działanie wykonasz po obu stronach?" },
    { keys: ["procent", "%"], title: "Procenty", explain: "Procent znaczy „na sto”. 25% to 25 ze 100, czyli jedna czwarta całości. Aby obliczyć procent z liczby, zamień procent na ułamek dziesiętny i pomnóż.", analogy: "Rabat 20% oznacza, że z każdych 100 zł odejmujesz 20 zł.", example: "10% z 80 = 0,10 × 80 = 8.", quiz: "Ile wynosi 50% z 36? Podpowiedź: 50% to połowa." },
    { keys: ["fotosyntez", "chlorofil", "chloroplast"], title: "Fotosynteza", explain: "Roślina wykorzystuje energię światła, wodę pobraną z gleby i dwutlenek węgla z powietrza, aby wytworzyć cukier (pokarm). Przy okazji uwalnia tlen.", analogy: "Liść działa jak mała kuchnia zasilana energią słoneczną: woda i CO₂ są składnikami, światło uruchamia przepis, a powstają cukier i tlen.", example: "W skrócie: woda + dwutlenek węgla + światło → cukier + tlen.", quiz: "Jakiego gazu roślina potrzebuje z powietrza do fotosyntezy?" },
    { keys: ["komork", "komórk", "organell"], title: "Komórka", explain: "Komórka to najmniejsza jednostka, która potrafi wykonywać czynności życiowe. Błona komórkowa kontroluje, co wchodzi i wychodzi, a jądro przechowuje instrukcje dla komórki.", analogy: "Komórka przypomina miasto: błona to granica i brama, jądro to centrum zarządzania, a mitochondria dostarczają energię.", example: "Komórki roślin mają dodatkowo ścianę komórkową i chloroplasty, których nie mają typowe komórki zwierzęce.", quiz: "Która część komórki działa jak centrum zarządzania?" },
    { keys: ["atom", "proton", "neutron", "elektron"], title: "Atom", explain: "Atom składa się z jądra, w którym znajdują się protony o ładunku dodatnim oraz neutrony bez ładunku. Wokół jądra poruszają się elektrony o ładunku ujemnym.", analogy: "Pomyśl o jądrze jak o ciężkim środku układu, a o elektronach jak o lekkich cząstkach, które je otaczają.", example: "W obojętnym atomie wodoru znajduje się jeden proton i jeden elektron.", quiz: "Które cząstki w atomie mają ładunek ujemny?" },
    { keys: ["newton", "siła", "sila", "przyspieszeni", "ruch"], title: "Siła i ruch", explain: "Siła może zmienić ruch lub kształt przedmiotu. Im większa siła działa na tę samą masę, tym większe przyspieszenie. Zapisujemy to jako F = m × a.", analogy: "Łatwiej rozpędzić pusty wózek niż ciężko załadowany — ta sama siła daje lżejszemu większe przyspieszenie.", example: "Na masę 2 kg działa siła 6 N. Przyspieszenie wynosi a = F/m = 6/2 = 3 m/s².", quiz: "Co mocniej przyspieszy przy tej samej sile: lekki czy ciężki wózek?" },
    { keys: ["obieg wody", "parowani", "skraplani", "opad"], title: "Obieg wody", explain: "Słońce ogrzewa wodę, która paruje. Para wodna w atmosferze ochładza się i skrapla, tworząc chmury. Następnie woda spada jako deszcz lub śnieg i wraca do rzek, jezior oraz mórz.", analogy: "To naturalny obieg: woda unosi się do atmosfery, gromadzi w chmurach, a potem wraca na ziemię.", example: "Kałuża po deszczu znika w słońcu, ponieważ zawarta w niej woda paruje.", quiz: "Co dostarcza energii napędzającej obieg wody?" },
    { keys: ["zdanie złożone", "zdanie pojedyncze", "orzeczeni", "podmiot"], title: "Części zdania", explain: "Podmiot wskazuje, kto lub co wykonuje czynność, a orzeczenie mówi, co robi podmiot albo w jakim jest stanie.", analogy: "W zdaniu „Kot śpi” kot odpowiada na pytanie „kto?”, a wyraz „śpi” — na pytanie „co robi?”.", example: "W zdaniu „Ola czyta książkę” podmiotem jest Ola, a orzeczeniem — wyraz „czyta”.", quiz: "W zdaniu „Pies biegnie szybko” wskaż podmiot i orzeczenie." },
    { keys: ["czas przeszły", "czas teraźniejszy", "czas przyszły", "czasy angielskie", "past simple", "present simple", "future simple"], title: "Czasy gramatyczne", explain: "Czasownik pokazuje, kiedy dzieje się czynność: w przeszłości, teraz lub w przyszłości. Najpierw ustal, kiedy wydarzenie ma miejsce, dopiero potem dobierz formę czasownika.", analogy: "To jak datownik do zdania: pomaga ustawić wydarzenie na osi czasu.", example: "„Wczoraj czytałem” — przeszłość; „Teraz czytam” — teraźniejszość; „Jutro będę czytać” — przyszłość.", quiz: "W którym czasie jest zdanie: „Jutro odwiedzę babcię”?" },
    { keys: ["druga wojna", "ii wojna", "pierwsza wojna", "i wojna", "historia"], title: "Jak uczyć się historii", explain: "W historii połącz cztery elementy: kiedy (daty), gdzie (miejsce), dlaczego (przyczyny) i co się zmieniło (skutki). Same daty łatwiej zapamiętać, kiedy mają sens w opowieści.", analogy: "Każde wydarzenie historyczne to rozdział opowieści z bohaterami, przyczyną i konsekwencjami.", example: "Ułóż krótką oś czasu z trzema wydarzeniami i dodaj do każdego po jednej przyczynie oraz jednym skutku.", quiz: "Jakie pytanie pomaga zrozumieć, dlaczego wydarzenie historyczne się zaczęło?" },
    { keys: ["kontynent", "geografi", "stolica", "rzeka"], title: "Jak uczyć się geografii", explain: "W geografii łącz miejsce z jego cechą: ukształtowaniem terenu, klimatem, wodą lub działalnością ludzi. Korzystaj z mapy i porównuj regiony zamiast zapamiętywać oderwane listy.", analogy: "Mapa to plan okolicy: symbole i kolory opowiadają, co znajduje się w danym miejscu.", example: "Aby zapamiętać państwo, pokaż je na mapie, wskaż sąsiadów i nazwij stolicę.", quiz: "Co łatwiej zapamiętać: samą nazwę rzeki czy jej położenie na mapie?" },
    { keys: ["kwas", "zasada", "ph", "odczyn"], title: "Kwasy i zasady", explain: "Skala pH opisuje odczyn roztworu. pH poniżej 7 oznacza odczyn kwaśny, 7 — obojętny, a powyżej 7 — zasadowy.", analogy: "Skala pH działa jak suwak: poniżej środka odczyn jest kwaśny, w środku — obojętny, a powyżej — zasadowy.", example: "Sok z cytryny ma odczyn kwaśny, a czysta woda — w przybliżeniu obojętny.", quiz: "Czy roztwór o pH 9 jest kwaśny, obojętny czy zasadowy?" },
    { keys: ["dzielenie pisemne", "mnożenie pisemne", "tabliczka mnożenia"], title: "Działania pisemne", explain: "Zapisz liczby jedna pod drugą, ustawiając cyfry jedności, dziesiątek i setek w odpowiednich kolumnach. Obliczaj od prawej strony, a przeniesione wartości zapisuj nad kolejną kolumną.", analogy: "Każda kolumna to osobny rząd siedzeń: jedności siedzą pod jednościami, dziesiątki pod dziesiątkami.", example: "Przy dodawaniu 28 + 17 najpierw dodaj jedności (8 + 7 = 15), zapisz 5 i przenieś 1 dziesiątkę.", quiz: "Dlaczego przy dodawaniu pisemnym ustawiamy cyfry w kolumnach?" },
    { keys: ["uklad sloneczny", "układ słoneczny", "planeta", "kosmos", "astronomi"], title: "Układ Słoneczny", explain: "W centrum Układu Słonecznego znajduje się Słońce. Planety krążą wokół niego po orbitach. Ziemia jest trzecią planetą od Słońca.", analogy: "Wyobraź sobie Słońce jako latarnię, a planety jako wędrowców poruszających się po swoich ścieżkach wokół niej.", example: "Kolejność od Słońca: Merkury, Wenus, Ziemia, Mars, Jowisz, Saturn, Uran, Neptun.", quiz: "Która planeta jest najbliżej Słońca?" },
    { keys: ["metafor", "porownani", "porównani", "epitet", "srodek stylistyczny", "środek stylistyczny"], title: "Środki stylistyczne", explain: "Środek stylistyczny to sposób, w jaki autor ożywia tekst. Porównanie zestawia dwie rzeczy (często ze słowem „jak”), a metafora mówi o jednej rzeczy tak, jakby była inną.", analogy: "To literackie filtry: pomagają czytelnikowi zobaczyć obraz lub poczuć emocję mocniej.", example: "„Lekki jak piórko” to porównanie; „morze świateł” to metafora.", quiz: "Czy w wyrażeniu „szybki jak wiatr” jest porównanie czy metafora?" },
    { keys: ["energia", "elektrycz", "obwod", "obwód", "prad", "prąd"], title: "Energia i prąd elektryczny", explain: "Prąd elektryczny to uporządkowany ruch ładunków. Żeby popłynął, obwód musi być zamknięty: źródło (np. bateria), przewody i odbiornik tworzą pełną drogę.", analogy: "Prąd w zamkniętym obwodzie przypomina wodę krążącą w szczelnej rurze napędzanej pompą.", example: "Jeśli wyłącznik jest otwarty, droga jest przerwana i żarówka nie świeci.", quiz: "Co się stanie z żarówką, gdy przerwiesz obwód?" }
  ];
  const $ = (selector) => document.querySelector(selector);
  const AI_API_BASE_URL = (window.EDUO_API_BASE_URL || "").replace(/\/+$/, "");
  const apiUrl = (path) => `${AI_API_BASE_URL}${path}`;
  const today = dateKey(new Date());
  const PHOTO_DB_NAME = "estudyante-material-photos";
  const PHOTO_STORE_NAME = "photos";
  let toastTimer;
  let photoDbPromise;
  const photoUrls = new Map();
  let mascotTimer;
  let mascotIdleTimer;
  let mascotInstanceCount = 0;
  let chatIdleTimer;
  let chatLastActivityAt = 0;
  let chatRequestPending = false;
  let selectedArchiveId = null;
  let welcomeStarted = false;
  let legacyNameMigrated = false;
  let weekStart = mondayOf(new Date());
  let planView = "week";
  let selectedDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
  let state = createEmptyState();

  const ARCHIVE_RETENTION_MS = {
    "5h": 5 * 60 * 60 * 1000,
    "7d": 7 * 24 * 60 * 60 * 1000,
    "30d": 30 * 24 * 60 * 60 * 1000,
    "90d": 90 * 24 * 60 * 60 * 1000
  };
  const CHAT_IDLE_TIMEOUT_MS = 5 * 60 * 1000;

  function createEmptyState() {
    return {
      subjects: [],
      tasks: [],
      sessions: [],
      availability: defaultAvailability(),
      generated: false,
      archiveRetention: "off",
      currentChat: createConversation(),
      chatSessions: []
    };
  }

  function createConversation(messages = []) {
    const now = new Date().toISOString();
    return { id: makeId(), title: "Nowa rozmowa", createdAt: now, updatedAt: now, messages };
  }

  function migrateAssistantName(text) {
    const updatedText = text.replace(/\bkiro\b/gi, "Eduo");
    if (updatedText !== text) legacyNameMigrated = true;
    return updatedText;
  }

  function normalizeConversation(conversation) {
    if (!conversation || typeof conversation !== "object") return null;
    const messages = Array.isArray(conversation.messages) ? conversation.messages : [];
    const normalizedMessages = messages
      .filter((item) => item && ["user", "assistant"].includes(item.role) && typeof (item.text ?? item.content) === "string")
      .slice(-40)
      .map((item) => ({ role: item.role, text: migrateAssistantName(String(item.text ?? item.content)).slice(0, 8000), mood: typeof item.mood === "string" ? item.mood : "idle" }));
    return {
      id: typeof conversation.id === "string" ? conversation.id : makeId(),
      title: typeof conversation.title === "string" && conversation.title.trim() ? migrateAssistantName(conversation.title).slice(0, 60) : "Rozmowa z Eduo",
      createdAt: typeof conversation.createdAt === "string" ? conversation.createdAt : new Date().toISOString(),
      updatedAt: typeof conversation.updatedAt === "string" ? conversation.updatedAt : new Date().toISOString(),
      messages: normalizedMessages
    };
  }

  function conversationsFromData(parsed) {
    let currentChat = normalizeConversation(parsed.currentChat);
    let chatSessions = Array.isArray(parsed.chatSessions)
      ? parsed.chatSessions.map(normalizeConversation).filter(Boolean)
      : [];
    if (!currentChat && Array.isArray(parsed.chat)) {
      const legacyMessages = parsed.chat
        .filter((item) => item && ["user", "assistant"].includes(item.role) && typeof item.text === "string")
        .slice(-40)
        .map((item) => ({ role: item.role, text: migrateAssistantName(item.text).slice(0, 8000), mood: item.mood || "idle" }));
      if (legacyMessages.length) {
        const firstQuestion = legacyMessages.find((message) => message.role === "user")?.text;
        const legacyChat = createConversation(legacyMessages);
        legacyChat.title = firstQuestion ? firstQuestion.slice(0, 48) : "Zapisana rozmowa";
        chatSessions.push(legacyChat);
      }
    }
    return { currentChat: currentChat || createConversation(), chatSessions };
  }

  function dateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function dateFromKey(key) {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function addDays(date, amount) {
    const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    copy.setDate(copy.getDate() + amount);
    return copy;
  }

  function addMonths(date, amount) {
    const target = new Date(date.getFullYear(), date.getMonth() + amount, 1);
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    target.setDate(Math.min(date.getDate(), lastDay));
    return target;
  }

  function mondayOf(date) {
    const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    copy.setDate(copy.getDate() - ((copy.getDay() + 6) % 7));
    return copy;
  }

  function defaultAvailability() {
    return Array.from({ length: 7 }, (_, index) => ({
      enabled: index < 5,
      intervals: [{ start: index < 5 ? "16:00" : "10:00", end: index < 5 ? "19:00" : "14:00" }]
    }));
  }

  function normalizeAvailability(items) {
    if (!Array.isArray(items) || items.length !== 7) throw new Error("W pliku brakuje ustawień dostępności.");
    const defaults = defaultAvailability();
    return items.map((item, index) => {
      const sourceIntervals = Array.isArray(item?.intervals)
        ? item.intervals
        : [{ start: item?.start, end: item?.end }];
      const intervals = sourceIntervals
        .filter((interval) => isTime(interval?.start) && isTime(interval?.end) && interval.start < interval.end)
        .map((interval) => ({ start: interval.start, end: interval.end }))
        .sort((a, b) => a.start.localeCompare(b.start));
      const mergedIntervals = [];
      intervals.forEach((interval) => {
        const previous = mergedIntervals.at(-1);
        if (previous && interval.start <= previous.end) {
          if (interval.end > previous.end) previous.end = interval.end;
        } else mergedIntervals.push(interval);
      });
      return {
        enabled: Boolean(item?.enabled),
        intervals: Array.isArray(item?.intervals) ? mergedIntervals : mergedIntervals.length ? mergedIntervals : defaults[index].intervals
      };
    });
  }

  function makeId() {
    return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 3200);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      console.error("Nie udało się zapisać planera w przeglądarce.", error);
      showToast("Nie udało się zapisać zmian. Sprawdź wolne miejsce w przeglądarce.");
      return false;
    }
  }

  function openPhotoDatabase() {
    if (!("indexedDB" in window)) return Promise.reject(new Error("Ta przeglądarka nie obsługuje lokalnego zapisu zdjęć."));
    if (!photoDbPromise) {
      photoDbPromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(PHOTO_DB_NAME, 1);
        request.onupgradeneeded = () => request.result.createObjectStore(PHOTO_STORE_NAME);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error("Nie udało się otworzyć pamięci zdjęć."));
        request.onblocked = () => reject(new Error("Pamięć zdjęć jest zablokowana przez inną kartę aplikacji."));
      });
    }
    return photoDbPromise;
  }

  async function writePhoto(id, blob) {
    const database = await openPhotoDatabase();
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(PHOTO_STORE_NAME, "readwrite");
      transaction.objectStore(PHOTO_STORE_NAME).put(blob, id);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Nie udało się zapisać zdjęcia."));
      transaction.onabort = () => reject(transaction.error || new Error("Zapis zdjęcia został przerwany."));
    });
  }

  async function readPhotoUrl(id) {
    if (photoUrls.has(id)) return photoUrls.get(id);
    const database = await openPhotoDatabase();
    const blob = await new Promise((resolve, reject) => {
      const transaction = database.transaction(PHOTO_STORE_NAME, "readonly");
      const request = transaction.objectStore(PHOTO_STORE_NAME).get(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Nie udało się odczytać zdjęcia."));
    });
    if (typeof blob !== "string" || !blob.startsWith("data:image/")) return null;
    photoUrls.set(id, blob);
    return blob;
  }

  async function deletePhoto(id) {
    const database = await openPhotoDatabase();
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(PHOTO_STORE_NAME, "readwrite");
      transaction.objectStore(PHOTO_STORE_NAME).delete(id);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Nie udało się usunąć zdjęcia."));
      transaction.onabort = () => reject(transaction.error || new Error("Usuwanie zdjęcia zostało przerwane."));
    });
    photoUrls.delete(id);
  }

  async function clearStoredPhotos() {
    photoUrls.clear();
    if (!("indexedDB" in window)) return;
    const database = await openPhotoDatabase();
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(PHOTO_STORE_NAME, "readwrite");
      transaction.objectStore(PHOTO_STORE_NAME).clear();
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Nie udało się wyczyścić zdjęć materiałów."));
      transaction.onabort = () => reject(transaction.error || new Error("Czyszczenie zdjęć materiałów zostało przerwane."));
    });
  }

  async function compressPhoto(file) {
    if (!file.type.startsWith("image/")) throw new Error("Wybierz plik graficzny.");
    if (file.size > 12 * 1024 * 1024) throw new Error("Zdjęcie jest za duże. Maksymalny rozmiar pliku to 12 MB.");
    let bitmap;
    try {
      bitmap = await createImageBitmap(file);
    } catch {
      throw new Error("Nie udało się otworzyć zdjęcia. Wybierz obraz JPG, PNG lub WebP.");
    }
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) {
      bitmap.close();
      throw new Error("Nie udało się przygotować zdjęcia.");
    }
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result);
        else reject(new Error("Nie udało się przygotować zdjęcia."));
      }, "image/jpeg", .84);
    });
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Nie udało się przygotować zdjęcia do zapisu."));
      reader.readAsDataURL(blob);
    });
  }

  function loadState() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return;
      const parsed = JSON.parse(stored);
      if (!parsed || !Array.isArray(parsed.subjects) || !Array.isArray(parsed.tasks)) throw new Error("Nieprawidłowy format zapisanych danych.");
      const subjects = parsed.subjects.filter((item) => item && typeof item.id === "string" && typeof item.name === "string");
      const subjectIds = new Set(subjects.map((item) => item.id));
      const oldSessions = Array.isArray(parsed.sessions) ? parsed.sessions.filter((item) => item && typeof item.id === "string" && typeof item.date === "string") : [];
      const sessionsByTask = new Map();
      oldSessions.forEach((session) => {
        if (!sessionsByTask.has(session.taskId)) sessionsByTask.set(session.taskId, []);
        sessionsByTask.get(session.taskId).push(session);
      });
      const tasks = parsed.tasks.filter((item) => item && typeof item.id === "string" && typeof item.title === "string" && subjectIds.has(item.subjectId) && Number.isFinite(item.duration))
        .map((task) => {
          const taskSessions = sessionsByTask.get(task.id) || [];
          const firstSession = taskSessions.map((session) => session.date).filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date)).sort()[0];
          const legacyWeek = firstSession
            ? dateKey(mondayOf(dateFromKey(firstSession)))
            : task.due && /^\d{4}-\d{2}-\d{2}$/.test(task.due) ? dateKey(mondayOf(dateFromKey(task.due))) : dateKey(weekStart);
          const difficulty = Object.prototype.hasOwnProperty.call(DIFFICULTY_DURATIONS, task.difficulty) ? task.difficulty : "";
          return {
            ...task,
            difficulty,
            duration: difficulty && !task.chapterId ? DIFFICULTY_DURATIONS[difficulty] : task.duration,
            completed: Boolean(task.completed),
            assessmentType: ASSESSMENT_LABELS[task.assessmentType] ? task.assessmentType : "",
            dueDate: typeof task.dueDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate) ? task.dueDate : "",
            week: /^\d{4}-\d{2}-\d{2}$/.test(task.week) ? task.week : legacyWeek
          };
        });
      const taskIds = new Set(tasks.map((item) => item.id));
      const sessions = oldSessions.filter((item) => taskIds.has(item.taskId) && Number.isFinite(item.minutes))
        .map((item) => ({ ...item, completed: Boolean(item.completed) }));
      const availability = Array.isArray(parsed.availability) && parsed.availability.length === 7
        ? normalizeAvailability(parsed.availability)
        : defaultAvailability();
      state = {
        subjects,
        tasks,
        sessions,
        availability,
        generated: Boolean(parsed.generated),
        archiveRetention: ["off", ...Object.keys(ARCHIVE_RETENTION_MS)].includes(parsed.archiveRetention) ? parsed.archiveRetention : "off",
        ...conversationsFromData(parsed)
      };
      if (legacyNameMigrated) saveState();
    } catch (error) {
      console.error("Nie udało się odczytać danych planera.", error);
      showToast("Zapisane dane są nieprawidłowe. Rozpoczynamy nowy plan.");
    }
  }

  function isTime(value) {
    return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
  }

  function subjectFor(id) { return state.subjects.find((subject) => subject.id === id); }
  function taskFor(id) { return state.tasks.find((task) => task.id === id); }
  function minutesOf(time) { const [hours, minutes] = time.split(":").map(Number); return hours * 60 + minutes; }
  function roundUpToFive(value) { return Math.ceil(value / 5) * 5; }
  function timeLabel(value) { return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`; }
  function formatWeekRange(startDate) {
    const endDate = addDays(startDate, 6);
    const formatter = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long" });
    const endWithYear = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" });
    const sameMonth = startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear();
    if (sameMonth) return `${startDate.getDate()}–${endWithYear.format(endDate)}`;
    if (startDate.getFullYear() === endDate.getFullYear()) return `${formatter.format(startDate)} – ${endWithYear.format(endDate)}`;
    const fullDate = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" });
    return `${fullDate.format(startDate)} – ${fullDate.format(endDate)}`;
  }

  function completedMinutes(taskId) {
    return state.sessions.reduce((total, session) => total + (session.taskId === taskId && session.completed ? session.minutes : 0), 0);
  }

  function taskIsComplete(task) {
    return Boolean(task.completed) || completedMinutes(task.id) >= task.duration;
  }

  function taskProgress() {
    const completed = state.tasks.filter(taskIsComplete).length;
    return { total: state.tasks.length, completed, remaining: state.tasks.length - completed };
  }

  function renderSubjects() {
    const list = $("#subjectsList");
    list.replaceChildren();
    if (!state.subjects.length) {
      const empty = document.createElement("li");
      empty.className = "subject-empty";
      empty.textContent = "Dodaj pierwszy przedmiot, aby rozpocząć.";
      list.append(empty);
    }
    state.subjects.forEach((subject, index) => {
      const item = document.createElement("li");
      item.className = "subject-item";
      const dot = document.createElement("i");
      dot.className = "subject-dot";
      dot.style.background = subject.color || COLORS[index % COLORS.length];
      const name = document.createElement("span");
      name.className = "subject-name";
      name.textContent = subject.name;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "subject-delete";
      remove.setAttribute("aria-label", `Usuń przedmiot ${subject.name}`);
      remove.textContent = "×";
      remove.addEventListener("click", () => removeSubject(subject.id));
      item.append(dot, name, remove);
      list.append(item);
    });
    $("#subjectCount").textContent = String(state.subjects.length);
    const select = $("#taskSubject");
    const previous = select.value;
    select.replaceChildren();
    if (!state.subjects.length) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "Najpierw dodaj przedmiot";
      select.append(option);
    } else {
      state.subjects.forEach((subject) => {
        const option = document.createElement("option");
        option.value = subject.id;
        option.textContent = subject.name;
        select.append(option);
      });
      if (state.subjects.some((subject) => subject.id === previous)) select.value = previous;
    }
    $("#taskForm button[type='submit']").disabled = !state.subjects.length;
    $("#taskForm button[type='submit']").style.opacity = state.subjects.length ? "1" : ".5";
  }

  function renderTasks() {
    const list = $("#tasksList");
    list.replaceChildren();
    const sorted = [...state.tasks].sort((a, b) =>
      priorityRank(b.priority) - priorityRank(a.priority) ||
      (a.chapterTitle || "").localeCompare(b.chapterTitle || "", "pl") ||
      (a.topicOrder || 0) - (b.topicOrder || 0) ||
      a.title.localeCompare(b.title, "pl")
    );
    $("#taskCount").textContent = String(sorted.length);
    $("#listHint").textContent = sorted.length ? "Oznacz tematy jako ukończone" : "Dodaj pierwszy temat";
    const progress = taskProgress();
    const progressPercent = progress.total ? Math.round((progress.completed / progress.total) * 100) : 0;
    const progressBox = $("#taskProgress");
    progressBox.hidden = !progress.total;
    $("#taskProgressLabel").textContent = `Ukończone tematy: ${progress.completed} · Pozostało: ${progress.remaining}`;
    $("#taskProgressPercent").textContent = `${progressPercent}%`;
    const progressBar = $("#taskProgressBar");
    progressBar.style.width = `${progressPercent}%`;
    progressBox.querySelector('[role="progressbar"]').setAttribute("aria-valuenow", String(progressPercent));
    if (!sorted.length) {
      const empty = document.createElement("li");
      empty.className = "empty-list";
      empty.textContent = state.subjects.length ? "Dodaj dział i wypisz wszystkie tematy, a rozplanujemy naukę przed wybranym terminem." : "Dodaj przedmiot, a następnie dział i listę tematów.";
      list.append(empty);
    }
    sorted.forEach((task) => {
      const item = document.createElement("li");
      const completed = taskIsComplete(task);
      item.className = `task-item${completed ? " is-complete" : ""}`;
      const toggle = document.createElement("input");
      toggle.type = "checkbox";
      toggle.className = "task-complete-toggle";
      toggle.checked = completed;
      toggle.setAttribute("aria-label", `${completed ? "Oznacz jako do zrobienia" : "Oznacz jako przerobione"}: ${task.title}`);
      toggle.addEventListener("change", () => toggleTaskComplete(task.id));
      const main = document.createElement("div");
      main.className = "task-item-main";
      const title = document.createElement("span");
      title.className = "task-title";
      title.textContent = task.title;
      const meta = document.createElement("div");
      meta.className = "task-meta";
      const subject = document.createElement("span");
      subject.textContent = subjectFor(task.subjectId)?.name || "Przedmiot";
      if (task.chapterTitle) {
        const chapter = document.createElement("span");
        chapter.className = "task-chapter";
        chapter.textContent = task.chapterTitle;
        meta.append(subject, chapter);
      } else {
        meta.append(subject);
      }
      const difficulty = document.createElement("span");
      difficulty.textContent = DIFFICULTY_LABELS[task.difficulty] || "Poziom trudności nieustawiony";
      const priority = document.createElement("span");
      priority.className = "priority-label";
      priority.textContent = PRIORITY_LABELS[task.priority] || PRIORITY_LABELS.medium;
      let assessment = null;
      if (ASSESSMENT_LABELS[task.assessmentType] && /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate || "")) {
        assessment = document.createElement("span");
        assessment.className = "assessment-label";
        const dueDate = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "short" }).format(dateFromKey(task.dueDate));
        assessment.textContent = `${ASSESSMENT_LABELS[task.assessmentType]} · ${dueDate}`;
      }
      if (completed) {
        const finished = document.createElement("span");
        finished.className = "task-complete-label";
        finished.textContent = "Ukończono ✓";
        meta.append(difficulty, finished);
      } else {
        meta.append(difficulty, priority);
      }
      if (assessment) meta.append(assessment);
      main.append(title, meta);
      const photoIds = [...new Set([
        ...(Array.isArray(task.chapterPhotoIds) ? task.chapterPhotoIds : []),
        ...(Array.isArray(task.photoIds) ? task.photoIds : [])
      ])];
      if (photoIds.length) {
        const gallery = document.createElement("div");
        gallery.className = "task-photo-gallery";
        photoIds.forEach((photoId, photoIndex) => {
          const preview = document.createElement("button");
          preview.type = "button";
          preview.className = "task-photo-preview";
          preview.setAttribute("aria-label", `Otwórz zdjęcie ${photoIndex + 1}: ${task.title}`);
          const image = document.createElement("img");
          image.alt = `Zdjęcie do tematu: ${photoIndex + 1}`;
          preview.append(image);
          preview.addEventListener("click", () => {
            if (!image.src) return;
            $("#taskPhotoPreview").src = image.src;
            $("#taskPhotoDialog").showModal();
          });
          readPhotoUrl(photoId).then((url) => {
            if (url && image.isConnected) image.src = url;
          }).catch((error) => {
            console.error("Nie udało się wyświetlić zdjęcia materiału.", error);
            showToast("Nie udało się odczytać zdjęcia materiału.");
          });
          const removePhoto = document.createElement("button");
          removePhoto.type = "button";
          removePhoto.className = "task-photo-remove";
          removePhoto.textContent = "×";
          const sharedPhoto = task.chapterPhotoIds?.includes(photoId);
          removePhoto.title = sharedPhoto ? "Usuń zdjęcie z całego działu" : "Usuń zdjęcie";
          removePhoto.setAttribute("aria-label", `${sharedPhoto ? "Usuń zdjęcie z działu" : "Usuń zdjęcie"} ${photoIndex + 1}: ${task.title}`);
          removePhoto.addEventListener("click", () => removeTaskPhoto(task.id, photoId));
          const thumbnail = document.createElement("span");
          thumbnail.className = "task-photo-thumbnail";
          thumbnail.append(preview, removePhoto);
          gallery.append(thumbnail);
        });
        main.append(gallery);
      }
      const actions = document.createElement("div");
      actions.className = "task-actions";
      const photoInput = document.createElement("input");
      photoInput.type = "file";
      photoInput.accept = "image/*";
      photoInput.multiple = true;
      photoInput.hidden = true;
      photoInput.setAttribute("aria-label", `Wybierz zdjęcia do tematu: ${task.title}`);
      photoInput.addEventListener("change", async () => {
        const files = Array.from(photoInput.files || []);
        photoInput.value = "";
        await addTaskPhotos(task.id, files);
      });
      const addPhoto = document.createElement("button");
      addPhoto.type = "button";
      addPhoto.className = "task-add-photo";
      addPhoto.setAttribute("aria-label", `Dodaj zdjęcia do tematu: ${task.title}`);
      addPhoto.title = "Dodaj zdjęcia do tematu";
      addPhoto.textContent = "＋";
      addPhoto.addEventListener("click", () => photoInput.click());
      const edit = document.createElement("button");
      edit.type = "button";
      edit.setAttribute("aria-label", `Edytuj ${task.title}`);
      edit.title = "Edytuj temat";
      edit.textContent = "✎";
      edit.addEventListener("click", () => editTask(task.id));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "delete-task";
      remove.setAttribute("aria-label", `Usuń ${task.title}`);
      remove.title = "Usuń temat";
      remove.textContent = "×";
      remove.addEventListener("click", () => removeTask(task.id));
      actions.append(photoInput, addPhoto, edit, remove);
      item.append(toggle, main, actions);
      list.append(item);
    });
  }

  function toggleTaskComplete(id) {
    const task = taskFor(id);
    if (!task) return;
    const completed = !taskIsComplete(task);
    task.completed = completed;
    state.sessions.forEach((session) => {
      if (session.taskId === id) session.completed = completed;
    });
    createPlan(false);
    setMascotMood(completed ? "celebrating" : "planning", 1800);
    showToast(completed ? "Temat oznaczono jako ukończony. Świetna robota! ✨" : "Temat znów jest do przerobienia. Plan został zaktualizowany.");
  }

  function renderAvailability() {
    const list = $("#availabilityList");
    list.replaceChildren();
    state.availability.forEach((availability, index) => {
      const day = document.createElement("section");
      day.className = `availability-day${availability.enabled ? "" : " disabled"}`;
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = availability.enabled;
      checkbox.id = `day-enabled-${index}`;
      checkbox.dataset.day = String(index);
      checkbox.setAttribute("aria-label", `Dostępność: ${DAY_FULL_NAMES[index]}`);
      const label = document.createElement("label");
      label.htmlFor = checkbox.id;
      label.textContent = DAY_FULL_NAMES[index];
      const heading = document.createElement("div");
      heading.className = "availability-day-heading";
      const dayName = document.createElement("div");
      dayName.className = "availability-day-name";
      dayName.append(checkbox, label);
      const add = document.createElement("button");
      add.type = "button";
      add.className = "availability-add";
      add.dataset.day = String(index);
      add.dataset.action = "add";
      add.textContent = "+ Dodaj przedział";
      add.setAttribute("aria-label", `Dodaj godziny nauki: ${DAY_FULL_NAMES[index]}`);
      dayName.append(add);
      heading.append(dayName);
      const intervals = document.createElement("div");
      intervals.className = "availability-intervals";
      if (!availability.intervals.length) {
        const empty = document.createElement("span");
        empty.className = "availability-empty";
        empty.textContent = "Nie dodano jeszcze żadnych godzin.";
        intervals.append(empty);
      }
      availability.intervals.forEach((interval, intervalIndex) => {
        const row = document.createElement("div");
        row.className = "availability-interval";
        const start = document.createElement("input");
        start.type = "time";
        start.value = interval.start;
        start.dataset.day = String(index);
        start.dataset.interval = String(intervalIndex);
        start.dataset.field = "start";
        start.setAttribute("aria-label", `Początek przedziału ${intervalIndex + 1}: ${DAY_FULL_NAMES[index]}`);
        const separator = document.createElement("span");
        separator.className = "time-separator";
        separator.textContent = "–";
        const end = document.createElement("input");
        end.type = "time";
        end.value = interval.end;
        end.dataset.day = String(index);
        end.dataset.interval = String(intervalIndex);
        end.dataset.field = "end";
        end.setAttribute("aria-label", `Koniec przedziału ${intervalIndex + 1}: ${DAY_FULL_NAMES[index]}`);
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "availability-remove";
        remove.dataset.day = String(index);
        remove.dataset.interval = String(intervalIndex);
        remove.dataset.action = "remove";
        remove.textContent = "×";
        remove.title = "Usuń przedział";
        remove.setAttribute("aria-label", `Usuń przedział ${intervalIndex + 1}: ${DAY_FULL_NAMES[index]}`);
        row.append(start, separator, end, remove);
        intervals.append(row);
      });
      day.append(heading, intervals);
      list.append(day);
    });
  }

  function renderWeek() {
    const grid = $("#weekGrid");
    grid.replaceChildren();
    const monthStart = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
    const monthEnd = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
    let firstDate = weekStart;
    let lastDate = addDays(weekStart, 6);
    if (planView === "day") firstDate = lastDate = selectedDate;
    if (planView === "month") {
      firstDate = mondayOf(monthStart);
      lastDate = addDays(mondayOf(monthEnd), 6);
    }
    const formatter = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "short" });
    const fullFormatter = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" });
    const monthFormatter = new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric" });
    $("#weekGrid").classList.toggle("month-grid", planView === "month");
    $("#weekGrid").classList.toggle("single-day-grid", planView === "day");
    $("#planHeading").textContent = planView === "day" ? "Twój plan dnia" : planView === "month" ? "Twój plan miesiąca" : "Twój plan tygodnia";
    $("#weekLabel").textContent = planView === "day"
      ? fullFormatter.format(selectedDate)
      : planView === "month" ? monthFormatter.format(selectedDate) : `${formatter.format(weekStart)} – ${formatter.format(lastDate)}`;
    $("#previousWeek").setAttribute("aria-label", planView === "day" ? "Poprzedni dzień" : planView === "month" ? "Poprzedni miesiąc" : "Poprzedni tydzień");
    $("#nextWeek").setAttribute("aria-label", planView === "day" ? "Następny dzień" : planView === "month" ? "Następny miesiąc" : "Następny tydzień");
    document.querySelectorAll(".plan-view-button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.planView === planView));
    });
    const sessionsByDate = new Map();
    const rangeStart = dateKey(planView === "month" ? monthStart : firstDate);
    const rangeEnd = dateKey(planView === "month" ? monthEnd : lastDate);
    const selectedSessions = state.sessions.filter((session) => session.date >= rangeStart && session.date <= rangeEnd);
    selectedSessions.forEach((session) => {
      if (!sessionsByDate.has(session.date)) sessionsByDate.set(session.date, []);
      sessionsByDate.get(session.date).push(session);
    });
    let weeklyMinutes = 0;
    let weeklyCount = 0;
    for (let date = firstDate; date <= lastDate; date = addDays(date, 1)) {
      const key = dateKey(date);
      const index = (date.getDay() + 6) % 7;
      const day = document.createElement("article");
      day.className = `day${key === today ? " today" : ""}${planView === "month" && date.getMonth() !== selectedDate.getMonth() ? " outside-month" : ""}${key === dateKey(selectedDate) ? " selected-day" : ""}`;
      const head = document.createElement("div");
      head.className = "day-head";
      const name = document.createElement("span");
      name.className = "day-name";
      name.textContent = DAY_NAMES[index];
      const number = document.createElement("span");
      number.className = "day-number";
      number.textContent = String(date.getDate());
      head.append(name, number);
      const items = document.createElement("div");
      items.className = "day-items";
      const sessions = (sessionsByDate.get(key) || []).sort((a, b) => a.start - b.start);
      if (!sessions.length) day.classList.add("no-sessions");
      sessions.forEach((session) => {
        const task = taskFor(session.taskId);
        if (!task) return;
        weeklyMinutes += session.minutes;
        weeklyCount += 1;
        const card = document.createElement("article");
        card.className = `session-card${session.completed ? " completed" : ""}`;
        const time = document.createElement("span");
        time.className = "session-time";
        time.textContent = `${timeLabel(session.start)}–${timeLabel(session.end)}`;
        const title = document.createElement("span");
        title.className = "session-title";
        title.textContent = task.chapterTitle ? `${task.chapterTitle} — ${task.title}` : task.title;
        const subject = document.createElement("span");
        subject.className = "session-subject";
        subject.textContent = subjectFor(task.subjectId)?.name || "Nauka";
        const open = document.createElement("button");
        open.type = "button";
        open.className = "session-open";
        open.setAttribute("aria-label", `Otwórz sesję: ${task.title}`);
        open.append(time, title, subject);
        open.addEventListener("click", () => openSessionDetails(session.id));
        card.append(open);
        const actions = document.createElement("div");
        actions.className = "session-actions";
        const complete = document.createElement("button");
        complete.type = "button";
        complete.className = "session-done";
        complete.textContent = session.completed ? "✓ Sesja ukończona" : "Oznacz sesję jako ukończoną";
        complete.addEventListener("click", () => toggleSession(session.id));
        actions.append(complete);
        if (!session.completed) {
          const missed = document.createElement("button");
          missed.type = "button";
          missed.className = "session-missed";
          missed.textContent = "Zgłoś niezrealizowaną sesję";
          missed.addEventListener("click", () => markSessionMissed(session.id));
          actions.append(missed);
        }
        card.append(actions);
        items.append(card);
      });
      if (!sessions.length) {
        const empty = document.createElement("div");
        empty.className = "empty-day";
        empty.textContent = key < today ? "Miłego dnia!" : "Chwila dla Ciebie";
        items.append(empty);
      }
      day.append(head, items);
      grid.append(day);
    }
    const periodLabel = planView === "day" ? "w tym dniu" : planView === "month" ? "w tym miesiącu" : "w tym tygodniu";
    $("#timeStat").innerHTML = `${weeklyMinutes} <small>min ${periodLabel}</small>`;
    $("#sessionStat").innerHTML = `${weeklyCount} <small>${polishCount(weeklyCount, ["sesja", "sesje", "sesji"])}</small>`;
    const progress = taskProgress();
    $("#materialStat").innerHTML = `${progress.remaining} <small>${polishCount(progress.remaining, ["temat", "tematy", "tematów"])}</small>`;
    document.querySelector(".stats-grid .stat-card:first-child .stat-foot").textContent = `Ukończono: ${progress.completed} · Pozostało: ${progress.remaining}`;
    $("#todayLabel").textContent = planView === "day"
      ? fullFormatter.format(selectedDate).toLocaleUpperCase("pl-PL")
      : planView === "month"
        ? monthFormatter.format(selectedDate).toLocaleUpperCase("pl-PL")
        : `TYDZIEŃ ${formatter.format(weekStart).toLocaleUpperCase("pl-PL")} – ${formatter.format(lastDate).toLocaleUpperCase("pl-PL")}`;
  }

  function openSessionDetails(sessionId) {
    const session = state.sessions.find((item) => item.id === sessionId);
    const task = session && taskFor(session.taskId);
    if (!session || !task) return;
    const date = new Intl.DateTimeFormat("pl-PL", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(dateFromKey(session.date));
    $("#sessionDetailsTopic").textContent = task.title;
    $("#sessionDetailsChapter").textContent = task.chapterTitle || "";
    $("#sessionDetailsChapterRow").hidden = !task.chapterTitle;
    $("#sessionDetailsSubject").textContent = subjectFor(task.subjectId)?.name || "Nauka";
    $("#sessionDetailsDate").textContent = date;
    $("#sessionDetailsTime").textContent = `${timeLabel(session.start)}–${timeLabel(session.end)} (${session.minutes} min)`;
    $("#sessionDetailsStatus").textContent = session.completed ? "Ukończona" : "Zaplanowana";
    $("#sessionDetailsDialog").showModal();
  }

  function renderChat() {
    const messages = $("#chatMessages");
    messages.replaceChildren();
    $("#conversationTitle").textContent = state.currentChat.title || "Nowa rozmowa";
    if (!state.currentChat.messages.length) {
      addChatMessage("assistant", "Cześć! Jestem Eduo ✨ Napisz, co sprawia Ci trudność. Wyjaśnię temat prostym językiem, podam przykład i pomogę Ci go zrozumieć.\n\n— Eduo", "idle");
      return;
    }
    state.currentChat.messages.forEach((message) => addChatMessage(message.role, message.text, message.mood || "idle"));
  }

  function cleanAssistantFormatting(text) {
    return String(text)
      .replace(/\\([*_#`])/g, "$1")
      .replace(/```[\w+-]*\s*/g, "")
      .replace(/```/g, "")
      .replace(/\$\$([\s\S]*?)\$\$/g, "$1")
      .replace(/\$([^$\n]+)\$/g, "$1")
      .replace(/\\\(([\s\S]*?)\\\)/g, "$1")
      .replace(/\\\[([\s\S]*?)\\\]/g, "$1")
      .replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, "$1/$2")
      .replace(/\\(?:left|right)\b/g, "")
      .replace(/\\(?:mathrm|text)\{([^{}]*)\}/g, "$1")
      .replace(/\\[,;!]/g, " ")
      .replace(/\*\*([^*\n]+)\*\*/g, "$1")
      .replace(/__([^_\n]+)__/g, "$1")
      .replace(/\*([^*\n]+)\*/g, "$1")
      .replace(/_([^_\n]+)_/g, "$1")
      .replace(/`([^`\n]+)`/g, "$1")
      .replace(/^ {0,3}#{1,6}\s+/gm, "")
      .replace(/^(\s*)[-+*]\s+/gm, "$1• ")
      .replace(/^ {0,3}>\s?/gm, "")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/[ \t]+([.,!?;:])/g, "$1")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function renderArchive() {
    if (pruneExpiredConversations()) saveState();
    const list = $("#archiveList");
    const preview = $("#archivePreview");
    list.replaceChildren();
    $("#archiveCount").textContent = String(state.chatSessions.length);
    $("#archiveCountHeading").textContent = String(state.chatSessions.length);
    if (!state.chatSessions.length) {
      const empty = document.createElement("div");
      empty.className = "empty-list";
      empty.textContent = "Nie ma tu jeszcze zapisanych rozmów. Rozpocznij nową rozmowę z Eduo, a pojawi się tutaj.";
      list.append(empty);
      preview.innerHTML = '<div class="empty-list">Wybierz rozmowę z archiwum, aby ją przeczytać.</div>';
      selectedArchiveId = null;
      return;
    }
    const conversations = [...state.chatSessions].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    conversations.forEach((conversation) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `archive-item${conversation.id === selectedArchiveId ? " selected" : ""}`;
      const title = document.createElement("strong");
      title.textContent = conversation.title;
      const meta = document.createElement("span");
      const date = new Date(conversation.updatedAt);
      meta.textContent = Number.isNaN(date.getTime()) ? "Rozmowa z Eduo" : date.toLocaleString("pl-PL", { dateStyle: "medium", timeStyle: "short" });
      button.append(title, meta);
      button.addEventListener("click", () => {
        selectedArchiveId = conversation.id;
        renderArchive();
      });
      list.append(button);
    });
    const selected = conversations.find((item) => item.id === selectedArchiveId) || conversations[0];
    selectedArchiveId = selected.id;
    preview.replaceChildren();
    const heading = document.createElement("div");
    heading.className = "archive-preview-heading";
    const title = document.createElement("h3");
    title.textContent = selected.title;
    const resume = document.createElement("button");
    resume.type = "button";
    resume.className = "button button-primary";
    resume.textContent = "Kontynuuj tę rozmowę";
    resume.addEventListener("click", () => resumeArchivedConversation(selected.id));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button button-quiet archive-delete-button";
    remove.textContent = "Usuń rozmowę";
    remove.addEventListener("click", () => deleteArchivedConversation(selected.id));
    const actions = document.createElement("div");
    actions.className = "archive-preview-actions";
    actions.append(resume, remove);
    heading.append(title, actions);
    const transcript = document.createElement("div");
    transcript.className = "archive-transcript";
    selected.messages.forEach((message) => {
      const bubble = document.createElement("article");
      bubble.className = `archive-message ${message.role}`;
      const speaker = document.createElement("strong");
      speaker.textContent = message.role === "assistant" ? "Eduo" : "Ty";
      const text = document.createElement("p");
      text.textContent = message.role === "assistant" ? cleanAssistantFormatting(message.text) : message.text;
      bubble.append(speaker, text);
      transcript.append(bubble);
    });
    preview.append(heading, transcript);
  }

  function pruneExpiredConversations() {
    const retentionMs = ARCHIVE_RETENTION_MS[state.archiveRetention];
    if (!retentionMs) return 0;
    const cutoff = Date.now() - retentionMs;
    const previousLength = state.chatSessions.length;
    state.chatSessions = state.chatSessions.filter((conversation) => {
      const updatedAt = Date.parse(conversation.updatedAt);
      const createdAt = Date.parse(conversation.createdAt);
      const activityTime = Number.isFinite(updatedAt) ? updatedAt : createdAt;
      return !Number.isFinite(activityTime) || activityTime > cutoff;
    });
    const removed = previousLength - state.chatSessions.length;
    if (removed && state.chatSessions.some((conversation) => conversation.id === selectedArchiveId) === false) {
      selectedArchiveId = null;
    }
    return removed;
  }

  function applyArchiveRetention() {
    const removed = pruneExpiredConversations();
    if (removed) {
      saveState();
      renderArchive();
      showToast(`Automatycznie usunięto ${polishCount(removed, ["starą rozmowę", "stare rozmowy", "starych rozmów"])}.`);
    }
  }

  function archiveCurrentConversation() {
    if (!state.currentChat.messages.length) return;
    state.currentChat.updatedAt = new Date().toISOString();
    const existingIndex = state.chatSessions.findIndex((conversation) => conversation.id === state.currentChat.id);
    if (existingIndex >= 0) state.chatSessions[existingIndex] = state.currentChat;
    else state.chatSessions.push(state.currentChat);
  }

  function resetChatIdleTimer() {
    clearTimeout(chatIdleTimer);
    if (!state.currentChat.messages.length) return;
    chatLastActivityAt = Date.now();
    chatIdleTimer = setTimeout(archiveIdleConversation, CHAT_IDLE_TIMEOUT_MS);
  }

  function archiveIdleConversation() {
    const remaining = CHAT_IDLE_TIMEOUT_MS - (Date.now() - chatLastActivityAt);
    if (remaining > 0) {
      chatIdleTimer = setTimeout(archiveIdleConversation, remaining);
      return;
    }
    if (!state.currentChat.messages.length) return;
    clearTimeout(chatIdleTimer);
    const conversationId = state.currentChat.id;
    archiveCurrentConversation();
    selectedArchiveId = conversationId;
    state.currentChat = createConversation();
    saveState();
    renderChat();
    renderArchive();
    showToast("Rozmowę przeniesiono do archiwum po 5 minutach bezczynności.");
  }

  function startNewConversation() {
    if (chatRequestPending) return;
    archiveCurrentConversation();
    state.currentChat = createConversation();
    resetChatIdleTimer();
    selectedArchiveId = null;
    saveState();
    renderChat();
    renderArchive();
    switchView("tutor");
    $("#chatInput").focus();
  }

  function resumeArchivedConversation(id) {
    if (chatRequestPending) {
      showToast("Poczekaj, aż Eduo dokończy odpowiedź.");
      return;
    }
    const index = state.chatSessions.findIndex((conversation) => conversation.id === id);
    if (index < 0) return;
    archiveCurrentConversation();
    state.currentChat = state.chatSessions.splice(index, 1)[0];
    state.currentChat.updatedAt = new Date().toISOString();
    resetChatIdleTimer();
    selectedArchiveId = null;
    saveState();
    renderChat();
    renderArchive();
    switchView("tutor");
  }

  function deleteArchivedConversation(id) {
    const conversation = state.chatSessions.find((item) => item.id === id);
    if (!conversation || !window.confirm(`Usunąć rozmowę „${conversation.title}” z archiwum?`)) return;
    state.chatSessions = state.chatSessions.filter((item) => item.id !== id);
    if (selectedArchiveId === id) selectedArchiveId = null;
    saveState();
    renderArchive();
    showToast("Usunięto rozmowę z archiwum.");
  }

  function switchView(name) {
    const validViews = new Set(["dashboard", "materials", "availability", "tutor", "archive"]);
    const viewName = validViews.has(name) ? name : "dashboard";
    document.querySelectorAll(".app-view").forEach((view) => view.classList.toggle("active-view", view.id === `view-${viewName}`));
    document.querySelectorAll(".main-nav .nav-link").forEach((link) => link.classList.toggle("active", link.dataset.view === viewName));
    const activeLink = document.querySelector(`.main-nav .nav-link[data-view="${viewName}"]`);
    const label = activeLink?.cloneNode(true);
    label?.querySelectorAll(".nav-icon, .nav-count").forEach((element) => element.remove());
    $(".breadcrumb strong").textContent = label?.textContent.trim() || "Mój plan";
    if (window.location.hash !== `#${viewName}`) history.replaceState(null, "", `#${viewName}`);
  }

  function setMascotMood(mood, duration = 0) {
    const mascot = $("#mascotHome");
    clearTimeout(mascotTimer);
    clearTimeout(mascotIdleTimer);
    mascot.className = `tutor-avatar mascot--${mood}`;
    if (duration) mascotTimer = setTimeout(() => setMascotMood("idle"), duration);
    else if (mood === "idle") scheduleMascotGesture();
  }

  function scheduleMascotGesture() {
    clearTimeout(mascotIdleTimer);
    if (document.hidden) return;
    mascotIdleTimer = setTimeout(() => {
      const mascot = $("#mascotHome");
      if (!mascot.classList.contains("mascot--idle")) return;
      mascot.classList.add("mascot--curious");
      setTimeout(() => mascot.classList.remove("mascot--curious"), 1700);
      scheduleMascotGesture();
    }, 4200 + Math.random() * 5200);
  }

  function makeMascot() {
    const mascot = $("#mascotTemplate").content.firstElementChild.cloneNode(true);
    const idMap = new Map();
    const instanceId = ++mascotInstanceCount;

    mascot.querySelectorAll("[id]").forEach((element) => {
      idMap.set(element.id, `${element.id}-${instanceId}`);
      element.id = `${element.id}-${instanceId}`;
    });
    mascot.querySelectorAll("*").forEach((element) => {
      Array.from(element.attributes).forEach((attribute) => {
        const value = attribute.value.replace(/url\(#([^)]+)\)|^#(.+)$/, (reference, urlId, directId) => {
          const uniqueId = idMap.get(urlId || directId);
          if (!uniqueId) return reference;
          return urlId ? `url(#${uniqueId})` : `#${uniqueId}`;
        });
        if (value !== attribute.value) element.setAttribute(attribute.name, value);
      });
    });
    return mascot;
  }

  function setDashboardGreeting() {
    let previousGreeting = "";
    try {
      previousGreeting = localStorage.getItem(LAST_GREETING_KEY) || "";
    } catch (error) {
      console.warn("Nie udało się odczytać poprzedniego powitania.", error);
    }
    const choices = GREETINGS.filter((greeting) => greeting !== previousGreeting);
    const greeting = choices[Math.floor(Math.random() * choices.length)] || GREETINGS[0];
    $("#dashboardGreeting").firstChild.textContent = `${greeting} `;
    try {
      localStorage.setItem(LAST_GREETING_KEY, greeting);
    } catch (error) {
      console.warn("Nie udało się zapisać powitania.", error);
    }
  }

  function openDeviceChoice() {
    $("#appShell").inert = true;
    $("#deviceChoice").inert = false;
    $("#deviceChoice").hidden = false;
    document.body.classList.add("device-choice-open");
    $('.device-choice-option[data-device-mode="mobile"]').focus();
  }

  function applyDeviceMode(mode) {
    document.body.classList.toggle("device-mobile", mode === "mobile");
    document.body.classList.toggle("device-desktop", mode === "desktop");
  }

  function chooseDeviceMode(mode) {
    if (!["mobile", "desktop"].includes(mode)) return;
    closeMobileNav({ restoreFocus: false });
    applyDeviceMode(mode);
    try {
      localStorage.setItem(DEVICE_MODE_KEY, mode);
    } catch (error) {
      console.warn("Nie udało się zapisać wybranego układu urządzenia.", error);
    }
    document.body.classList.remove("device-choice-open");
    $("#deviceChoice").hidden = true;
    if (welcomeStarted) {
      $("#appShell").inert = false;
      document.querySelector('.main-nav .nav-link[data-view="dashboard"]').focus();
      return;
    }
    welcomeStarted = true;
    $("#nexiWelcome").hidden = false;
    startWelcomeIntro();
  }

  function setMobileNavOpen(open, restoreFocus = true) {
    const toggle = $("#mobileNavToggle");
    const backdrop = $("#sidebarBackdrop");
    document.body.classList.toggle("mobile-nav-open", open);
    backdrop.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Zamknij menu nawigacji" : "Otwórz menu nawigacji");
    if (open) {
      document.querySelector('.main-nav .nav-link.active')?.focus();
    } else if (restoreFocus) {
      toggle.focus();
    }
  }

  function closeMobileNav({ restoreFocus = true } = {}) {
    if (document.body.classList.contains("mobile-nav-open")) {
      setMobileNavOpen(false, restoreFocus);
    }
  }

  function startWelcomeIntro() {
    const welcome = $("#nexiWelcome");
    const mascot = $("#nexiIntroMascot");
    const moodLine = $("#nexiMoodLine");
    const moods = [
      { name: "thinking", text: "Hmm… czego dziś razem się nauczymy?" },
      { name: "curious", text: "O, nowy temat! Już nie mogę się doczekać." },
      { name: "explaining", text: "Znam sposób, żeby wyjaśnić to prosto." },
      { name: "celebrating", text: "Każdy mały krok to powód do dumy!" },
      { name: "motivating", text: "Dasz radę — będę Ci kibicować." }
    ];
    let moodIndex = 0;
    let isClosing = false;
    let moodTransitionTimer;
    const showMood = () => {
      const mood = moods[moodIndex];
      mascot.className = `tutor-avatar mascot--${mood.name}`;
      clearTimeout(moodTransitionTimer);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        moodLine.textContent = mood.text;
      } else {
        moodLine.classList.add("nexi-mood-line--changing");
        moodTransitionTimer = setTimeout(() => {
          moodLine.textContent = mood.text;
          moodLine.classList.remove("nexi-mood-line--changing");
        }, 220);
      }
      moodIndex = (moodIndex + 1) % moods.length;
    };
    const moodTimer = setInterval(showMood, 2200);
    const closeIntro = () => {
      if (isClosing) return;
      isClosing = true;
      clearInterval(moodTimer);
      clearTimeout(moodTransitionTimer);
      moodLine.classList.remove("nexi-mood-line--changing");
      document.body.classList.remove("intro-open");
      welcome.classList.add("nexi-welcome--leaving");
      welcome.setAttribute("aria-hidden", "true");
      try {
        localStorage.setItem(ONBOARDING_KEY, "true");
      } catch (error) {
        console.warn("Nie udało się zapisać zakończenia powitania.", error);
      }
      setTimeout(() => {
        welcome.hidden = true;
        $("#appShell").inert = false;
        window.scrollTo(0, 0);
        switchView("dashboard");
        document.querySelector('.main-nav .nav-link[data-view="dashboard"]').focus({ preventScroll: true });
      }, 500);
    };
    $("#enterPlanner").addEventListener("click", closeIntro, { once: true });
    welcome.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeIntro();
    });
    $("#enterPlanner").focus();
  }

  function initializeOnboarding() {
    let completed = false;
    let deviceMode = "";
    let existingUser = false;
    try {
      completed = localStorage.getItem(ONBOARDING_KEY) === "true";
      deviceMode = localStorage.getItem(DEVICE_MODE_KEY) || "";
      existingUser = localStorage.getItem(STORAGE_KEY) !== null;
      if (existingUser && !completed) {
        completed = true;
        localStorage.setItem(ONBOARDING_KEY, "true");
      }
    } catch (error) {
      console.warn("Nie udało się odczytać ustawień powitania.", error);
    }

    if (completed && !["mobile", "desktop"].includes(deviceMode)) {
      deviceMode = window.matchMedia("(max-width: 760px)").matches ? "mobile" : "desktop";
      try {
        localStorage.setItem(DEVICE_MODE_KEY, deviceMode);
      } catch (error) {
        console.warn("Nie udało się zapisać domyślnego układu urządzenia.", error);
      }
    }
    if (["mobile", "desktop"].includes(deviceMode)) applyDeviceMode(deviceMode);

    if (completed || ["mobile", "desktop"].includes(deviceMode)) {
      document.body.classList.remove("intro-open");
      $("#nexiWelcome").hidden = true;
      welcomeStarted = false;
      openDeviceChoice();
    }
  }

  function addChatMessage(role, text, mood) {
    const messages = $("#chatMessages");
    const bubble = document.createElement("div");
    bubble.className = `chat-message ${role}`;
    if (role === "assistant") {
      bubble.classList.add(mood || "idle");
      const icon = document.createElement("span");
      icon.className = "message-mascot";
      icon.setAttribute("aria-hidden", "true");
      icon.append(makeMascot());
      bubble.append(icon);
    }
    const copy = document.createElement("div");
    copy.className = "message-copy";
    const speaker = document.createElement("span");
    speaker.className = "chat-speaker";
    speaker.textContent = role === "assistant" ? "Eduo" : "Ty";
    const content = document.createElement("p");
    content.textContent = role === "assistant" ? cleanAssistantFormatting(text) : text;
    copy.append(speaker, content);
    bubble.append(copy);
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  function renderAll() {
    renderSubjects();
    renderTasks();
    renderAvailability();
    renderWeek();
    renderChat();
    $("#archiveRetention").value = state.archiveRetention;
    renderArchive();
  }

  function createPlan(showFeedback = true, extraBusy = []) {
    setMascotMood("planning", 1600);
    const locked = state.sessions.filter((session) => {
      return taskFor(session.taskId) && session.completed;
    });
    const generalEnd = dateKey(addDays(dateFromKey(today), 6));
    const reservedByDate = new Map();
    [...locked, ...extraBusy].forEach((session) => {
      if (!reservedByDate.has(session.date)) reservedByDate.set(session.date, []);
      reservedByDate.get(session.date).push([session.start, session.end]);
    });
    const remaining = new Map();
    state.tasks.forEach((task) => {
      const minutes = Math.max(0, task.duration - completedMinutes(task.id));
      remaining.set(task.id, taskIsComplete(task) ? 0 : Math.ceil(minutes / 5) * 5);
    });
    const pending = state.tasks.filter((task) => !taskIsComplete(task) && (remaining.get(task.id) || 0) > 0);
    pending.sort((a, b) =>
      priorityRank(b.priority) - priorityRank(a.priority) ||
      (a.topicOrder || 0) - (b.topicOrder || 0) ||
      (a.chapterTitle || "").localeCompare(b.chapterTitle || "", "pl") ||
      a.title.localeCompare(b.title, "pl")
    );
    const generated = [];
    let lastScheduledIndex = -1;
    const startDate = dateFromKey(today);
    const assessmentDeadlines = pending
      .filter((task) => ASSESSMENT_LABELS[task.assessmentType] && /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate || ""))
      .map((task) => dateFromKey(task.dueDate));
    const scheduleEnd = assessmentDeadlines.reduce((end, deadline) => {
      const lastStudyDay = addDays(deadline, -1);
      return lastStudyDay > end ? lastStudyDay : end;
    }, dateFromKey(generalEnd));
    const assessmentDaysByTask = new Map();
    const assessmentDailyTargets = new Map();
    const assessmentMinutesByDay = new Map();
    const hasAvailableSlot = (key, date) => {
      const availability = state.availability[(date.getDay() + 6) % 7];
      if (!availability.enabled || !availability.intervals.length) return false;
      const busy = reservedByDate.get(key) || [];
      const now = new Date();
      const currentMinutes = key === today ? now.getHours() * 60 + now.getMinutes() : 0;
      return availability.intervals.some((interval) => {
        const end = minutesOf(interval.end);
        if (key === today && end <= currentMinutes) return false;
        let slotStart = minutesOf(interval.start);
        if (key === today) {
          slotStart = Math.max(slotStart, Math.ceil(currentMinutes / 60) * 60);
        }
        slotStart = roundUpToFive(slotStart);
        while (slotStart < end) {
          const slotEnd = Math.min(slotStart + 50, end);
          if (slotEnd - slotStart >= 5 && !busy.some(([busyStart, busyEnd]) => slotStart < busyEnd + 10 && slotEnd + 10 > busyStart)) return true;
          slotStart += 60;
        }
        return false;
      });
    };
    pending.filter((task) => ASSESSMENT_LABELS[task.assessmentType] && /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate || "")).forEach((task) => {
      const availableDays = [];
      for (let date = startDate; date < dateFromKey(task.dueDate); date = addDays(date, 1)) {
        const key = dateKey(date);
        if (hasAvailableSlot(key, date)) availableDays.push(key);
      }
      assessmentDaysByTask.set(task.id, availableDays);
    });
    const remainingAssessmentMinutesToday = (task, key) => {
      const taskDay = `${task.id}:${key}`;
      if (!assessmentDailyTargets.has(taskDay)) {
        const remainingDays = assessmentDaysByTask.get(task.id)
          .filter((studyDay) => studyDay >= key && hasAvailableSlot(studyDay, dateFromKey(studyDay))).length;
        const dailyMinutes = Math.ceil(remaining.get(task.id) / Math.max(remainingDays, 1));
        assessmentDailyTargets.set(taskDay, Math.ceil(dailyMinutes / 5) * 5);
      }
      return assessmentDailyTargets.get(taskDay) - (assessmentMinutesByDay.get(taskDay) || 0);
    };
    for (let date = startDate; date <= scheduleEnd; date = addDays(date, 1)) {
      const key = dateKey(date);
      const dayIndex = (date.getDay() + 6) % 7;
      const availability = state.availability[dayIndex];
      if (!availability.enabled || !availability.intervals.length) continue;
      const busy = reservedByDate.get(key) || [];
      const dayTasks = new Set();
      const now = new Date();
      const currentMinutes = key === today ? now.getHours() * 60 + now.getMinutes() : 0;
      for (const interval of availability.intervals) {
        const end = minutesOf(interval.end);
        if (key === today && end <= currentMinutes) continue;
        let slotStart = minutesOf(interval.start);
        if (key === today) {
          slotStart = Math.max(slotStart, Math.ceil(currentMinutes / 60) * 60);
        }
        slotStart = roundUpToFive(slotStart);
        while (slotStart < end) {
          const slotEnd = Math.min(slotStart + 50, end);
          const conflict = busy.some(([busyStart, busyEnd]) => slotStart < busyEnd + 10 && slotEnd + 10 > busyStart);
          if (slotEnd - slotStart >= 5 && !conflict) {
            const eligible = pending.filter((task) => {
              if ((remaining.get(task.id) || 0) <= 0) return false;
              if (ASSESSMENT_LABELS[task.assessmentType] && /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate || "")) {
                return assessmentDaysByTask.get(task.id)?.includes(key) && remainingAssessmentMinutesToday(task, key) > 0;
              }
              return key <= generalEnd;
            });
            if (!eligible.length) break;
            const tasksForToday = eligible.filter((candidate) => !dayTasks.has(candidate.id));
            const rotationPool = tasksForToday.length ? tasksForToday : eligible;
            const task = rotationPool.find((candidate) => pending.indexOf(candidate) > lastScheduledIndex) || rotationPool[0];
            lastScheduledIndex = pending.indexOf(task);
            const isAssessment = assessmentDaysByTask.has(task.id);
            const dailyTarget = isAssessment ? remainingAssessmentMinutesToday(task, key) : remaining.get(task.id);
            const duration = Math.floor(Math.min(slotEnd - slotStart, remaining.get(task.id), dailyTarget) / 5) * 5;
            if (duration < 5) {
              slotStart += 60;
              continue;
            }
            generated.push({ id: makeId(), taskId: task.id, date: key, start: slotStart, end: slotStart + duration, minutes: duration, completed: false });
            remaining.set(task.id, remaining.get(task.id) - duration);
            if (isAssessment) {
              const taskDay = `${task.id}:${key}`;
              assessmentMinutesByDay.set(taskDay, (assessmentMinutesByDay.get(taskDay) || 0) + duration);
            }
            dayTasks.add(task.id);
            busy.push([slotStart, slotStart + duration]);
          }
          slotStart += 60;
        }
      }
    }
    state.sessions = [...locked, ...generated];
    state.generated = true;
    saveState();
    renderAll();
    const unscheduled = pending.filter((task) => (remaining.get(task.id) || 0) > 0);
    if (showFeedback) {
      if (unscheduled.length) {
        $("#planMessage").className = "plan-message warning";
        $("#planMessage").textContent = `Brakuje czasu, aby zaplanować ${unscheduled.length} ${polishCount(unscheduled.length, ["temat", "tematy", "tematów"])} przed terminem. Dodaj więcej godzin dostępności lub skróć czas nauki.`;
        showToast("Plan został zaktualizowany, ale nie udało się rozłożyć nauki ze wszystkich tematów do terminu.");
      } else if (generated.length || locked.length) {
        $("#planMessage").className = "plan-message";
        const sessionCount = generated.length + locked.length;
        $("#planMessage").textContent = `Gotowe! Zaplanowano ${sessionCount} ${polishCount(sessionCount, ["sesję", "sesje", "sesji"])} nauki w dostępnych terminach.`;
        showToast("Twój plan nauki jest gotowy ✦");
      } else {
        $("#planMessage").className = "plan-message";
        $("#planMessage").textContent = pending.length ? "Nie ma już wolnych przedziałów na naukę. Zaktualizuj swoją dostępność." : "Dodaj tematy i datę sprawdzianu lub pracy, a ułożymy plan nauki.";
        showToast(pending.length ? "Brak wolnych przedziałów — zaktualizuj swoją dostępność." : "Dodaj tematy, aby przygotować plan.");
      }
    } else {
      $("#planMessage").className = "plan-message";
      $("#planMessage").textContent = "";
    }
    return unscheduled.length;
  }

  function replanAllTasks() {
    createPlan(false);
  }

  function priorityRank(priority) { return priority === "high" ? 2 : priority === "medium" ? 1 : 0; }

  function polishCount(number, forms) {
    const lastTwo = number % 100;
    const last = number % 10;
    if (number === 1) return forms[0];
    return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? forms[1] : forms[2];
  }

  function openSubjectDialog() {
    const dialog = $("#subjectDialog");
    $("#subjectName").value = "";
    if (typeof dialog.showModal === "function") dialog.showModal();
    else {
      const name = window.prompt("Podaj nazwę przedmiotu:");
      if (name) addSubject(name);
    }
    if (dialog.open) $("#subjectName").focus();
  }

  function addSubject(name) {
    const cleanName = name.trim().replace(/\s+/g, " ");
    if (!cleanName) return;
    if (state.subjects.some((subject) => subject.name.toLocaleLowerCase("pl-PL") === cleanName.toLocaleLowerCase("pl-PL"))) {
      showToast("Ten przedmiot jest już na Twojej liście.");
      return;
    }
    state.subjects.push({ id: makeId(), name: cleanName, color: COLORS[state.subjects.length % COLORS.length] });
    saveState();
    renderAll();
    showToast(`Dodano przedmiot: ${cleanName}`);
  }

  async function removeSubject(id) {
    const subject = subjectFor(id);
    if (!subject) return;
    const linked = state.tasks.filter((task) => task.subjectId === id);
    if (!window.confirm(linked.length ? `Usunąć przedmiot „${subject.name}” wraz z przypisanymi tematami?` : `Usunąć przedmiot „${subject.name}”?`)) return;
    const taskIds = new Set(linked.map((task) => task.id));
    const photoIds = new Set(linked.flatMap((task) => [
      ...(Array.isArray(task.photoIds) ? task.photoIds : []),
      ...(Array.isArray(task.chapterPhotoIds) ? task.chapterPhotoIds : [])
    ]));
    const previousSubjects = state.subjects;
    const previousTasks = state.tasks;
    const previousSessions = state.sessions;
    state.subjects = state.subjects.filter((item) => item.id !== id);
    state.tasks = state.tasks.filter((task) => task.subjectId !== id);
    state.sessions = state.sessions.filter((session) => !taskIds.has(session.taskId));
    if (!saveState()) {
      state.subjects = previousSubjects;
      state.tasks = previousTasks;
      state.sessions = previousSessions;
      return;
    }
    const referencedPhotoIds = new Set(state.tasks.flatMap((task) => [
      ...(Array.isArray(task.photoIds) ? task.photoIds : []),
      ...(Array.isArray(task.chapterPhotoIds) ? task.chapterPhotoIds : [])
    ]));
    for (const photoId of photoIds) {
      if (referencedPhotoIds.has(photoId)) continue;
      try {
        await deletePhoto(photoId);
      } catch (error) {
        console.error("Nie udało się usunąć zdjęcia powiązanego z przedmiotem.", error);
        showToast("Przedmiot usunięto, ale nie udało się usunąć jednego ze zdjęć.");
      }
    }
    renderAll();
  }

  async function storePhotos(files) {
    const storedIds = [];
    try {
      for (const file of files) {
        const blob = await compressPhoto(file);
        const id = makeId();
        await writePhoto(id, blob);
        storedIds.push(id);
      }
      return storedIds;
    } catch (error) {
      for (const id of storedIds) {
        try {
          await deletePhoto(id);
        } catch (cleanupError) {
          console.error("Nie udało się wyczyścić nieużywanego zdjęcia.", cleanupError);
        }
      }
      throw error;
    }
  }

  async function addTaskPhotos(id, files) {
    if (!files.length) return;
    const task = taskFor(id);
    if (!task) return;
    let photoIds = [];
    try {
      photoIds = await storePhotos(files);
      const previousIds = Array.isArray(task.photoIds) ? task.photoIds : [];
      task.photoIds = [...previousIds, ...photoIds];
      if (!saveState()) {
        task.photoIds = previousIds;
        await Promise.all(photoIds.map(deletePhoto));
        return;
      }
      renderTasks();
      showToast(`Dodano ${polishCount(photoIds.length, ["zdjęcie", "zdjęcia", "zdjęć"])} do materiału.`);
    } catch (error) {
      console.error("Nie udało się dodać zdjęcia do materiału.", error);
      showToast(error.message || "Nie udało się dodać zdjęcia do materiału.");
    }
  }

  async function removeTaskPhoto(taskId, photoId) {
    const task = taskFor(taskId);
    if (!task) return;
    const sharedPhoto = Array.isArray(task.chapterPhotoIds) && task.chapterPhotoIds.includes(photoId);
    const taskPhoto = Array.isArray(task.photoIds) && task.photoIds.includes(photoId);
    if (!sharedPhoto && !taskPhoto) return;
    const targets = sharedPhoto && task.chapterId
      ? state.tasks.filter((item) => item.chapterId === task.chapterId)
      : [task];
    const previous = targets.map((item) => ({ item, photoIds: item.photoIds, chapterPhotoIds: item.chapterPhotoIds }));
    targets.forEach((item) => {
      item.photoIds = (Array.isArray(item.photoIds) ? item.photoIds : []).filter((id) => id !== photoId);
      if (sharedPhoto) item.chapterPhotoIds = (Array.isArray(item.chapterPhotoIds) ? item.chapterPhotoIds : []).filter((id) => id !== photoId);
    });
    if (!saveState()) {
      previous.forEach(({ item, photoIds, chapterPhotoIds }) => {
        if (photoIds === undefined) delete item.photoIds;
        else item.photoIds = photoIds;
        if (chapterPhotoIds === undefined) delete item.chapterPhotoIds;
        else item.chapterPhotoIds = chapterPhotoIds;
      });
      return;
    }
    try {
      await deletePhoto(photoId);
      renderTasks();
      showToast(sharedPhoto ? "Usunięto zdjęcie z działu." : "Usunięto zdjęcie materiału.");
    } catch (error) {
      console.error("Nie udało się usunąć zdjęcia materiału.", error);
      showToast("Nie udało się usunąć zdjęcia. Spróbuj ponownie.");
    }
  }

  async function addTask(event) {
    event.preventDefault();
    const chapterTitle = $("#taskTitle").value.trim();
    const topics = $("#taskTopics").value.split(/\r?\n/).map((topic) => topic.trim()).filter(Boolean);
    const subjectId = $("#taskSubject").value;
    const assessmentType = $("#taskAssessmentType").value;
    const dueDate = $("#taskDueDate").value;
    const difficulty = $("#taskDifficulty").value;
    if (!chapterTitle || !subjectFor(subjectId)) {
      showToast("Wpisz nazwę działu i wybierz przedmiot.");
      return;
    }
    if (!topics.length) {
      showToast("Wypisz wszystkie tematy z działu, po jednym w każdym wierszu.");
      $("#taskTopics").focus();
      return;
    }
    if (!DIFFICULTY_DURATIONS[difficulty]) {
      showToast("Wybierz poziom trudności działu.");
      return;
    }
    if (!ASSESSMENT_LABELS[assessmentType] || !dueDate) {
      showToast("Wybierz rodzaj i datę sprawdzianu lub pracy.");
      return;
    }
    if (dueDate < today) {
      showToast("Data sprawdzianu lub pracy nie może być w przeszłości.");
      $("#taskDueDate").focus();
      return;
    }
    const duration = DIFFICULTY_DURATIONS[difficulty];
    if (topics.length > duration / 5) {
      showToast(`Na każdy temat przeznaczamy co najmniej 5 min. Przy tym poziomie trudności możesz dodać najwyżej ${duration / 5} tematów.`);
      $("#taskTopics").focus();
      return;
    }
    const files = Array.from($("#taskPhotos").files || []);
    try {
      const chapterId = makeId();
      const chapterPhotoIds = await storePhotos(files);
      const topicDuration = Math.floor(duration / topics.length / 5) * 5;
      const extraTopicCount = (duration - topicDuration * topics.length) / 5;
      const newTasks = topics.map((topic, topicOrder) => ({
        id: makeId(),
        title: topic,
        chapterId,
        chapterTitle,
        topicOrder,
        subjectId,
        difficulty,
        duration: topicDuration + (topicOrder < extraTopicCount ? 5 : 0),
        priority: $("#taskPriority").value,
        assessmentType,
        dueDate,
        completed: false,
        chapterPhotoIds,
        photoIds: []
      }));
      state.tasks.push(...newTasks);
      $("#taskTitle").value = "";
      $("#taskTopics").value = "";
      $("#taskPhotos").value = "";
      $("#taskPhotoSelection").textContent = "Nie wybrano plików";
      $("#taskAssessmentType").value = "";
      $("#taskDifficulty").value = "";
      $("#taskDueDate").value = "";
      $("#taskDueDate").disabled = true;
      $("#taskDueDate").required = false;
      createPlan(true);
    } catch (error) {
      console.error("Nie udało się dodać tematów ani zapisać zdjęć.", error);
      showToast(error.message || "Nie udało się dodać tematów ani zapisać zdjęć.");
    }
  }

  function editTask(id) {
    const task = taskFor(id);
    if (!task) return;
    const title = window.prompt("Zmień nazwę tematu:", task.title);
    if (title === null) return;
    const cleanTitle = title.trim();
    if (!cleanTitle) return showToast("Nazwa tematu nie może być pusta.");
    task.title = cleanTitle;
    saveState();
    renderAll();
    showToast("Zaktualizowano nazwę tematu.");
  }

  async function removeTask(id) {
    const task = taskFor(id);
    if (!task || !window.confirm(`Usunąć temat „${task.title}” i powiązane z nim sesje z planu?`)) return;
    const photoIds = new Set([
      ...(Array.isArray(task.photoIds) ? task.photoIds : []),
      ...(Array.isArray(task.chapterPhotoIds) ? task.chapterPhotoIds : [])
    ]);
    const previousTasks = state.tasks;
    const previousSessions = state.sessions;
    state.tasks = state.tasks.filter((item) => item.id !== id);
    state.sessions = state.sessions.filter((session) => session.taskId !== id);
    if (!saveState()) {
      state.tasks = previousTasks;
      state.sessions = previousSessions;
      return;
    }
    const referencedPhotoIds = new Set(state.tasks.flatMap((item) => [
      ...(Array.isArray(item.photoIds) ? item.photoIds : []),
      ...(Array.isArray(item.chapterPhotoIds) ? item.chapterPhotoIds : [])
    ]));
    for (const photoId of photoIds) {
      if (referencedPhotoIds.has(photoId)) continue;
      try {
        await deletePhoto(photoId);
      } catch (error) {
        console.error("Nie udało się usunąć zdjęcia powiązanego z tematem.", error);
        showToast("Temat usunięto, ale nie udało się usunąć jednego ze zdjęć.");
      }
    }
    renderAll();
  }

  function toggleSession(id) {
    const session = state.sessions.find((item) => item.id === id);
    if (!session) return;
    session.completed = !session.completed;
    const task = taskFor(session.taskId);
    if (!session.completed) {
      if (task) task.completed = false;
    }
    createPlan(false);
    if (session.completed) {
      setMascotMood("celebrating", 1800);
      showToast("Eduo świętuje razem z Tobą — świetna robota! 🎉");
    } else showToast("Sesja wróciła do planu.");
  }

  function markSessionMissed(id) {
    const session = state.sessions.find((item) => item.id === id);
    if (!session) return;
    const task = taskFor(session.taskId);
    if (!task) return;
    const blockedTime = { date: session.date, start: session.start, end: session.end };
    state.sessions = state.sessions.filter((item) => item.id !== id);
    const overflow = createPlan(false, [blockedTime]);
    showToast(overflow ? "Sesję przeniesiono, ale przed terminem brakuje czasu na cały temat." : "Nic nie szkodzi — sesja ma nowy termin w planie.");
  }

  function updateAvailability(event) {
    const target = event.target;
    const index = Number(target.dataset.day);
    if (!Number.isInteger(index) || !state.availability[index]) return;
    const entry = state.availability[index];
    if (target.type === "checkbox") entry.enabled = target.checked;
    else if (target.dataset.field === "start" || target.dataset.field === "end") {
      const intervalIndex = Number(target.dataset.interval);
      const interval = entry.intervals[intervalIndex];
      if (!Number.isInteger(intervalIndex) || !interval) return;
      const field = target.dataset.field;
      const updatedInterval = { ...interval, [field]: target.value };
      const overlaps = entry.intervals.some((other, otherIndex) =>
        otherIndex !== intervalIndex && updatedInterval.start < other.end && updatedInterval.end > other.start
      );
      if (!isTime(updatedInterval.start) || !isTime(updatedInterval.end) || updatedInterval.start >= updatedInterval.end || overlaps) {
        showToast(overlaps ? "Przedziały w jednym dniu nie mogą na siebie nachodzić." : "Godzina końca musi być późniejsza niż godzina początku.");
        renderAvailability();
        return;
      }
      entry.intervals[intervalIndex] = updatedInterval;
    } else return;
    saveAvailabilityChange();
  }

  function addAvailabilityInterval(dayIndex) {
    const day = state.availability[dayIndex];
    if (!day) return;
    const sorted = [...day.intervals].sort((a, b) => a.start.localeCompare(b.start));
    const candidates = [];
    if (sorted.length) {
      const latestEnd = minutesOf(sorted.at(-1).end);
      if (latestEnd < 22 * 60) candidates.push(latestEnd);
    }
    candidates.push(19 * 60, 10 * 60, 13 * 60);
    for (let start = 7 * 60; start <= 22 * 60; start += 30) candidates.push(start);
    const start = candidates.find((candidate) => {
      const end = candidate + 60;
      return end <= 23 * 60 && sorted.every((interval) => end <= minutesOf(interval.start) || candidate >= minutesOf(interval.end));
    });
    if (start === undefined) {
      showToast("Nie ma już miejsca na kolejny przedział godzin w tym dniu.");
      return;
    }
    day.intervals.push({ start: timeLabel(start), end: timeLabel(start + 60) });
    day.intervals.sort((a, b) => a.start.localeCompare(b.start));
    day.enabled = true;
    saveAvailabilityChange();
  }

  function removeAvailabilityInterval(dayIndex, intervalIndex) {
    const day = state.availability[dayIndex];
    if (!day || !day.intervals[intervalIndex]) return;
    day.intervals.splice(intervalIndex, 1);
    saveAvailabilityChange();
  }

  function saveAvailabilityChange() {
    saveState();
    if (state.generated) replanAllTasks();
    else renderAll();
    showToast("Zapisano Twoją dostępność i zaktualizowano plan.");
  }

  async function sendChat(event, suggestedText) {
    event?.preventDefault();
    const input = $("#chatInput");
    const question = (suggestedText || input.value).trim();
    if (!question || chatRequestPending) return;
    const normalized = question.toLocaleLowerCase("pl-PL");
    const isMotivation = /motyw|zachęć|zachec|dasz radę|dam radę|dopinguj/.test(normalized);
    state.currentChat.messages.push({ role: "user", text: question, mood: "idle" });
    if (state.currentChat.title === "Nowa rozmowa") state.currentChat.title = question.slice(0, 48);
    state.currentChat.updatedAt = new Date().toISOString();
    resetChatIdleTimer();
    input.value = "";
    chatRequestPending = true;
    $("#sendChatBtn").disabled = true;
    $("#newChatBtn").disabled = true;
    saveState();
    renderChat();
    setMascotMood("thinking");
    addChatMessage("assistant", "Już nad tym myślę…", "thinking");
    try {
      const response = await fetch(apiUrl("/api/chat"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: state.currentChat.messages.slice(-20).map(({ role, text }) => ({ role, content: text })) })
      });
      const result = await response.json().catch(() => null);
      if (!result || typeof result !== "object") throw new Error("Serwer Eduo nie zwrócił odpowiedzi w oczekiwanym formacie.");
      if (!response.ok) throw new Error(result.error || "Nie udało się uzyskać odpowiedzi.");
      if (typeof result.reply !== "string" || !result.reply.trim()) throw new Error("Nie otrzymano odpowiedzi. Spróbuj ponownie.");
      const mood = isMotivation ? "motivating" : "explaining";
      state.currentChat.messages.push({ role: "assistant", text: result.reply.trim(), mood });
      state.currentChat.updatedAt = new Date().toISOString();
      resetChatIdleTimer();
      saveState();
      renderChat();
      renderArchive();
      setMascotMood(mood, 1800);
    } catch (error) {
      console.error("Nie udało się uzyskać odpowiedzi Eduo.", error);
      renderChat();
      const errorMessage = error instanceof TypeError
        ? "Nie udało się połączyć z serwerem Eduo. Sprawdź połączenie internetowe i spróbuj ponownie."
        : error instanceof Error
          ? error.message
          : "Nie udało się uzyskać odpowiedzi. Spróbuj ponownie.";
      addChatMessage("assistant", errorMessage, "thinking");
      setMascotMood("thinking", 1800);
    } finally {
      chatRequestPending = false;
      $("#sendChatBtn").disabled = false;
      $("#newChatBtn").disabled = false;
      input.focus();
    }
  }

  $("#subjectForm").addEventListener("submit", (event) => {
    event.preventDefault();
    addSubject($("#subjectName").value);
    $("#subjectDialog").close();
  });
  $("#cancelSubject").addEventListener("click", () => $("#subjectDialog").close());
  $("#deviceModeBtn").addEventListener("click", openDeviceChoice);
  $("#taskAssessmentType").addEventListener("change", (event) => {
    const dateInput = $("#taskDueDate");
    const hasAssessment = Boolean(event.target.value);
    dateInput.disabled = !hasAssessment;
    dateInput.required = hasAssessment;
    dateInput.min = dateKey(new Date());
    if (!hasAssessment) dateInput.value = "";
  });
  $("#taskPhotos").addEventListener("change", (event) => {
    const files = Array.from(event.target.files || []);
    $("#taskPhotoSelection").textContent = files.length
      ? `${files.length} ${polishCount(files.length, ["plik", "pliki", "plików"])}`
      : "Nie wybrano plików";
  });
  $("#closeTaskPhoto").addEventListener("click", () => $("#taskPhotoDialog").close());
  $("#taskPhotoDialog").addEventListener("click", (event) => {
    if (event.target === $("#taskPhotoDialog")) $("#taskPhotoDialog").close();
  });
  $("#closeSessionDetails").addEventListener("click", () => $("#sessionDetailsDialog").close());
  $("#sessionDetailsDialog").addEventListener("click", (event) => {
    if (event.target === $("#sessionDetailsDialog")) $("#sessionDetailsDialog").close();
  });
  $("#mobileNavToggle").addEventListener("click", () => {
    setMobileNavOpen(!document.body.classList.contains("mobile-nav-open"));
  });
  $("#sidebarBackdrop").addEventListener("click", () => closeMobileNav());
  document.addEventListener("keydown", (event) => {
    if (!document.body.classList.contains("mobile-nav-open")) return;
    if (event.key === "Escape") {
      closeMobileNav();
      return;
    }
    if (event.key !== "Tab") return;
    const sidebar = $("#appSidebar");
    const focusable = sidebar.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !sidebar.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });
  document.querySelectorAll(".device-choice-option").forEach((button) => {
    button.addEventListener("click", () => chooseDeviceMode(button.dataset.deviceMode));
  });
  $("#addSubjectShortcut").addEventListener("click", openSubjectDialog);
  $("#addSubjectInline").addEventListener("click", openSubjectDialog);
  $("#taskForm").addEventListener("submit", addTask);
  $("#generatePlan").addEventListener("click", () => createPlan(true));
  document.querySelectorAll(".plan-view-button").forEach((button) => {
    button.addEventListener("click", () => {
      planView = button.dataset.planView;
      renderWeek();
    });
  });
  $("#previousWeek").addEventListener("click", () => {
    if (planView === "day") selectedDate = addDays(selectedDate, -1);
    else if (planView === "month") selectedDate = addMonths(selectedDate, -1);
    else selectedDate = addDays(selectedDate, -7);
    weekStart = mondayOf(selectedDate);
    renderTasks();
    renderWeek();
  });
  $("#nextWeek").addEventListener("click", () => {
    if (planView === "day") selectedDate = addDays(selectedDate, 1);
    else if (planView === "month") selectedDate = addMonths(selectedDate, 1);
    else selectedDate = addDays(selectedDate, 7);
    weekStart = mondayOf(selectedDate);
    renderTasks();
    renderWeek();
  });
  $("#availabilityList").addEventListener("change", updateAvailability);
  $("#availabilityList").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const dayIndex = Number(button.dataset.day);
    if (button.dataset.action === "add") addAvailabilityInterval(dayIndex);
    else if (button.dataset.action === "remove") removeAvailabilityInterval(dayIndex, Number(button.dataset.interval));
  });
  $("#chatForm").addEventListener("submit", (event) => sendChat(event));
  $("#chatInput").addEventListener("input", resetChatIdleTimer);
  $("#chatInput").addEventListener("focus", resetChatIdleTimer);
  $("#newChatBtn").addEventListener("click", startNewConversation);
  $("#archiveRetention").addEventListener("change", (event) => {
    const selected = event.target.value;
    state.archiveRetention = ["off", ...Object.keys(ARCHIVE_RETENTION_MS)].includes(selected) ? selected : "off";
    applyArchiveRetention();
    saveState();
    renderArchive();
    const labels = { off: "wyłączone", "90d": "90 dni", "30d": "30 dni", "7d": "7 dni", "5h": "5 godzin" };
    showToast(`Automatyczne usuwanie: ${labels[state.archiveRetention]}.`);
  });
  document.querySelectorAll(".chat-suggestions button").forEach((button) => {
    button.addEventListener("click", () => sendChat(null, button.dataset.prompt));
  });
  document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      switchView(link.dataset.view);
      closeMobileNav();
    });
  });
  window.addEventListener("hashchange", () => switchView(window.location.hash.slice(1)));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTimeout(mascotIdleTimer);
    else {
      if ($("#mascotHome").classList.contains("mascot--idle")) scheduleMascotGesture();
      if (state.currentChat.messages.length && Date.now() - chatLastActivityAt >= CHAT_IDLE_TIMEOUT_MS) archiveIdleConversation();
    }
  });

  $("#deviceChoice").inert = true;
  loadState();
  state = createEmptyState();
  try {
    await clearStoredPhotos();
  } catch (error) {
    console.error("Nie udało się wyczyścić zapisanych zdjęć materiałów.", error);
    showToast("Nie udało się wyczyścić zdjęć materiałów. Zamknij inne karty aplikacji i odśwież stronę.");
  }
  saveState();
  setDashboardGreeting();
  $("#nexiIntroMascot").append(makeMascot());
  $("#mascotHome").append(makeMascot());
  $("#nexiWelcome").hidden = true;
  applyArchiveRetention();
  scheduleMascotGesture();
  renderAll();
  setInterval(applyArchiveRetention, 60 * 1000);
  switchView("dashboard");
  initializeOnboarding();
  if (state.sessions.some((session) => !session.completed && [session.start, session.end, session.minutes].some((value) => !Number.isFinite(value) || value % 5 !== 0))) {
    createPlan(true);
  }
  if (state.generated && !state.sessions.some((session) => taskFor(session.taskId) && !session.completed) && state.tasks.some((task) => !taskIsComplete(task))) {
    $("#planMessage").textContent = "Nie ma już zaplanowanych sesji. Kliknij „Odśwież plan”, aby ponownie rozłożyć naukę przed wybranymi terminami.";
  }
})();
