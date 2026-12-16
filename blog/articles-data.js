/* Krepko Blog — centralized articles registry
   Порядок задаёт витрину /blog/. «Читайте также» с 04.12.2026 от порядка
   почти не зависит: соседей подбирают общие части tag и тема, Украина и
   Россия не смешиваются (scripts/generator/blog_related.py, more() в
   assets/blog-article.js). Пометки «первыми, чтобы „Читайте также“ брал
   их» ниже — история прежнего отбора. */
var ARTICLES = [
  // 17.12.2026 — выпуск 3 потока 16.12: +1 статья (брак из Украины в испанском Registro Civil); первой, стоит на витрине выше всех
  { slug: 'vpisat-brak-iz-ukrainy-v-registro-civil', title: 'Брак из Украины в испанском Registro Civil: как его внести, живя в Испании', tag: 'Документы · Украина', cat: 'docs', time: 8 },
  // 16.12.2026 — выпуск 2 потока 16.12: +2 статьи (справка для работы с детьми иностранцу; электронный апостиль Украины); первыми, первая стоит на витрине выше всех
  { slug: 'spravka-dlya-raboty-s-detmi-inostrancu', title: 'Справка для работы с детьми в Испании: что нужно иностранцу', tag: 'Документы · Дети', cat: 'docs', time: 7 },
  { slug: 'elektronnyy-apostil-ukrainy', title: 'Электронный апостиль Украины и выписка из «Дії»: что известно для Испании', tag: 'Документы · Украина', cat: 'docs', time: 7 },
  // 16.12.2026 — вторая волна украинского блога: +2 статьи (ФОП в Украине при жизни в Испании, S.L. для украинского учредителя); написаны по-украински, русская версия — перевод; первыми, первая стоит на витрине выше всех
  { slug: 'fop-v-ukraine-zhivya-v-ispanii', title: 'ФОП в Украине, а живёте в Испании: налоги, autónomo и что делать с ФОП', tag: 'Налоги · Украина', cat: 'work', time: 7 },
  { slug: 'sl-v-ispanii-dlya-ukraintsev', title: 'Как украинцу открыть компанию S.L. в Испании: NIE, документы, доверенность', tag: 'Бизнес · Украина', cat: 'work', time: 8 },
  // 15.12.2026 — пачка «Справки и переводы» 2026-12-15: +2 статьи (документы из Украины и документы из России для гражданства Испании) — первыми, первая стоит на витрине выше всех
  { slug: 'dokumenty-iz-ukrainy-dlya-grazhdanstva-ispanii', title: 'Документы из Украины для гражданства Испании: что и когда заказывать', tag: 'Гражданство · Украина', cat: 'docs', time: 8 },
  { slug: 'dokumenty-iz-rossii-dlya-grazhdanstva-ispanii', title: 'Документы из России для гражданства Испании: что заказать и когда', tag: 'Документы · Россия', cat: 'docs', time: 7 },
  // 14.12.2026 — пачка «Справки и переводы» 2026-12-14: +2 статьи (перевод свидетельства о рождении на испанский, справка о несудимости: из каких стран требует Испания) — первыми, первая стоит на витрине выше всех
  { slug: 'perevod-svidetelstva-o-rozhdenii-na-ispanskiy', title: 'Перевод свидетельства о рождении на испанский: какой примут в Испании', tag: 'Документы', cat: 'docs', time: 7 },
  { slug: 'spravka-o-nesudimosti-iz-kakih-stran-trebuet-ispaniya', title: 'Справка о несудимости для Испании: из каких стран её требуют', tag: 'Документы · ВНЖ', cat: 'docs', time: 8 },
  // 10.12.2026 — пачка 2026-12-10: +2 статьи (магистратура в Испании с украинским дипломом, снятие выплаченной ипотеки в реестре) — первыми, первая стоит на витрине выше всех
  { slug: 'magistratura-v-ispanii-s-ukrainskim-diplomom', title: 'Магистратура в Испании с украинским дипломом: без омологации, с апостилем', tag: 'Документы · Украина · Образование', cat: 'docs', time: 7 },
  { slug: 'ipoteka-vyplachena-snyat-v-reestre', title: 'Кредит выплачен, а ипотека в nota simple: как снять её в реестре Испании', tag: 'Нотариус · Недвижимость', cat: 'finance', time: 7 },
  // 09.12.2026 — пачка 2026-12-09: +2 статьи (Modelo 210 за аренду квартиры для нерезидента, доверенность из Украины для Испании) — первыми, первая стоит на витрине выше всех
  { slug: 'modelo-210-arenda-nerezident', title: 'Modelo 210 за аренду квартиры: новые сроки с 2027 года для нерезидента', tag: 'Налоги · Недвижимость', cat: 'finance', time: 7 },
  { slug: 'doverennost-iz-ukrainy-dlya-ispanii', title: 'Доверенность из Украины для Испании: апостиль, перевод и полномочия', tag: 'Документы · Украина', cat: 'docs', time: 7 },
  // 08.12.2026 — пачка 2026-12-08: +2 статьи (запрос Extranjería о справке о несудимости из Украины, машина на польских или немецких номерах) — первыми, первая стоит на витрине выше всех
  { slug: 'zapros-spravki-o-nesudimosti-iz-ukrainy', title: 'Extranjería запросила справку о несудимости из Украины: что исправить', tag: 'Документы · Украина', cat: 'docs', time: 7 },
  { slug: 'mashina-iz-polshi-ili-germanii-v-ispanii', title: 'Машина на польских или немецких номерах: как поставить на учёт в Испании', tag: 'Транспорт · Налоги', cat: 'life', time: 7 },
  // 04.12.2026 — +22 статьи (волна 04.12: документы из России, доверенности, наследство, брак и pareja de hecho, ипотека и заём) — первыми, в порядке ведущего: темы чередуются, первая стоит на витрине выше всех
  { slug: 'prodat-kvartiru-v-ukraine-iz-ispanii', title: 'Продать квартиру в Украине, живя в Испании: какая нужна доверенность', tag: 'Документы · Украина', cat: 'docs', time: 7 },
  { slug: 'spravka-o-nesudimosti-iz-rossii-dlya-ispanii', title: 'Справка о несудимости из России для arraigo и гражданства Испании', tag: 'Документы · Россия', cat: 'docs', time: 7 },
  { slug: 'doverennost-na-bank-v-ukraine-iz-ispanii', title: 'Счёт или депозит в банке Украины, а вы в Испании: что решит доверенность', tag: 'Документы · Украина', cat: 'finance', time: 7 },
  { slug: 'kak-dokazat-rodstvo-v-ispanii', title: 'Как доказать родство в Испании, если фамилии в документах разные', tag: 'Документы · Нотариус', cat: 'docs', time: 7 },
  { slug: 'svidetelstvo-o-rozhdenii-iz-rossii-dlya-ispanii', title: 'Свидетельство о рождении из России для Испании: старое или повторное', tag: 'Документы · Россия', cat: 'docs', time: 7 },
  { slug: 'doverennost-na-pokupku-kvartiry-v-ispanii', title: 'Доверенность на покупку квартиры в Испании, если не можете приехать', tag: 'Документы · Нотариус · Недвижимость', cat: 'docs', time: 7 },
  { slug: 'soglasie-supruga-na-prodazhu-v-ispanii', title: 'Согласие супруга на продажу квартиры в Испании, если супруг за границей', tag: 'Документы · Нотариус · Недвижимость', cat: 'docs', time: 7 },
  { slug: 'svidetelstvo-o-brake-iz-rossii-dlya-vnzh', title: 'Свидетельство о браке из России для ВНЖ и гражданства: апостиль и перевод', tag: 'Документы · Россия', cat: 'docs', time: 7 },
  { slug: 'zaverenie-podpisi-dlya-drugoy-strany', title: 'Как заверить подпись у нотариуса в Испании для документа в другую страну', tag: 'Документы · Нотариус', cat: 'docs', time: 7 },
  { slug: 'zaverennaya-kopiya-dlya-drugoy-strany', title: 'Заверенная копия испанского документа для другой страны с апостилем', tag: 'Документы · Апостиль', cat: 'docs', time: 7 },
  { slug: 'nasledstvo-v-rossii-iz-ispanii', title: 'Наследство в России из Испании: что подписать за шесть месяцев', tag: 'Документы · Россия', cat: 'docs', time: 7 },
  { slug: 'kak-uznat-o-nasledstve-v-ispanii', title: 'Как узнать о наследстве в Испании, если родственник умер, а вы далеко', tag: 'Наследство · Нотариус', cat: 'docs', time: 7 },
  { slug: 'otkaz-ot-nasledstva-s-dolgami', title: 'Наследство с долгами в Испании: как отказаться и сколько у вас времени', tag: 'Документы · Нотариус · Наследство', cat: 'docs', time: 7 },
  { slug: 'svidetelstvo-o-razvode-iz-rossii-dlya-ispanii', title: 'Свидетельство о разводе из России для свадьбы и документов в Испании', tag: 'Документы · Россия', cat: 'docs', time: 7 },
  { slug: 'doverennost-na-avtomobil-ispaniya', title: 'Доверенность на машину в Испании: продать или снять с учёта без вас', tag: 'Документы · Нотариус', cat: 'docs', time: 7 },
  { slug: 'sponsorskoe-pismo-dlya-vizy-v-ispaniyu', title: 'Спонсорское письмо для визы в Испанию: кто платит и зачем нотариус', tag: 'Документы · Нотариус', cat: 'docs', time: 7 },
  { slug: 'spravka-o-semeynom-polozhenii-iz-rossii-dlya-braka', title: 'Справка о семейном положении из России для брака в Испании', tag: 'Документы · Россия', cat: 'docs', time: 7 },
  { slug: 'zayavlenie-pod-prisyagoy-u-notariusa', title: 'Declaración jurada в Испании: хватит бланка или нужен нотариус', tag: 'Документы · Нотариус', cat: 'docs', time: 7 },
  { slug: 'pareja-de-hecho-dlya-inostrancev', title: 'Pareja de hecho в Испании для иностранцев: где оформить и даёт ли ВНЖ', tag: 'Документы · Нотариус · ВНЖ', cat: 'docs', time: 7 },
  { slug: 'brak-po-doverennosti-v-ispanii', title: 'Брак в Испании по доверенности, если жених или невеста не может приехать', tag: 'Документы · Семья · Украина', cat: 'docs', time: 7 },
  { slug: 'dokumenty-dlya-ipoteki-inostrancu', title: 'Ипотека в Испании иностранцу: какие документы попросит банк', tag: 'Финансы · Недвижимость', cat: 'finance', time: 7 },
  { slug: 'dogovor-zayma-na-kvartiru-ot-roditeley', title: 'Родители дают деньги на квартиру в Испании: как оформить заём', tag: 'Финансы · Нотариус', cat: 'finance', time: 7 },
  // 24.11.2026 — +20 статей (налоги нерезидента, апостиль, развод и документы из Украины, воссоединение семьи, SL и SA, Бекхэм) — первыми, чтобы «Читайте также» брал их
  { slug: 'modelo-210-pustaya-kvartira-nerezident', title: 'Квартира в Испании пустует, а вы не резидент: Modelo 210 до 31 декабря', tag: 'Налоги · Недвижимость', cat: 'finance', time: 8 },
  { slug: 'apostil-na-ukrainskiy-dokument-iz-ispanii', title: 'Апостиль на украинский документ, если вы в Испании: какое ведомство его ставит', tag: 'Документы · Украина', cat: 'docs', time: 7 },
  { slug: 'apostil-na-ispanskiy-dokument-dlya-ukrainy', title: 'Апостиль на испанский документ для Украины: кто ставит и где подать', tag: 'Документы · Украина', cat: 'docs', time: 8 },
  { slug: 'mashina-na-ukrainskih-nomerah-v-ispanii', title: 'Машина на украинских номерах в Испании: сколько ездить и когда ставить на учёт', tag: 'Транспорт · Украина', cat: 'life', time: 8 },
  { slug: 'vnzh-rodstvenniku-grazhdanina-ispanii', title: 'ВНЖ родителям, детям и партнёру гражданина Испании в 2026 году', tag: 'ВНЖ · Семья', cat: 'vnzh', time: 9 },
  { slug: 'dohod-dlya-vossoedineniya-semi-2026', title: 'Сколько денег нужно для воссоединения семьи в Испании в 2026 году', tag: 'ВНЖ · Семья', cat: 'vnzh', time: 8 },
  { slug: 'sa-ili-sl-ispaniya', title: 'SA или SL в Испании: капитал, ответственность и что выбрать иностранцу', tag: 'Бизнес · Нотариус', cat: 'work', time: 8 },
  { slug: 'prodlenie-padrona-kazhdye-2-goda', title: 'Продление прописки каждые 2 года: кого касается и что будет, если пропустить', tag: 'Документы · Прописка', cat: 'docs', time: 8 },
  { slug: 'kak-otozvat-doverennost', title: 'Как отозвать доверенность, если вы живёте в Испании: испанскую и украинскую', tag: 'Документы · Нотариус · Украина', cat: 'docs', time: 8 },
  { slug: 'razvod-v-ukraine-zhivya-v-ispanii', title: 'Как развестись в Украине, живя в Испании: ДРАЦС, суд и доверенность', tag: 'Документы · Украина · Семья', cat: 'docs', time: 7 },
  { slug: 'svidetelstvo-o-razvode-ukraina-ispaniya', title: 'Свидетельство о разводе из Украины, не выезжая из Испании: какой документ заказать и что примет Registro Civil', tag: 'Документы · Украина', cat: 'docs', time: 8 },
  { slug: 'propiska-rebenka-soglasie-vtorogo-roditelya', title: 'Прописка ребёнка, когда второй родитель в Украине: какое согласие нужно', tag: 'Документы · Дети · Украина', cat: 'docs', time: 8 },
  { slug: 'spravka-o-dohodah-ukraina-dlya-ispanii', title: 'Справка о доходах из Украины для Испании: какую заказать и куда', tag: 'Документы · Украина', cat: 'docs', time: 7 },
  { slug: 'diplom-iz-ukrainy-dlya-ispanii', title: 'Украинский диплом в Испании: апостиль, перевод, омологация или эквиваленция', tag: 'Документы · Украина · Образование', cat: 'docs', time: 8 },
  { slug: 'omologaciya-attestata-ukraina-ispaniya', title: 'Омологация украинского аттестата в Испании: как подать и что даёт volante', tag: 'Образование · Украина', cat: 'social', time: 8 },
  { slug: 'arraigo-socioformativo', title: 'Arraigo socioformativo: ВНЖ через учёбу и какие курсы подходят', tag: 'ВНЖ · Arraigo · Учёба', cat: 'vnzh', time: 8 },
  { slug: 'poteryal-tie-chto-delat', title: 'Потеряли или украли TIE: дубликат и можно ли выехать из Испании без карты', tag: 'ВНЖ · Документы', cat: 'vnzh', time: 8 },
  { slug: 'vossoedinenie-s-roditelyami-ispaniya', title: 'Как перевезти родителей в Испанию: воссоединение с ascendientes', tag: 'ВНЖ · Семья', cat: 'vnzh', time: 9 },
  { slug: 'rezhim-bekhema-dlya-kochevnika', title: 'Режим Бекхэма для цифрового кочевника: 24 % и 6 месяцев на Modelo 149', tag: 'Налоги · Удалённая работа', cat: 'finance', time: 9 },
  { slug: 'kupit-gotovuyu-sl-ispaniya', title: 'Готовая SL (sociedad preconstituida): что проверить до подписи у нотариуса', tag: 'Бизнес · Нотариус', cat: 'work', time: 9 },
  // 20.11.2026 — нотариальный перевод на испанский (вечерняя выкладка), консульство или испанский нотариус для документов в Украину, доверенность на банковский счёт в Испании — первыми, чтобы «Читайте также» брал их
  { slug: 'notarialnyy-perevod-ispaniya', title: 'Нотариальный перевод на испанский: где его примут в Испании и что подать вместо него', tag: 'Документы · Украина', cat: 'docs', time: 9 },
  { slug: 'konsulstvo-ili-notarius-dokumenty-dlya-ukrainy', title: 'Консульство или испанский нотариус: где оформить документ для Украины, если вы в Испании', tag: 'Документы · Украина', cat: 'docs', time: 7 },
  { slug: 'doverennost-na-bankovskiy-schet-ispaniya', title: 'Как испанский банк проверяет доверенность на счёт и что в неё вписать', tag: 'Финансы · Нотариус', cat: 'docs', time: 7 },
  // 18.11.2026 — выборы и временная защита, экзамены CCSE и DELE 2027, наследство в Испании для наследника за границей — первыми, чтобы «Читайте также» брал их
  { slug: 'vybory-29-noyabrya-vremennaya-zashita', title: 'Выборы 29 ноября и временная защита: какие правила меняет только ЕС, а какие — Испания', tag: 'ВНЖ · Временная защита', cat: 'vnzh', time: 8 },
  { slug: 'ccse-dele-2027-ekzameny-na-grazhdanstvo', title: 'Экзамены на гражданство Испании в 2027 году: даты CCSE и DELE A2 и как записаться', tag: 'Гражданство · Экзамены', cat: 'vnzh', time: 8 },
  { slug: 'nasledstvo-v-ispanii-naslednik-za-granitsey', title: 'Наследство в Испании, если наследник живёт за границей: что оформить и в какие сроки', tag: 'Наследство · Нотариус', cat: 'docs', time: 8 },
  // Ноябрь 2026 — цифровая подпись и Cl@ve, IRPF, права, справки, ERTE (статьи 11.11.2026, выкладка 16.11) — первыми, чтобы «Читайте также» брал их; первые три «Документа» — разные темы
  { slug: 'prodlenie-certificado-digital', title: 'Как продлить certificado digital FNMT онлайн и что делать, если уже нельзя', tag: 'Документы · Электронная подпись', cat: 'docs', time: 7 },
  { slug: 'mezhdunarodnoe-voditelskoe-udostoverenie', title: 'Международное водительское удостоверение в Испании: кому его выдают и где оно нужно', tag: 'Документы · Транспорт', cat: 'docs', time: 8 },
  { slug: 'srok-deystviya-spravok-ispaniya', title: 'Справка «не старше 3 месяцев»: кто в Испании ставит этот срок', tag: 'Документы · Регистрация', cat: 'docs', time: 8 },
  { slug: 'obyazatelnaya-deklaraciya-irpf', title: 'Нужна ли декларация IRPF, если доход меньше 22 000 €', tag: 'Налоги · IRPF', cat: 'finance', time: 8 },
  { slug: 'opozdanie-s-deklaraciey-irpf', title: 'Опоздали с декларацией IRPF: сколько доплатить и когда бывает штраф', tag: 'Налоги · IRPF', cat: 'finance', time: 8 },
  { slug: 'numero-de-referencia-renta', title: 'Номер референции (número de referencia): как подать Renta по NIE', tag: 'Налоги · IRPF', cat: 'finance', time: 8 },
  { slug: 'erte-ispaniya', title: 'ERTE в Испании: что это значит для работника и как получить пособие', tag: 'Работа · Налоги', cat: 'work', time: 8 },
  { slug: 'ne-skachivaetsya-certificado-fnmt', title: 'Не скачивается сертификат FNMT после визита в офис: что проверить', tag: 'Документы · Электронная подпись', cat: 'docs', time: 9 },
  { slug: 'gde-podtverdit-lichnost-fnmt', title: 'Где подтвердить личность для certificado digital, если у вас NIE', tag: 'Документы · Электронная подпись', cat: 'docs', time: 8 },
  { slug: 'perenos-certificado-digital', title: 'Как перенести certificado digital на другой компьютер или телефон', tag: 'Документы · Электронная подпись', cat: 'docs', time: 8 },
  { slug: 'clave-registraciya-nie', title: 'Cl@ve для иностранцев с NIE: как зарегистрироваться', tag: 'Документы · Электронная подпись', cat: 'docs', time: 8 },
  // Статьи-мосты к услугам 05.11.2026 — первыми, чтобы «Читайте также» брал их
  { slug: 'generalnaya-doverennost-ispaniya', title: 'Генеральная доверенность в Испании: что по ней можно сделать, а что нет', tag: 'Документы · Нотариус', cat: 'docs', time: 7 },
  { slug: 'prodat-kvartiru-v-ispanii-po-doverennosti', title: 'Как продать квартиру в Испании, если вы уезжаете: доверенность и налог продавца-нерезидента', tag: 'Недвижимость · Нотариус', cat: 'docs', time: 9 },
  { slug: 'svidetelstvo-o-brake-ukraina-ispaniya', title: 'Свидетельство о браке из Украины, не выезжая из Испании: дубликат, витяг, апостиль', tag: 'Документы · Украина', cat: 'docs', time: 8 },
  { slug: 'modelo-720-kvartira-v-ukraine-ili-rossii', title: 'Modelo 720 до 31 марта 2027: квартира и счета в Украине или России', tag: 'Налоги · Modelo 720', cat: 'finance', time: 8 },
  // Статьи-мосты к услугам 01.11.2026 — первыми, чтобы «Читайте также» брал их
  { slug: 'modifikaciya-vremennoy-zashity', title: 'Модификация временной защиты в Испании: кому ВНЖ на 4 года, а кому на год', tag: 'ВНЖ · Временная защита', cat: 'vnzh', time: 9 },
  { slug: 's-vremennoy-zashity-na-vizu-kochevnika', title: 'С временной защиты на ВНЖ цифрового кочевника: подача в UGE из Испании', tag: 'ВНЖ · Временная защита', cat: 'vnzh', time: 9 },
  { slug: 'semya-tsifrovogo-kochevnika', title: 'Виза цифрового кочевника с семьёй: кто может ехать и что доказать каждому', tag: 'ВНЖ · Семья', cat: 'vnzh', time: 9 },
  { slug: 'soglasie-supruga-na-prodazhu-v-ukraine', title: 'Согласие супруга на продажу квартиры в Украине: как оформить в Испании', tag: 'Документы · Украина', cat: 'docs', time: 7 },
  { slug: 'doverennost-iz-ispanii-v-rossiyu', title: 'Как сделать доверенность в Испании для России в 2026 году', tag: 'Документы · Россия', cat: 'docs', time: 8 },
  { slug: 'grazhdanstvo-rebenku-rodivshemusya-v-ispanii', title: 'Гражданство ребёнку, родившемуся в Испании: когда подавать и с чего начать', tag: 'Дети · Гражданство', cat: 'social', time: 9 },
  { slug: 'otkaz-ot-vremennoy-zashity', title: 'Отказ от временной защиты: как подать и что сделать до него', tag: 'ВНЖ · Временная защита', cat: 'vnzh', time: 8 },
  { slug: 'nasledstvo-v-ukraine-iz-ispanii', title: 'Как принять наследство в Украине, живя в Испании', tag: 'Наследство · Украина', cat: 'docs', time: 9 },
  { slug: 'grazhdanstvo-po-braku-ispaniya', title: 'Гражданство Испании по браку: ВНЖ супругу на 5 лет и подача через год', tag: 'ВНЖ · Семья', cat: 'vnzh', time: 9 },
  { slug: 'prosrochennyy-pasport-notarius-ispaniya', title: 'Просроченный паспорт Украины: что можно подписать у нотариуса в Испании', tag: 'Документы · Украина', cat: 'docs', time: 7 },
  { slug: 'prodlenie-vnzh-kochevnika', title: 'Продление ВНЖ цифрового кочевника: когда подавать и что проверит UGE', tag: 'ВНЖ · Удалённая работа', cat: 'vnzh', time: 9 },
  { slug: 'otvet-na-requerimiento-uge-viza-kochevnika', title: 'Запрос UGE по визе кочевника: как ответить за 10 дней', tag: 'ВНЖ · Удалённая работа', cat: 'vnzh', time: 9 },
  { slug: 'grazhdanstvo-ispanii-cherez-10-let', title: 'Гражданство Испании через 10 лет: как считать срок и какие документы готовить заранее', tag: 'ВНЖ · Гражданство', cat: 'vnzh', time: 9 },
  // Доверенность из Испании для Украины 02.10.2026
  { slug: 'doverennost-iz-ispanii-v-ukrainu', title: 'Доверенность из Испании для Украины: как оформить в 2026 году', tag: 'Документы · Украина', cat: 'docs', time: 8 },
  // Серия «справка ДПСУ / нет штампа» 01.10.2026
  { slug: 'otvet-na-requerimiento-extranjeria-soglasie-roditelya', title: 'Запрос Extranjería на согласие второго родителя: как ответить за 10 дней', tag: 'ВНЖ · Дети', cat: 'vnzh', time: 10 },
  { slug: 'kak-poluchit-spravku-o-peresechenii-granicy', title: 'Справка о пересечении границы Украины: как получить из Испании', tag: 'Документы · Украина', cat: 'docs', time: 9 },
  { slug: 'vremennaya-zashita-bez-shtampa', title: 'Временная защита в Испании без штампа: чем доказать выезд', tag: 'Временная защита · Украина', cat: 'vnzh', time: 8 },
  { slug: 'net-shtampa-v-pasporte-ukraina', title: 'Почему на границе Украины не ставят штамп и что делать, если его нет', tag: 'Документы · Украина', cat: 'docs', time: 8 },
  { slug: 'vremennaya-zashita-pereezd-iz-drugoy-strany-es', title: 'Из Польши или Германии в Испанию на временную защиту: что изменилось в 2026 году', tag: 'ВНЖ · Временная защита', cat: 'vnzh', time: 9 },
  { slug: 'net-shtampa-o-vezde-v-ispaniyu', title: 'Нет штампа о въезде в Испанию: EES и как доказать дату въезда', tag: 'ВНЖ · Украина', cat: 'vnzh', time: 8 },
  // Новые разборы 01.10.2026 — первыми, чтобы «Читайте также» брал их, а не устаревшие
  { slug: 'larga-duracion-ispaniya', title: 'ПМЖ в Испании после временной защиты: когда подавать и что проверить заранее', tag: 'ВНЖ · Временная защита', cat: 'vnzh', time: 9 },
  { slug: 'dohod-dlya-vizy-nomada', title: 'Доход для визы цифрового номада в 2026 году: сколько нужно и как доказать', tag: 'Виза · Удалённая работа', cat: 'vnzh', time: 8 },
  { slug: 'ukrainskie-prava-v-ispanii', title: 'Украинские права в Испании: сколько по ним можно ездить и как обменять без ошибок', tag: 'Документы · Транспорт', cat: 'docs', time: 9 },
  { slug: 'posobiya-imv-ispaniya', title: 'Пособия в Испании в 2026 году: что реально положено с временной защитой', tag: 'Пособия · Временная защита', cat: 'social', time: 9 },
  { slug: 'spravka-o-semeynom-polozhenii-ispaniya', title: 'Брак в Испании: какой документ о семейном положении из Украины нужен ЗАГСу', tag: 'Документы · Семья', cat: 'docs', time: 9 },
  { slug: 'svidetelstvo-o-rozhdenii-ukraina-ispaniya', title: 'Свидетельство о рождении из Украины, не выезжая из Испании', tag: 'Документы · Украина', cat: 'docs', time: 8 },
  { slug: 'proishozhdenie-sredstv-bank-ispaniya', title: 'Банк спросил, откуда деньги: какие документы подготовить', tag: 'Финансы · Нотариус', cat: 'finance', time: 9 },
  // ВНЖ / Статус
  { slug: 'vnzh-ispaniya',              title: 'Как получить ВНЖ в Испании: полный гид для украинцев',          tag: 'ВНЖ · Статус',            cat: 'vnzh',    time: 7 },
  { slug: 'arraigo-social-ispaniya',    title: 'Arraigo social — ВНЖ через 2 года жизни в Испании',             tag: 'ВНЖ',                     cat: 'vnzh',    time: 7 },
  { slug: 'temporalnaya-zashita',       title: 'Временная защита в Испании 2026: продление и права',             tag: 'Временная защита · 2026', cat: 'vnzh',    time: 7 },
  { slug: 'vossoedineniye-semi-ispaniya', title: 'Воссоединение семьи в Испании: кто может и как',              tag: 'ВНЖ · Семья',             cat: 'vnzh',    time: 7 },
  { slug: 'viza-tsifrovogo-nomada-ispaniya', title: 'Виза цифрового номада в Испании 2026',                     tag: 'Виза · Цифровой номад',   cat: 'vnzh',    time: 8 },
  // Документы
  { slug: 'nie-tie-ispaniya',           title: 'NIE и TIE в Испании: в чём разница и как получить',              tag: 'Документы · Статус',      cat: 'docs',    time: 7 },
  { slug: 'padron-municipal',           title: 'Прописка в Испании (padrón municipal): зачем нужна',             tag: 'Документы · Регистрация', cat: 'docs',    time: 7 },
  { slug: 'apostil-perevod',            title: 'Апостиль и присяжный перевод в Испании',                         tag: 'Документы · Нотариус',    cat: 'docs',    time: 6 },
  { slug: 'zamena-pasporta-ukraina-ispaniya', title: 'Замена украинского паспорта в Испании 2026',                  tag: 'Документы',               cat: 'docs',    time: 5 },
  { slug: 'zamena-prav-ispaniya',       title: 'Замена украинских водительских прав на испанские 2026',          tag: 'Документы · Права',       cat: 'docs',    time: 7 },
  // Финансы / Банк
  { slug: 'bank-nerezident',            title: 'Как открыть счёт в испанском банке нерезиденту',                 tag: 'Банк · Финансы',          cat: 'finance', time: 6 },
  { slug: 'perevod-deneg-ispaniya',     title: 'Как перевести деньги в Испанию: Wise, SWIFT, наличные',          tag: 'Финансы · Переводы',      cat: 'finance', time: 8 },
  { slug: 'neobanki-ispaniya',          title: 'Необанки в Испании 2026: Wise, Revolut, N26',                    tag: 'Финансы · Необанки',      cat: 'finance', time: 7 },
  // Работа / Налоги
  { slug: 'autonomo-ispaniya',          title: 'Регистрация autónomo в Испании: налоги и взносы',                tag: 'Autónomo · Налоги',       cat: 'work',    time: 8 },
  { slug: 'irpf-nalogi-ispaniya',       title: 'IRPF и налоги в Испании 2026: кто платит, сколько и когда',     tag: 'Налоги · IRPF',           cat: 'work',    time: 9 },
  { slug: 'otkryt-sl-biznes-ispaniya',  title: 'Как открыть SL (ООО) в Испании: пошаговый гайд 2026',          tag: 'Бизнес · SL',             cat: 'work',    time: 9 },
  // Жизнь / Жильё / Медицина
  { slug: 'meditsinskaya-strahovka-ispaniya', title: 'Медицинская страховка в Испании: государственная и частная', tag: 'Страховка · Медицина', cat: 'life',    time: 8 },
  { slug: 'tarjeta-sanitaria-ispaniya', title: 'Tarjeta Sanitaria в Испании: как получить медицинскую карту',   tag: 'Медицина · Карта здоровья', cat: 'life',  time: 6 },
  { slug: 'arenda-zhilya-ispaniya',     title: 'Как снять квартиру в Испании: полный гайд',                     tag: 'Жильё · Аренда',          cat: 'life',    time: 8 },
  { slug: 'pokupka-nedvizhimosti-ispaniya', title: 'Покупка недвижимости в Испании: пошаговый гид',             tag: 'Недвижимость · Инвестиции', cat: 'life',  time: 9 },
  // Семья / Социальное
  { slug: 'shkola-deti-ispaniya',       title: 'Как записать ребёнка в школу в Испании',                        tag: 'Дети · Образование',      cat: 'social',  time: 7 },
  { slug: 'socialnye-posobiya-ispaniya', title: 'Социальные пособия в Испании для украинцев 2026',              tag: 'Пособия · Социалка',      cat: 'social',  time: 8 },
  // Новые — апрель 2026
  { slug: 'certificado-empadronamiento', title: 'Certificado de empadronamiento: как получить выписку из падрона', tag: 'Документы',              cat: 'docs',    time: 6 },
  { slug: 'arraigo-laboral-ispaniya',   title: 'Arraigo laboral — ВНЖ через 2 года работы в Испании',           tag: 'ВНЖ',                     cat: 'vnzh',    time: 7 },
  { slug: 'seguro-hogar-ispaniya',      title: 'Страховка жилья в Испании: как выбрать seguro de hogar',        tag: 'Жильё · Страховка',       cat: 'life',    time: 6 },
  { slug: 'modelo-030',                 title: 'Modelo 030: регистрация и изменение данных в налоговой Испании', tag: 'Документы · Налоговая',  cat: 'docs',    time: 6 },
  { slug: 'certificado-digital',        title: 'Certificado digital: электронная подпись в Испании 2026',        tag: 'Документы · Электронная подпись', cat: 'docs', time: 7 },
  // Нотариальные услуги — апрель 2026
  { slug: 'doverennost-na-russkom',     title: 'Доверенность в Испании на русском за 30 минут',                  tag: 'Документы · Нотариус',    cat: 'docs',    time: 6 },
  { slug: 'carta-de-invitacion-ispaniya', title: 'Carta de invitación через нотариуса — день в день',             tag: 'Документы · Нотариус',    cat: 'docs',    time: 6 },
  { slug: 'matrimonio-ispaniya-inostrancev', title: 'Свадьба в Испании для иностранцев: брак в нотариусе или ЗАГСе', tag: 'Документы · Нотариус · Семья', cat: 'docs', time: 6 },
  { slug: 'separacion-de-bienes-ispaniya', title: 'Брачный контракт (separación de bienes) в Испании: как защитить активы', tag: 'Документы · Нотариус · Семья', cat: 'docs', time: 5 },
  { slug: 'razvod-ispaniya-notarius', title: 'Развод в Испании через нотариуса: быстрее и дешевле, чем суд', tag: 'Документы · Нотариус · Семья', cat: 'docs', time: 5 },
  // Август 2026 — документы и семья
  { slug: 'konsulskie-uslugi-muzhchinam', title: 'Консульство отказало мужчине 18–60: что делать с документами', tag: 'Документы · Украина', cat: 'docs', time: 9 },
  { slug: 'spravka-o-nesudimosti-ispaniya-ukraina', title: 'Справка о несудимости: две разные справки, которые путают', tag: 'Документы · Украина', cat: 'docs', time: 9 },
  { slug: 'soglasie-na-vyezd-rebenka-ispaniya', title: 'Согласие на выезд ребёнка: почему полиция Испании его не выдаёт', tag: 'Дети · Нотариус', cat: 'social', time: 9 },
  { slug: 'rebenok-rodilsya-v-ispanii', title: 'Ребёнок родился в Испании: какие документы нужны украинской семье', tag: 'Дети · Документы', cat: 'social', time: 9 },
  { slug: 'nasledstvo-v-ispanii', title: 'Наследство в Испании: что делать в первые месяцы', tag: 'Наследство · Нотариус', cat: 'docs', time: 10 },
  { slug: 'identifikaciya-pensionerov-ispaniya', title: 'Идентификация для украинской пенсии: как пройти из Испании до 31 декабря', tag: 'Документы · Пенсия', cat: 'docs', time: 7 },
];
