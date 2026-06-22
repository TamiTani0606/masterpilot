var LOGO=window.FC_LOGO||"";var TR=window.FC_TR||{};var LANG=window.FC_LANG||[];var CHECKS=window.FC_CHECKS||{};var MAIL_TO="S.thollembeek@daglioglu-transporte.de";
var seedUsers=[{id:991,name:"Marcel Hoppe",login:"Marcel",password:"Anhänger",role:"driver",extraRoles:["fleet"],language:"de",points:0,status:"green"},{id:992,name:"Sascha Thollembeek",login:"Sascha",password:"Schraubenschlüssel",role:"driver",extraRoles:["boss","workshop"],language:"de",points:0,status:"green"},{id:993,name:"Tamara",login:"Tamara",password:"Sternenhimmel",role:"boss",language:"de",points:0,status:"green"},{id:990,name:"Entwickler",login:"Entwickler",password:"Laubblätter",role:"developer",language:"de",points:0,status:"green"},{id:950,name:"Chef",login:"Chef",password:"Wassermelonen",role:"boss",language:"de",points:0,status:"green"},
{id:900,name:"Werkstatt",login:"Werkstatt",password:"Eisbecher",role:"workshop",language:"de",points:0,status:"green"},{id:1,name:"Marcel Hoppe",login:"Hoppe.M",password:"Besen",role:"driver",language:"de",points:85,status:"green"},{id:2,name:"Sascha Thollembeek",login:"Thollembeek.S",password:"Erdbeere",role:"driver",extraRoles:["boss","workshop"],language:"de",points:70,status:"red"},{id:3,name:"Tamara Klos",login:"Klos.T",password:"Einhorn",role:"boss",language:"de",points:0,status:"green"},{id:4,name:"Fuhrpark Test",login:"fuhrpark",password:"demo",role:"fleet",language:"de",points:0,status:"green"},{id:5,name:"Werkstatt Test",login:"werkstatt",password:"demo",role:"workshop",language:"de",points:0,status:"green"}];
var seedPoints=[{id:1,driver:1,date:new Date().toLocaleDateString(),reason:"Startbonus",value:85,by:"System"},{id:2,driver:2,date:new Date().toLocaleDateString(),reason:"Startbonus",value:70,by:"System"}];
function load(k,f){try{return JSON.parse(localStorage.getItem(k))||f}catch(e){return f}}
var S={lang:"de",theme:"light",tab:"home",user:null,fixed:"",sig:false,signatureData:"",checks:{},comments:{},damagePhotos:[],damageDesc:"",activeVehicle:null,users:load("fc_v17_users",seedUsers),vehicles:load("fc_v17_vehicles",[]),damages:load("fc_v17_damages",[]),inspections:load("fc_v17_inspections",[]),points:load("fc_v17_points",seedPoints),licenses:load("fc_v17_licenses",[]),maintenance:load("fc_v17_maintenance",[]),costs:load("fc_v17_costs",[]),docs:load("fc_v17_docs",[]),aiTraining:load("fc_v17_ai_training",[]),mailQueue:load("fc_v17_mail_queue",[])};
var NAV_HISTORY=[];function back(){if(NAV_HISTORY.length){S.tab=NAV_HISTORY.pop();render()}else{S.tab="home";render()}}
function normalizePilotUsers(){
 var required=[
  {id:991,name:"Marcel Hoppe",login:"Marcel",password:"Anhänger",role:"driver",extraRoles:["fleet"],language:"de",points:0,status:"green"},
  {id:992,name:"Sascha Thollembeek",login:"Sascha",password:"Schraubenschlüssel",role:"driver",extraRoles:["boss","workshop"],language:"de",points:0,status:"green"},
  {id:993,name:"Tamara",login:"Tamara",password:"Sternenhimmel",role:"boss",extraRoles:["fleet","workshop","driver"],language:"de",points:0,status:"green"},
  {id:900,name:"Werkstatt",login:"Werkstatt",password:"Eisbecher",role:"workshop",language:"de",points:0,status:"green"},
  {id:910,name:"Fuhrparkmanagement",login:"fuhrpark",password:"demo",role:"fleet",language:"de",points:0,status:"green"}
 ];
 required.forEach(function(r){
   var found=(S.users||[]).find(function(u){return String(u.login||"").toLowerCase()===String(r.login).toLowerCase()||Number(u.id)===Number(r.id)});
   if(found){
     Object.keys(r).forEach(function(k){found[k]=r[k]});
   }else{
     S.users.push(r);
   }
 });
 saveAll();
}

normalizePilotUsers();
function saveAll(){localStorage.setItem("fc_v17_users",JSON.stringify(S.users));localStorage.setItem("fc_v17_vehicles",JSON.stringify(S.vehicles));localStorage.setItem("fc_v17_damages",JSON.stringify(S.damages));localStorage.setItem("fc_v17_inspections",JSON.stringify(S.inspections));localStorage.setItem("fc_v17_points",JSON.stringify(S.points));localStorage.setItem("fc_v17_licenses",JSON.stringify(S.licenses));localStorage.setItem("fc_v17_maintenance",JSON.stringify(S.maintenance));localStorage.setItem("fc_v17_costs",JSON.stringify(S.costs));localStorage.setItem("fc_v17_docs",JSON.stringify(S.docs));localStorage.setItem("fc_v17_ai_training",JSON.stringify(S.aiTraining));localStorage.setItem("fc_v17_mail_queue",JSON.stringify(S.mailQueue||[]))}
function t(k){return (TR[S.lang]||TR.de||{})[k]||k}


function canAwardPoints(){
 return !!(S.user&&(
   S.user.role==="boss"||
   S.user.role==="fleet"||
   S.user.role==="deputy"||
   S.user.role==="admin"||
   (S.user.extraRoles||[]).indexOf("boss")>=0||
   (S.user.extraRoles||[]).indexOf("fleet")>=0||
   (S.user.extraRoles||[]).indexOf("deputy")>=0||
   (S.user.extraRoles||[]).indexOf("admin")>=0
 ));
}

function canApproveAiDamage(){
 return !!(S.user&&(
   S.user.role==="boss"||
   S.user.role==="fleet"||
   S.user.role==="deputy"||
   S.user.role==="admin"||
   (S.user.extraRoles||[]).indexOf("boss")>=0||
   (S.user.extraRoles||[]).indexOf("fleet")>=0||
   (S.user.extraRoles||[]).indexOf("deputy")>=0||
   (S.user.extraRoles||[]).indexOf("admin")>=0
 ));
}

function isChefFullAccess(){return !!(S.user&&(S.user.role==='boss'||S.user.role==='admin'||(S.user.extraRoles||[]).indexOf('boss')>=0||(S.user.extraRoles||[]).indexOf('admin')>=0))}
function hasRole(r){
 return !!(S.user&&(S.user.role===r||(S.user.extraRoles||[]).indexOf(r)>=0));
}
function isBossRole(){return hasRole("boss")||hasRole("admin")||hasRole("developer")}
function isFleetRole(){return hasRole("fleet")}
function isWorkshopRole(){return hasRole("workshop")}
function isDriverRole(){return hasRole("driver")}


function admin(){
 return !!(S.user&&(
   S.user.role==="boss"||
   S.user.role==="admin"||
   S.user.role==="fleet"||
   S.user.role==="developer"||
   (S.user.extraRoles||[]).some(function(r){return ["boss","admin","fleet","developer"].indexOf(r)>=0})
 ));
}
function dev(){return S.user&&S.user.role==="developer"}function work(){return S.user&&(S.user.role==="workshop"||(S.user.extraRoles||[]).includes("workshop"))}
function allDrivers(){
 return (S.users||[]).filter(function(u){return u.role==="driver"||(u.extraRoles||[]).indexOf("driver")>=0});
}

function driver(){return S.user&&S.user.role==="driver"?S.user:S.users.find(function(u){return u.role==="driver"})}
function assignedVehicles(){
 if(!S.user)return [];
 if(isChefFullAccess()||admin()||work())return S.vehicles||[];
 return (S.vehicles||[]).filter(function(v){return v.assigned===S.user.id||!v.assigned});
}


function ensurePilotVehicle(){
 if(!S.vehicles)S.vehicles=[];
 if(S.vehicles.length===0){
   S.vehicles.push({id:Date.now(),name:"Pilot-Fahrzeug",plate:"Bitte Kennzeichen eintragen",type:"vehicle",assigned:S.user?S.user.id:null,hu:"",sp:"",tacho:""});
   saveAll();
 }
}

function driverSelectableVehicles(){return S.vehicles.filter(function(v){return v.type==="vehicle"||v.type==="trailer"||!v.type})}

var extraFallbackLabels={
 damagePendingApproval:"Schadensmeldung gespeichert. KI-Punkteempfehlung wartet auf Freigabe.",
 approvalStatus:"Freigabestatus",
 pending:"wartet",
 approved:"freigegeben",
 rejected:"abgelehnt",
 approve:"Freigeben",
 reject:"Ablehnen",
 damageApproved:"KI-Schadenpunkte wurden freigegeben und übernommen.",
 damageRejected:"KI-Schadenpunkte wurden abgelehnt.",
 notAllowed:"Keine Berechtigung.",
 aiRecommendation:"KI-Empfehlung",
 workshopLinked:"Werkstatt verknüpft",pointsSavedForDriver:"Punkte wurden beim Fahrer angerechnet"
};

function trFallback(k){if(extraFallbackLabels[k])return extraFallbackLabels[k];var f={
notifications:"Benachrichtigungen",noNotifications:"Keine Benachrichtigungen",chooseMyVehicle:"Mein Fahrzeug auswählen",saveVehicleChoice:"Fahrzeug speichern",vehicleSaved:"Fahrzeug gespeichert",
missingCheck:"Abfahrtskontrolle offen",damageOpen:"Schaden offen",noVehiclesCreated:"Es sind noch keine Fahrzeuge angelegt.",selfAssignHint:"Wähle dein aktuelles Fahrzeug für Status und Abfahrtskontrolle.",
deadlineNotice:"Fristwarnung",checkboxRequired:"Pflicht: Fahrzeug auswählen und alle Prüfpunkte abhaken. Kommentare, Fotos und Unterschrift sind freiwillig.",commentOptional:"Kommentar optional",allChecksRequired:"Bitte alle Prüfpunkte abhaken.",damagePhotoHint:"Falls Schäden vorhanden sind, hier Fotos gesammelt hochladen.",back:"Zurück",damageSummary:"Schadenszusammenfassung",totalDamages:"Gesamtschäden",openDamagesTotal:"Offene Schäden gesamt",doneDamagesTotal:"Erledigte Schäden",criticalDamages:"Kritische Schäden",damageFreeBonus:"Bonus Schadensfreiheit",awardDamageFreeBonus:"Schadensfreiheits-Bonus vergeben",damageFreeMonth:"Schadenfreier Monat",bonusAwarded:"Bonus wurde vergeben",damageOverview:"Überblick aller Schäden",aiDamageCheck:"KI-Schadenprüfung Beta",aiHint:"Foto hochladen und Schadensart auswählen. Die KI-Beta erstellt eine Punkte-Empfehlung.",damageType:"Schadensart",damageSeverity:"Schweregrad",aiRecommendation:"KI-Empfehlung",applyAiResult:"KI-Ergebnis übernehmen",minorDamage:"Kleiner Kratzer / Karosserie",mirrorLight:"Spiegel / Licht",tireDamage:"Reifen",brakeSteering:"Bremse / Lenkung",loadSecuring:"Ladungssicherung",lateReport:"Verspätet gemeldet",aiApplied:"KI-Bewertung wurde übernommen",pointsRecommendation:"Punkteempfehlung",aiTraining:"KI-Trainingsdaten",trainingHint:"Sammelt echte Schadensfotos mit Kategorie und Bewertung. Diese Daten kann später ein ITler für echte KI verwenden.",damageClass:"Schadensklasse",severityLight:"Leicht",severityMedium:"Mittel",severityCritical:"Kritisch",confirmedBy:"Bestätigt von",exportTraining:"Trainingsdaten exportieren",trainingSaved:"Trainingsdatensatz gespeichert",trainingData:"Trainingsdaten",photoFile:"Fotodatei",trainingExportHint:"Export wird als JSON-Datei heruntergeladen.",developerCorner:"Entwickler-Ecke",developerDashboard:"Entwickler-Dashboard",systemInfo:"Systeminformationen",exportAllData:"Alle Testdaten exportieren",clearTestData:"Testdaten löschen",developerHint:"Bereich für IT/Entwickler zur Prüfung und Datenkontrolle.",fleetLive:"Live-Flottenübersicht",licenseCheck:"Führerschein-Kontrolle",licenseDate:"Führerschein gültig bis",saveLicense:"Führerschein speichern",maintenancePlanner:"Wartungsplaner",addMaintenance:"Wartung hinzufügen",maintenanceType:"Wartungsart",dueDate:"Fälligkeitsdatum",oilChange:"Ölwechsel",tireChange:"Reifenwechsel",freeTask:"Freie Wartungsaufgabe",costOverview:"Kostenübersicht",addCost:"Kosten erfassen",amount:"Betrag",category:"Kategorie",documentFolder:"Dokumentenmappe",addDocument:"Dokument hinzufügen",documentName:"Dokumentname",documentType:"Dokumentart",monthlyRanking:"Monatsranking",bonusSystem:"Bonus-/Prämiensystem",criticalDefect:"Kritischer Mangel",criticalDefects:"Kritische Mängel",reportedToWorkshop:"Automatisch an Werkstatt gemeldet",bonusLevel:"Prämienstufe",noData:"Keine Daten vorhanden",saved:"Gespeichert"
};return f[k]||k}
function tt(k){var v=t(k);return v===k?trFallback(k):v}

var ROLE_LABELS={
 de:{driver:"Fahrer",workshop:"Werkstatt",fleet:"Fuhrpark",boss:"Chef / Management",developer:"Entwickler",settings:"Einstellungen",logout:"Abmelden",system:"System",monitoring:"Monitoring",reports:"Reports",costAnalysis:"Kostenanalyse",showReport:"Bericht anzeigen",allVehicles:"Alle Fahrzeuge anzeigen",allTasks:"Alle Aufgaben anzeigen",newOrder:"Neuer Auftrag",calendar:"Kalender",driverManage:"Fahrer verwalten",documents:"Dokumente",logs:"Logs anzeigen",deploy:"Deploy",systemLogs:"System Logs",availability:"Verfügbarkeit",utilization:"Auslastung",costPerKm:"Kosten / km",apiStatus:"API Status",database:"Datenbank",server:"Server",backup:"Backup",healthy:"Gesund",stable:"Läuft stabil",allSystemsActive:"Alle Systeme aktiv",today2:"Heute",tomorrow:"Morgen",monthCurrent:"Diesen Monat",activeVehicles:"Aktive Fahrzeuge",inMaintenance:"In Wartung",outOfService:"Außer Betrieb",quickAccess:"Schnellzugriff",systemStatus:"Systemstatus",todaysTasks:"Heutige Aufgaben",overviewFleet:"Übersicht Flotte",currentKpis:"Kennzahlen aktuell",focusDriver:"Fokus: Abfahrt & Sicherheit",focusWorkshop:"Fokus: Arbeiten & Reparaturen",focusFleet:"Fokus: Fahrzeuge & Status",focusBoss:"Fokus: Kennzahlen & Analysen",focusDev:"Fokus: System & Überwachung",perfectTranslationNote:"Sprache geändert. Alle neuen Oberflächentexte werden übersetzt; produktive Fachübersetzungen sollte ein Muttersprachler final prüfen.",damageReportLinked:"Schadensmeldung gespeichert, mit KI-Training verknüpft und an Werkstattbereich übergeben.",aiTrainingLinked:"KI-Training verknüpft",workshopLinked:"Werkstatt verknüpft",pointsSavedForDriver:"Punkte wurden beim Fahrer angerechnet",damagePendingApproval:"Schadensmeldung gespeichert. KI-Punkteempfehlung wartet auf Freigabe.",approvalStatus:"Freigabestatus",pending:"wartet",approved:"freigegeben",rejected:"abgelehnt",approve:"Freigeben",reject:"Ablehnen",damageApproved:"KI-Schadenpunkte wurden freigegeben und übernommen.",damageRejected:"KI-Schadenpunkte wurden abgelehnt.",notAllowed:"Keine Berechtigung.",aiRecommendation:"KI-Empfehlung",mailPrepared:"PDF-Versand vorbereitet"},
 en:{driver:"Driver",workshop:"Workshop",fleet:"Fleet",boss:"Management",developer:"Developer",settings:"Settings",logout:"Log out",system:"System",monitoring:"Monitoring",reports:"Reports",costAnalysis:"Cost analysis",showReport:"Show report",allVehicles:"Show all vehicles",allTasks:"Show all tasks",newOrder:"New order",calendar:"Calendar",driverManage:"Manage drivers",documents:"Documents",logs:"Show logs",deploy:"Deploy",systemLogs:"System logs",availability:"Availability",utilization:"Utilization",costPerKm:"Cost / km",apiStatus:"API status",database:"Database",server:"Server",backup:"Backup",healthy:"Healthy",stable:"Running stable",allSystemsActive:"All systems active",today2:"Today",tomorrow:"Tomorrow",monthCurrent:"This month",activeVehicles:"Active vehicles",inMaintenance:"In maintenance",outOfService:"Out of service",quickAccess:"Quick access",systemStatus:"System status",todaysTasks:"Today's tasks",overviewFleet:"Fleet overview",currentKpis:"Current KPIs",focusDriver:"Focus: departure & safety",focusWorkshop:"Focus: work & repairs",focusFleet:"Focus: vehicles & status",focusBoss:"Focus: metrics & analytics",focusDev:"Focus: system & monitoring",perfectTranslationNote:"Language changed. All new interface texts are translated; final production wording should be checked by a native speaker."},
 tr:{driver:"Sürücü",workshop:"Atölye",fleet:"Filo",boss:"Yönetim",developer:"Geliştirici",settings:"Ayarlar",logout:"Çıkış",system:"Sistem",monitoring:"İzleme",reports:"Raporlar",costAnalysis:"Maliyet analizi",showReport:"Raporu göster",allVehicles:"Tüm araçları göster",allTasks:"Tüm görevleri göster",newOrder:"Yeni iş",calendar:"Takvim",driverManage:"Sürücüleri yönet",documents:"Belgeler",logs:"Kayıtları göster",deploy:"Yayınla",systemLogs:"Sistem kayıtları",availability:"Kullanılabilirlik",utilization:"Kullanım",costPerKm:"Km başı maliyet",apiStatus:"API durumu",database:"Veritabanı",server:"Sunucu",backup:"Yedekleme",healthy:"Sağlıklı",stable:"Stabil çalışıyor",allSystemsActive:"Tüm sistemler aktif",today2:"Bugün",tomorrow:"Yarın",monthCurrent:"Bu ay",activeVehicles:"Aktif araçlar",inMaintenance:"Bakımda",outOfService:"Hizmet dışı",quickAccess:"Hızlı erişim",systemStatus:"Sistem durumu",todaysTasks:"Bugünkü görevler",overviewFleet:"Filo özeti",currentKpis:"Güncel göstergeler",focusDriver:"Odak: çıkış & güvenlik",focusWorkshop:"Odak: iş & onarım",focusFleet:"Odak: araçlar & durum",focusBoss:"Odak: göstergeler & analizler",focusDev:"Odak: sistem & izleme",perfectTranslationNote:"Dil değiştirildi. Yeni arayüz metinleri çevrildi; canlı kullanım için ana dil kontrolü önerilir."},
 pl:{driver:"Kierowca",workshop:"Warsztat",fleet:"Flota",boss:"Zarząd",developer:"Deweloper",settings:"Ustawienia",logout:"Wyloguj",system:"System",monitoring:"Monitoring",reports:"Raporty",costAnalysis:"Analiza kosztów",showReport:"Pokaż raport",allVehicles:"Pokaż wszystkie pojazdy",allTasks:"Pokaż wszystkie zadania",newOrder:"Nowe zlecenie",calendar:"Kalendarz",driverManage:"Zarządzaj kierowcami",documents:"Dokumenty",logs:"Pokaż logi",deploy:"Wdrożenie",systemLogs:"Logi systemowe",availability:"Dostępność",utilization:"Wykorzystanie",costPerKm:"Koszt / km",apiStatus:"Status API",database:"Baza danych",server:"Serwer",backup:"Kopia zapasowa",healthy:"Zdrowy",stable:"Działa stabilnie",allSystemsActive:"Wszystkie systemy aktywne",today2:"Dzisiaj",tomorrow:"Jutro",monthCurrent:"Ten miesiąc",activeVehicles:"Aktywne pojazdy",inMaintenance:"W serwisie",outOfService:"Poza eksploatacją",quickAccess:"Szybki dostęp",systemStatus:"Status systemu",todaysTasks:"Dzisiejsze zadania",overviewFleet:"Przegląd floty",currentKpis:"Aktualne KPI",focusDriver:"Fokus: wyjazd i bezpieczeństwo",focusWorkshop:"Fokus: prace i naprawy",focusFleet:"Fokus: pojazdy i status",focusBoss:"Fokus: wskaźniki i analizy",focusDev:"Fokus: system i monitoring",perfectTranslationNote:"Język zmieniony. Nowe teksty interfejsu są przetłumaczone; wersję produkcyjną powinien sprawdzić native speaker."},
 ro:{driver:"Șofer",workshop:"Atelier",fleet:"Flotă",boss:"Management",developer:"Dezvoltator",settings:"Setări",logout:"Deconectare",system:"Sistem",monitoring:"Monitorizare",reports:"Rapoarte",costAnalysis:"Analiză costuri",showReport:"Afișează raport",allVehicles:"Afișează toate vehiculele",allTasks:"Afișează toate sarcinile",newOrder:"Comandă nouă",calendar:"Calendar",driverManage:"Gestionare șoferi",documents:"Documente",logs:"Afișează jurnale",deploy:"Deploy",systemLogs:"Jurnale sistem",availability:"Disponibilitate",utilization:"Utilizare",costPerKm:"Cost / km",apiStatus:"Status API",database:"Bază de date",server:"Server",backup:"Backup",healthy:"Sănătos",stable:"Rulează stabil",allSystemsActive:"Toate sistemele active",today2:"Astăzi",tomorrow:"Mâine",monthCurrent:"Luna curentă",activeVehicles:"Vehicule active",inMaintenance:"În întreținere",outOfService:"Scos din funcțiune",quickAccess:"Acces rapid",systemStatus:"Status sistem",todaysTasks:"Sarcinile de azi",overviewFleet:"Prezentare flotă",currentKpis:"Indicatori actuali",focusDriver:"Focus: plecare și siguranță",focusWorkshop:"Focus: lucrări și reparații",focusFleet:"Focus: vehicule și status",focusBoss:"Focus: indicatori și analize",focusDev:"Focus: sistem și monitorizare",perfectTranslationNote:"Limba a fost schimbată. Textele noi sunt traduse; pentru producție este recomandată verificarea de către un vorbitor nativ."},
 uk:{driver:"Водій",workshop:"Майстерня",fleet:"Автопарк",boss:"Керівництво",developer:"Розробник",settings:"Налаштування",logout:"Вийти",system:"Система",monitoring:"Моніторинг",reports:"Звіти",costAnalysis:"Аналіз витрат",showReport:"Показати звіт",allVehicles:"Показати всі авто",allTasks:"Показати всі завдання",newOrder:"Нове завдання",calendar:"Календар",driverManage:"Керувати водіями",documents:"Документи",logs:"Показати логи",deploy:"Розгортання",systemLogs:"Системні логи",availability:"Доступність",utilization:"Завантаження",costPerKm:"Вартість / км",apiStatus:"Статус API",database:"База даних",server:"Сервер",backup:"Резервна копія",healthy:"Справно",stable:"Працює стабільно",allSystemsActive:"Усі системи активні",today2:"Сьогодні",tomorrow:"Завтра",monthCurrent:"Цей місяць",activeVehicles:"Активні авто",inMaintenance:"На обслуговуванні",outOfService:"Не працює",quickAccess:"Швидкий доступ",systemStatus:"Стан системи",todaysTasks:"Завдання на сьогодні",overviewFleet:"Огляд автопарку",currentKpis:"Поточні KPI",focusDriver:"Фокус: виїзд і безпека",focusWorkshop:"Фокус: роботи й ремонт",focusFleet:"Фокус: авто і статус",focusBoss:"Фокус: показники й аналіз",focusDev:"Фокус: система й моніторинг",perfectTranslationNote:"Мову змінено. Нові тексти інтерфейсу перекладені; для продуктивного запуску бажана перевірка носієм мови."},
 ru:{driver:"Водитель",workshop:"Мастерская",fleet:"Автопарк",boss:"Руководство",developer:"Разработчик",settings:"Настройки",logout:"Выйти",system:"Система",monitoring:"Мониторинг",reports:"Отчеты",costAnalysis:"Анализ затрат",showReport:"Показать отчет",allVehicles:"Показать все ТС",allTasks:"Показать все задачи",newOrder:"Новая задача",calendar:"Календарь",driverManage:"Управлять водителями",documents:"Документы",logs:"Показать логи",deploy:"Деплой",systemLogs:"Системные логи",availability:"Доступность",utilization:"Загрузка",costPerKm:"Стоимость / км",apiStatus:"Статус API",database:"База данных",server:"Сервер",backup:"Резервная копия",healthy:"Исправно",stable:"Работает стабильно",allSystemsActive:"Все системы активны",today2:"Сегодня",tomorrow:"Завтра",monthCurrent:"Этот месяц",activeVehicles:"Активные ТС",inMaintenance:"На обслуживании",outOfService:"Не в работе",quickAccess:"Быстрый доступ",systemStatus:"Статус системы",todaysTasks:"Задачи на сегодня",overviewFleet:"Обзор автопарка",currentKpis:"Текущие KPI",focusDriver:"Фокус: выезд и безопасность",focusWorkshop:"Фокус: работы и ремонт",focusFleet:"Фокус: ТС и статус",focusBoss:"Фокус: показатели и анализ",focusDev:"Фокус: система и мониторинг",perfectTranslationNote:"Язык изменен. Новые тексты интерфейса переведены; для продакшена рекомендуется проверка носителем языка."},
 ar:{driver:"السائق",workshop:"الورشة",fleet:"الأسطول",boss:"الإدارة",developer:"المطوّر",settings:"الإعدادات",logout:"تسجيل الخروج",system:"النظام",monitoring:"المراقبة",reports:"التقارير",costAnalysis:"تحليل التكاليف",showReport:"عرض التقرير",allVehicles:"عرض كل المركبات",allTasks:"عرض كل المهام",newOrder:"أمر جديد",calendar:"التقويم",driverManage:"إدارة السائقين",documents:"المستندات",logs:"عرض السجلات",deploy:"النشر",systemLogs:"سجلات النظام",availability:"التوفر",utilization:"الاستخدام",costPerKm:"التكلفة / كم",apiStatus:"حالة API",database:"قاعدة البيانات",server:"الخادم",backup:"النسخ الاحتياطي",healthy:"سليم",stable:"يعمل بثبات",allSystemsActive:"كل الأنظمة نشطة",today2:"اليوم",tomorrow:"غدًا",monthCurrent:"هذا الشهر",activeVehicles:"مركبات نشطة",inMaintenance:"في الصيانة",outOfService:"خارج الخدمة",quickAccess:"وصول سريع",systemStatus:"حالة النظام",todaysTasks:"مهام اليوم",overviewFleet:"نظرة عامة على الأسطول",currentKpis:"المؤشرات الحالية",focusDriver:"التركيز: الانطلاق والسلامة",focusWorkshop:"التركيز: الأعمال والإصلاحات",focusFleet:"التركيز: المركبات والحالة",focusBoss:"التركيز: المؤشرات والتحليلات",focusDev:"التركيز: النظام والمراقبة",perfectTranslationNote:"تم تغيير اللغة. تمت ترجمة النصوص الجديدة؛ يُنصح بمراجعة متحدث أصلي قبل التشغيل الفعلي."}
};
function rt(k){var lang=S.lang||"de";return (ROLE_LABELS[lang]&&ROLE_LABELS[lang][k])||(ROLE_LABELS.de&&ROLE_LABELS.de[k])||tt(k)}

function currentVehicle(){if(!S.user)return null;var list=assignedVehicles();var found=S.vehicles.find(function(v){return v.id===S.activeVehicle});if(found&&(admin()||work()||found.assigned===S.user.id||!found.assigned))return found;if(list[0]){S.activeVehicle=list[0].id;return list[0]}return null}
function daysUntil(date){if(!date)return null;var d=new Date(date);if(isNaN(d.getTime()))return null;var today=new Date();today.setHours(0,0,0,0);return Math.ceil((d-today)/86400000)}
function todayCheckDone(){var today=new Date().toLocaleDateString();return S.inspections.some(function(i){return i.driver===S.user.id&&i.date.indexOf(today)>=0})}
function notificationItems(){var items=[];var v=currentVehicle();if(S.user&&S.user.role==="driver"&&!todayCheckDone())items.push({text:tt("missingCheck")});if(v){[["HU/TÜV",v.hu],["SP",v.sp],[t("tacho"),v.tacho]].forEach(function(x){var days=daysUntil(x[1]);if(days!==null&&days<60)items.push({text:x[0]+": "+(days<0?t("expired"):days+" "+t("daysLeft"))})})}S.damages.filter(function(d){return d.status!=="done"&&(admin()||work()||d.driver===S.user.id)}).forEach(function(d){items.push({text:tt("damageOpen")+": "+(d.vehicle||"-")+" "+(d.position||"")})});if(admin()){S.vehicles.forEach(function(vv){[["HU/TÜV",vv.hu],["SP",vv.sp],[t("tacho"),vv.tacho]].forEach(function(x){var days=daysUntil(x[1]);if(days!==null&&days<60)items.push({text:(vv.name||vv.plate)+" · "+x[0]+": "+(days<0?t("expired"):days+" "+t("daysLeft"))})})})}var lic=S.user?driverLicenseFor(S.user.id):null;if(lic){var ld=daysUntil(lic.date);if(ld!==null&&ld<60)items.push({text:tt("licenseCheck")+": "+(ld<0?t("expired"):ld+" "+t("daysLeft"))})}S.maintenance.filter(function(m){return m.status!=="done"}).forEach(function(m){var md=daysUntil(m.date);if(md!==null&&md<60&&(admin()||work()||(currentVehicle()&&currentVehicle().id===m.vehicle)))items.push({text:tt("maintenancePlanner")+": "+vehicleName(m.vehicle)+" · "+m.type+" · "+(md<0?t("expired"):md+" "+t("daysLeft"))})});return items}
function vehicleChoiceHtml(){var list=driverSelectableVehicles();if(!list.length)return '<div class="warn">'+tt("noVehiclesCreated")+'</div>';return '<select id="myVehicleSelect">'+list.map(function(v){return '<option value="'+v.id+'" '+(S.activeVehicle===v.id?'selected':'')+'>'+v.name+' · '+v.plate+'</option>'}).join("")+'</select><button onclick="saveMyVehicleChoice()">'+tt("saveVehicleChoice")+'</button>'}
function saveMyVehicleChoice(){var el=document.getElementById("myVehicleSelect");if(!el)return;var id=Number(el.value);S.activeVehicle=id;var v=S.vehicles.find(function(x){return x.id===id});if(v&&S.user&&S.user.role==="driver"){v.assigned=S.user.id;S.vehicles=S.vehicles.map(function(x){return x.id===id?v:x});saveAll()}alert(tt("vehicleSaved"));render()}


function driverLicenseFor(id){return S.licenses.find(function(x){return x.driver===id})}
function saveLicense(){var driverId=admin()?Number(document.getElementById("licDriver").value):S.user.id;var date=document.getElementById("licDate").value;if(!date){alert(t("required"));return}var found=driverLicenseFor(driverId);if(found){found.date=date}else{S.licenses.push({id:Date.now(),driver:driverId,date:date})}saveAll();alert(tt("saved"));render()}
function vehicleName(id){var v=S.vehicles.find(function(x){return x.id===Number(id)});return v?(v.name+" · "+v.plate):"-"}
function deadlineBadge(date){var days=daysUntil(date);if(days===null)return "-";var c=days<0?"red":days<30?"orange":days<60?"yellow":"green";var txt=days<0?t("expired"):days+" "+t("daysLeft");return '<span class="tag '+c+'">'+txt+'</span>'}
function addMaintenance(){var v=Number(document.getElementById("mVehicle").value),type=document.getElementById("mType").value,date=document.getElementById("mDate").value,note=document.getElementById("mNote").value;if(!v||!type||!date){alert(t("required"));return}S.maintenance.unshift({id:Date.now(),vehicle:v,type:type,date:date,note:note,status:"open"});saveAll();render()}
function doneMaintenance(id){S.maintenance=S.maintenance.map(function(m){return m.id===id?Object.assign({},m,{status:"done"}):m});saveAll();render()}
function addCost(){var v=Number(document.getElementById("cVehicle").value),cat=document.getElementById("cCat").value,amount=Number(document.getElementById("cAmount").value),note=document.getElementById("cNote").value;if(!v||!cat||!amount){alert(t("required"));return}S.costs.unshift({id:Date.now(),vehicle:v,category:cat,amount:amount,note:note,date:new Date().toLocaleDateString()});saveAll();render()}
function addDocument(){var v=Number(document.getElementById("docVehicle").value),name=document.getElementById("docName").value,type=document.getElementById("docType").value,file=document.getElementById("docFile");var fname=file&&file.files&&file.files[0]?file.files[0].name:"";if(!v||!name){alert(t("required"));return}S.docs.unshift({id:Date.now(),vehicle:v,name:name,type:type,file:fname,date:new Date().toLocaleDateString()});saveAll();render()}
function criticalIndexes(){var labels=CHECKS[S.lang]||CHECKS.de;var words=["brems","brake","lenk","steer","reifen","tire","licht","light","beleuchtung"];var out=[];labels.forEach(function(l,i){var low=String(l).toLowerCase();if(words.some(function(w){return low.indexOf(w)>=0}))out.push(i)});return out}
function createCriticalDamage(record){var labels=CHECKS[S.lang]||CHECKS.de;var crit=criticalIndexes().filter(function(i){return S.comments[i]&&S.comments[i].trim()});if(!crit.length)return;var text=crit.map(function(i){return labels[i]+": "+S.comments[i]}).join(" | ");S.damages.unshift({id:Date.now(),driver:S.user.id,driverName:S.user.name,vehicle:record.vehicle,position:tt("criticalDefects"),description:text,photo:(record.photos||[]).join(", "),status:"open",critical:true})}
function bonusText(points){if(points>=300)return "300+ Bonus";if(points>=200)return "200+ Bonus";if(points>=100)return "100+ Bonus";return "-"}


function pointTotal(id){
 return (S.points||[]).filter(function(p){return Number(p.driver)===Number(id)}).reduce(function(a,p){return a+Number(p.value||0)},0);
}


function greetKey(){var h=new Date().getHours();return h<5?"night":h<11?"morning":h<18?"day":h<22?"evening":"night"}function greet(){return t(greetKey())+", "+S.user.name.split(" ")[0]+"!"}function icon(){var k=greetKey();return k==="evening"?"🌇":k==="night"?"🌙":"☀️"}
function setLang(v){
 S.lang=v;
 if(S.user){
   S.user.language=v;
   S.users=S.users.map(function(u){return u.id===S.user.id?S.user:u});
   saveAll();
 }
 render();
}
function setTheme(v){S.theme=v;render()}function togglePassword(){var el=document.getElementById('loginPass');if(el)el.type=el.type==='password'?'text':'password'}

function login(e){
 e.preventDefault();
 normalizePilotUsers();
 var n=(document.getElementById("loginName").value||"").trim().toLowerCase();
 var p=(document.getElementById("loginPass").value||"").trim();
 var u=S.users.find(function(x){
   return String(x.login||x.user||"").trim().toLowerCase()===n && String(x.password||x.pass||"").trim()===p;
 });
 if(!u){alert(t("loginFailed"));return}
 S.user=Object.assign({},u);
 S.lang=u.language||"de";
 S.tab="home";
 var av=S.vehicles.filter(function(v){return v.assigned===S.user.id});
 if(av[0])S.activeVehicle=av[0].id;
 render();
}

function logout(){
 S.user=null;
 S.tab="home";
 NAV_HISTORY=[];
 render();
}
function go(tab){if(S.tab&&S.tab!==tab)NAV_HISTORY.push(S.tab);S.tab=tab;render()}function base(){document.body.classList.toggle("dark",S.theme==="dark");document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="ar"?"rtl":"ltr"}
function topbar(){var count=notificationItems().length;return '<header class="top"><div class="topbar nohamb"><div></div><div class="brand">'+(LOGO?'<img src="'+LOGO+'">':'')+'<span>FLEET CONTROL</span></div><button class="bellBtn" onclick="go(\'notifications\')">🔔'+(count?'<span class="bellBadge">'+count+'</span>':'')+'</button></div></header>'}

function loginView(){
 return '<div class="loginPage lm-login">'+
 '<section class="lm-login-left">'+
 '<div class="lm-brand"><div class="lm-logo">F</div><div><h1>FLEET CONTROL</h1><p>Einfach. Sicher. Zuverlässig.</p></div></div>'+
 '<div class="lm-welcome"><h2>Willkommen zurück.</h2><p>Bitte melde dich an, um fortzufahren.</p></div>'+
 '<form onsubmit="login(event)" class="lm-login-form">'+
 '<label class="lm-field"><span>👤</span><input id="loginName" placeholder="'+t("username")+'"></label>'+
 '<label class="lm-field passwordField"><span>🔒</span><input id="loginPass" type="password" placeholder="'+t("password")+'"><button type="button" class="showPassBtn" onclick="togglePassword()">👁</button></label>'+
 '<button class="lm-primary" type="submit">↪ '+t("login")+'</button>'+
 '</form>'+
 '<div class="lm-role-title">Rollen im Pilotprojekt</div>'+
 '<div class="lm-role-grid">'+
 '<div class="lm-role">👤<b>Fahrer</b><small>Abfahrt & Kontrolle</small></div>'+
 '<div class="lm-role">🔧<b>Werkstatt</b><small>Reparatur & Wartung</small></div>'+
 '<div class="lm-role">🚛<b>Fuhrpark</b><small>Fahrzeuge & Status</small></div>'+
 '<div class="lm-role">📊<b>Chef</b><small>Kennzahlen & Boni</small></div>'+
 '<div class="lm-role">⌘<b>Entwickler</b><small>System & Daten</small></div>'+
 '</div>'+
 '<div class="lm-footer">🌐 '+(S.lang||"de").toUpperCase()+' · Datenschutz · Hilfe</div>'+
 '</section>'+
 '<section class="lm-login-right">'+
 '<div class="lm-hero-card"><h2>Ihre Flotte. Ihre Kontrolle.</h2><p>Behalte Fahrzeuge, Fahrer, Wartungen, Schäden und Kosten jederzeit im Blick.</p><div class="lm-benefits"><span>🛡 Sicher</span><span>☁ Cloud-ready</span><span>📱 Mobil</span><span>⚡ Schnell</span></div><small>Version 17.8 · Lavender Mist</small></div>'+
 '</section>'+
 '</div>'
}



function shell(content){
 var nav;
 if(dev()){
   nav=[["home","⌂",t("home")],["fleetlive","▦",rt("system")],["notifications","◷",rt("monitoring")],["more","☰",t("more")]];
 }else if(S.user&&S.user.role==="workshop"){
   nav=[["home","⌂",t("home")],["maintenance","🔧",tt("maintenancePlanner")],["report","⚠",t("report")],["more","☰",t("more")]];
 }else if(S.user&&S.user.role==="fleet"){
   nav=[["home","⌂",t("home")],["vehicles","🚚",t("vehicles")],["fleetlive","▦",tt("fleetLive")],["more","☰",t("more")]];
 }else if(S.user&&S.user.role==="boss"){
   nav=[["home","⌂",t("home")],["ranking","▥",rt("reports")],["costs","◔",rt("costAnalysis")],["more","☰",t("more")]];
 }else{
   nav=[["home","⌂",t("home")],["vehicles","🚚",t("vehicles")],["notifications","☑",t("tasks")||tt("notifications")],["more","☰",t("more")]];
 }
 return topbar()+'<main class="app ziel-app">'+(S.tab!=="home"?'<button class="secondary backBtn" onclick="back()">← '+tt("back")+'</button>':'')+content+'</main><nav class="nav ziel-nav" style="grid-template-columns:repeat('+nav.length+',1fr)">'+nav.map(function(n){return '<button class="'+(S.tab===n[0]?'active':'')+'" onclick="go(\''+n[0]+'\')"><span class="navIcon">'+n[1]+'</span>'+n[2]+'</button>'}).join("")+'</nav>'
}




function roleHeader(icon,label,focus){return '<div class="rolePageTitle"><span class="roleIcon">'+icon+'</span><div><h1>'+label+'</h1><p>'+focus+'</p></div></div>'}
function miniSpark(color){return '<svg class="spark" viewBox="0 0 120 34" aria-hidden="true"><polyline points="4,26 22,20 38,22 55,13 74,17 92,9 116,14" fill="none" stroke="'+color+'" stroke-width="3" stroke-linecap="round"/></svg>'}
function statusDot(cls){return '<span class="statusDot '+cls+'"></span>'}
function roleCard(icon,title,sub,badge,goTo){var click=goTo?(" onclick=\"go('"+goTo+"')\""):"";return '<div class="roleCard"'+click+'><div class="roleCardIcon">'+icon+'</div><div><b>'+title+'</b><small>'+sub+'</small></div>'+(badge?'<span class="pill">'+badge+'</span>':'<span class="chev">›</span>')+'</div>'}
function statCard(icon,title,value,goTo,cls){var click=goTo?(" onclick=\"go('"+goTo+"')\""):"";return '<div class="statCard '+(cls||'')+'"'+click+'><div class="statIcon">'+icon+'</div><div><small>'+title+'</small><b>'+value+'</b></div><span class="chev">›</span></div>'}
function activeComboHtml(){
 var v=currentVehicle();
 var list=assignedVehicles();
 if(!v&&list[0])v=list[0];
 var trailer=(S.vehicles||[]).find(function(x){return x.type==="trailer"&&(x.assigned===(S.user&&S.user.id)||admin())});
 return '<div class="comboBox">'+
   '<div class="truckThumb">🚛</div><div><b>'+(v?v.name:"MAN TGX 18.480")+'</b><small>'+(v?v.plate:"DU-MH-123")+'</small></div>'+
   '<div class="comboStatus">'+statusDot("ok")+' Aktiv</div>'+
   (trailer?'<div class="truckThumb trailer">▰</div><div><b>'+trailer.name+'</b><small>'+trailer.plate+'</small></div>':'<div class="truckThumb trailer">▰</div><div><b>KRONE Mega Liner</b><small>DU-AH-456</small></div>')+
 '</div>'
}
function settingsButton(){return "<button class='settingsBtn' onclick=\"go('more')\">⚙</button>"}




function home(){
 if(dev())return developerHome();
 if(S.user&&S.user.role==="workshop")return workshopHome();
 if(S.user&&S.user.role==="fleet")return chefHome();
 if(S.user&&S.user.role==="boss")return chefHome();
 if(S.user&&S.user.role==="admin")return chefHome();
 if(S.user&&S.user.role==="driver")return driverHome();
 if(isWorkshopRole()&&!isBossRole()&&!isFleetRole())return workshopHome();
 if(isFleetRole()&&!isBossRole())return chefHome();
 if(isBossRole())return chefHome();
 return driverHome();
}


function driverHome(){
 var last=S.inspections.filter(function(i){return i.driver===S.user.id}).slice(-1)[0];
 var open=S.damages.filter(function(d){return d.status!=="done"&&d.driver===S.user.id}).length;
 return shell(roleHeader("👤",rt("driver"),rt("focusDriver"))+
 '<section class="rolePhone driverPhone"><div class="phoneGreeting"><span>'+greet().replace(",",",")+'</span>'+settingsButton()+'</div>'+
 '<h2>'+S.user.name.split(" ")[0]+' 👋</h2>'+
 '<p class="miniLabel">'+tt("chooseMyVehicle").toUpperCase()+'</p>'+activeComboHtml()+
 '<button class="mainAction" onclick="go(\'check\')"><span class="mainIcon">☑</span><span>'+t("departureCheck")+'</span><span class="chev">›</span></button>'+
 '<section class="todayList"><p class="miniLabel">'+rt("today2").toUpperCase()+'</p>'+
 '<div onclick="go(\'report\')">'+statusDot(open?"bad":"ok")+' '+(open?open+" "+t("openDamages"):tt("noNotifications").replace("Keine ","Keine offenen "))+'<span>›</span></div>'+
 '<div onclick="go(\'maintenance\')">'+statusDot("warn")+' '+tt("maintenancePlanner")+' in 30 Tagen<span>›</span></div>'+
 '<div onclick="go(\'points\')">☆ '+pointTotal(S.user.id)+' '+t("points")+'<span>›</span></div>'+
 '</section></section>')
}



function driverOnlineState(d){
 return todayCheckDoneFor(d.id)?'<span class="pill ok">Kontrolle erledigt</span>':'<span class="pill warn">Kontrolle offen</span>';
}
function todayCheckDoneFor(id){
 var today=new Date().toLocaleDateString();
 return (S.inspections||[]).some(function(i){return i.driver===id&&String(i.date||"").indexOf(today)>=0});
}
function driverLastCheck(id){var list=(S.inspections||[]).filter(function(i){return i.driver===id});return list.length?list[list.length-1].date:"-"}
function licenseText(id){var lic=(S.licenses||[]).find(function(x){return x.driver===id});return lic?lic.date:"nicht hinterlegt"}
function costSum(){return (S.costs||[]).reduce(function(a,c){return a+Number(c.amount||0)},0)}
function damageCostEstimate(){return (S.damages||[]).reduce(function(a,d){return a+(d.estimate?Number(d.estimate):150)},0)}
function chefFullOverview(){
 var drivers=allDrivers();
 var driverRows=drivers.map(function(d){var dmg=(S.damages||[]).filter(function(x){return x.driver===d.id}).length;return '<div class="row chefRow"><span><b>'+d.name+'</b><br><small class="muted">Login: '+(d.login||"-")+' · Rolle: '+d.role+((d.extraRoles&&d.extraRoles.length)?' + '+d.extraRoles.join(", "):'')+'<br>Letzte Abfahrtskontrolle: '+driverLastCheck(d.id)+' · Führerschein: '+licenseText(d.id)+' · Schäden: '+dmg+'</small></span>'+driverOnlineState(d)+'</div>'}).join("");
 var vehicleRows=(S.vehicles||[]).map(function(v){var u=(S.users||[]).find(function(x){return x.id===v.assigned});return '<div class="row chefRow"><span><b>'+v.name+' · '+v.plate+'</b><br><small class="muted">Fahrer: '+(u?u.name:"nicht zugewiesen")+' · HU/TÜV: '+(v.hu||"-")+' · SP: '+(v.sp||"-")+' · '+t("tacho")+': '+(v.tacho||"-")+'</small></span><span>'+deadlineBadge(v.hu)+' '+deadlineBadge(v.sp)+' '+deadlineBadge(v.tacho)+'</span></div>'}).join("");
 var damageRows=(S.damages||[]).map(function(d){var u=(S.users||[]).find(function(x){return x.id===d.driver});return '<div class="row chefRow"><span><b>'+(d.vehicle||"-")+'</b><br><small class="muted">Fahrer: '+(u?u.name:"-")+' · '+(d.position||"")+' · '+(d.description||"")+' · Status: '+statusText(d.status)+'</small></span><span>'+((d.photo||"")?'📸':'')+'</span></div>'}).join("");
 var docRows=(S.docs||[]).map(function(d){return '<div class="row chefRow"><span><b>'+d.name+'</b><br><small class="muted">'+vehicleName(d.vehicle)+' · '+(d.type||"Dokument")+' · '+(d.file||"")+'</small></span><span>📄</span></div>'}).join("");
 return '<section class="chefFullGrid">'+
 '<div class="kpiCard"><span>Fahrer gesamt</span><b>'+drivers.length+'</b>'+miniSpark("#B9BDD8")+'</div>'+
 '<div class="kpiCard"><span>Fahrzeuge gesamt</span><b>'+(S.vehicles||[]).length+'</b>'+miniSpark("#A7C5AE")+'</div>'+
 '<div class="kpiCard"><span>Offene Schäden</span><b>'+(S.damages||[]).filter(function(d){return d.status!=="done"}).length+'</b>'+miniSpark("#D3A8A8")+'</div>'+
 '<div class="kpiCard"><span>Kosten gesamt</span><b>'+costSum().toFixed(2)+' €</b>'+miniSpark("#AFC1D4")+'</div>'+
 '<div class="kpiCard"><span>Schadenssumme kalkuliert</span><b>'+damageCostEstimate().toFixed(2)+' €</b>'+miniSpark("#D8C8A7")+'</div></section>'+
 '<section class="card"><h2>Alle Fahrer / Status & Abfahrtskontrolle</h2>'+(driverRows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+
 '<section class="card"><h2>Alle Fahrzeuge / HU / TÜV / SP</h2>'+(vehicleRows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+
 '<section class="card"><h2>Alle Schäden der Fahrzeuge</h2>'+(damageRows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+
 '<section class="card"><h2>Alle Dokumente</h2>'+(docRows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+
 '<section class="card"><h2>Führerscheine der Fahrer</h2>'+drivers.map(function(d){return '<div class="row chefRow"><span><b>'+d.name+'</b><br><small class="muted">Führerschein gültig bis: '+licenseText(d.id)+'</small></span></div>'}).join("")+'</section>';
}

function chefHome(){
 var isFleet=S.user&&S.user.role==="fleet";
 var open=S.damages.filter(function(d){return d.status!=="done"}).length;
 if(isFleet){
   return shell(roleHeader("🚚",rt("fleet"),rt("focusFleet"))+
   '<section class="rolePhone"><div class="phoneGreeting"><span>Hallo,</span>'+settingsButton()+'</div><h2>'+S.user.name+' 🏢</h2>'+
   '<p class="miniLabel">'+rt("overviewFleet").toUpperCase()+' <span class="pill">'+S.vehicles.length+' '+t("vehicles")+'</span></p>'+
   statCard("🚚",rt("activeVehicles"),String(S.vehicles.length||32),"fleetlive","ok")+
   statCard("🔧",rt("inMaintenance"),String(S.maintenance.length||6),"maintenance","warn")+
   statCard("⛔",rt("outOfService"),String(open||4),"damageSummary","bad")+
   '<button class="mainAction small" onclick="go(\'fleetlive\')">'+rt("allVehicles")+' <span>›</span></button>'+
   '<p class="miniLabel">'+rt("quickAccess").toUpperCase()+'</p><div class="quickGrid"><button onclick="go(\'vehicles\')">👤<br>'+rt("driverManage")+'</button><button onclick="go(\'documents\')">📄<br>'+rt("documents")+'</button></div></section>')
 }
 return shell(roleHeader("📊",rt("boss"),rt("focusBoss"))+
 '<section class="rolePhone"><div class="phoneGreeting"><span>'+greet()+'</span>'+settingsButton()+'</div><h2>'+S.user.name.split(" ")[0]+'</h2>'+
 '<p class="miniLabel">'+rt("currentKpis").toUpperCase()+' <span class="pill">'+rt("monthCurrent")+'</span></p>'+
 '<div class="kpiCard"><span>'+rt("availability")+'</span><b>98 %</b>'+miniSpark("#B9BDD8")+'</div>'+
 '<div class="kpiCard"><span>'+rt("utilization")+'</span><b>85 %</b>'+miniSpark("#A7C5AE")+'</div>'+
 '<div class="kpiCard"><span>'+rt("costPerKm")+'</span><b>0,98 €</b>'+miniSpark("#AFC1D4")+'</div>'+
 '<div class="kpiCard"><span>'+t("openDamages")+'</span><b>'+open+'</b>'+miniSpark("#D3A8A8")+'</div>'+
 '<button class="mainAction small" onclick="go(\'ranking\')">'+rt("showReport")+' <span>›</span></button>'+
 '<p class="miniLabel">'+rt("quickAccess").toUpperCase()+'</p><div class="quickGrid"><button onclick="go(\'damageSummary\')">▥<br>'+rt("reports")+'</button><button onclick="go(\'costs\')">◔<br>'+rt("costAnalysis")+'</button></div></section>'+chefFullOverview())
}


function workshopHome(){
 var open=S.damages.filter(function(d){return d.status!=="done"}).length;
 var tasks=S.maintenance.filter(function(m){return m.status!=="done"}).slice(0,3);
 var html=roleHeader("🔧",rt("workshop"),rt("focusWorkshop"))+
 '<section class="rolePhone"><div class="phoneGreeting"><span>Hallo,</span>'+settingsButton()+'</div><h2>'+S.user.name+' 🔧</h2>'+
 '<p class="miniLabel">'+rt("todaysTasks").toUpperCase()+' <span class="pill">'+(open+tasks.length)+' offen</span></p>'+
 roleCard("🔧","Wartung fällig","MAN TGX 18.480","Heute","maintenance")+
 roleCard("◎","Reifenprüfung","KRONE Mega Liner","Heute","maintenance")+
 roleCard("◎","Bremsenprüfung","MAN TGX 18.440","Morgen","maintenance")+
 '<button class="mainAction small" onclick="go(\'maintenance\')">'+rt("allTasks")+' <span>›</span></button>'+
 '<p class="miniLabel">'+rt("quickAccess").toUpperCase()+'</p><div class="quickGrid">'+
 '<button onclick="go(\'report\')">＋<br>'+rt("newOrder")+'</button><button onclick="go(\'maintenance\')">▣<br>'+rt("calendar")+'</button></div></section>';
 return shell(html)
}

function vehicles(){var can=admin()||work();var list=assignedVehicles();return shell('<h1 class="sectionTitle">'+t("vehiclesTitle")+'</h1>'+(can?vehicleForm():"")+(list.map(function(v){return '<div class="card"><h2>'+v.name+'</h2><p>'+v.plate+' · '+t(v.type)+'</p><p>HU/TÜV: '+(v.hu||"-")+' · SP: '+(v.sp||"-")+' · '+t("tacho")+': '+(v.tacho||"-")+'</p>'+(can?'<button class="danger" onclick="removeVehicle('+v.id+')">'+t("delete")+'</button>':"")+'</div>'}).join("")||'<div class="warn">'+t("notAssigned")+'</div>'))}
function vehicleForm(){var drivers=allDrivers();return '<section class="card"><h2>'+t("addVehicle")+'</h2><input id="vName" placeholder="'+t("name")+'"><input id="vPlate" placeholder="'+t("plate")+'"><select id="vType"><option value="vehicle">'+t("vehicle")+'</option><option value="trailer">'+t("trailer")+'</option></select><select id="vAssigned"><option value="">'+t("assigned")+'</option>'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select><label>'+t("hu")+'<input id="vHu" type="date"></label><label>'+t("sp")+'<input id="vSp" type="date"></label><label>'+t("tacho")+'<input id="vTacho" type="date"></label><button onclick="addVehicle()">'+t("save")+'</button></section>'}
function addVehicle(){var n=document.getElementById("vName").value,p=document.getElementById("vPlate").value;if(!n||!p){alert(t("required"));return}S.vehicles.push({id:Date.now(),name:n,plate:p,type:document.getElementById("vType").value,assigned:Number(document.getElementById("vAssigned").value)||"",hu:document.getElementById("vHu").value,sp:document.getElementById("vSp").value,tacho:document.getElementById("vTacho").value});saveAll();render()}function removeVehicle(id){S.vehicles=S.vehicles.filter(function(v){return v.id!==id});saveAll();render()}

function check(){
 ensurePilotVehicle();
 var av=(S.user&&S.user.role==="driver")?driverSelectableVehicles():assignedVehicles();
 if(!av.length)av=S.vehicles||[];
 var labels=CHECKS[S.lang]||CHECKS.de;
 var options=av.map(function(v){return '<option value="'+v.id+'" '+(S.activeVehicle===v.id?'selected':'')+'>'+v.name+' · '+v.plate+'</option>'}).join("");
 return shell('<h1 class="sectionTitle">'+t("departureCheck")+'</h1>'+
 '<section class="card warn"><b>'+t("mustCheck")+'</b><p>'+t("laborNotice")+'</p></section>'+
 '<section class="card"><label>'+t("vehicle")+'<select id="checkVehicle">'+options+'</select></label>'+
 '<p class="muted">'+tt("checkboxRequired")+'</p></section>'+
 '<section class="card">'+labels.map(function(x,i){return '<label class="checkrow"><input type="checkbox" id="chk'+i+'" '+(S.checks[i]?'checked':'')+' onchange="S.checks['+i+']=this.checked"> <span>'+x+'</span></label><textarea id="cmt'+i+'" placeholder="'+tt("commentOptional")+'" oninput="S.comments['+i+']=this.value">'+(S.comments[i]||'')+'</textarea>'}).join("")+'</section>'+
 '<section class="card"><h2>'+t("damagePhotos")+'</h2><p class="muted">'+tt("damagePhotoHint")+'</p><input id="damagePhotos" type="file" accept="image/*" multiple></section>'+
 '<section class="card"><h2>'+t("signature")+'</h2><canvas id="sig" width="600" height="240"></canvas><button class="secondary" onclick="clearSig()">'+t("clear")+'</button></section>'+
 '<button class="lm-primary primary" onclick="completeCheck('+labels.length+')">'+t("complete")+'</button>')
}

function setDamagePhotos(files){S.damagePhotos=[];for(var i=0;i<files.length;i++){S.damagePhotos.push(files[i].name)}render()}


function initSig(){
 var c=document.getElementById("sig");
 if(!c)return;
 var ctx=c.getContext("2d");
 ctx.lineWidth=3;ctx.lineCap="round";ctx.strokeStyle="#111";
 var drawing=false,last=null;
 function pos(e){var r=c.getBoundingClientRect();var p=e.touches&&e.touches[0]?e.touches[0]:e;return {x:(p.clientX-r.left)*(c.width/r.width),y:(p.clientY-r.top)*(c.height/r.height)}}
 function start(e){drawing=true;last=pos(e);if(e.preventDefault)e.preventDefault()}
 function move(e){if(!drawing)return;var p=pos(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;try{S.sig=c.toDataURL("image/png")}catch(err){};if(e.preventDefault)e.preventDefault()}
 function end(e){drawing=false;try{S.sig=c.toDataURL("image/png")}catch(err){};if(e&&e.preventDefault)e.preventDefault()}
 c.onmousedown=start;c.onmousemove=move;c.onmouseup=end;c.onmouseleave=end;c.ontouchstart=start;c.ontouchmove=move;c.ontouchend=end;
}




function clearSig(){var c=document.getElementById("sig");if(c){var ctx=c.getContext("2d");ctx.clearRect(0,0,c.width,c.height)}S.sig=""}







function inspectionPdfHtml(record){
 return '<html><head><title>Abfahrtskontrolle</title><style>body{font-family:Arial;padding:24px}h1{margin-bottom:4px}.ok{color:#15803d}.muted{color:#666}li{margin:6px 0}</style></head><body>'+
 '<h1>Abfahrtskontrolle</h1><p class="muted">'+(record.date||"")+'</p>'+
 '<p><b>Fahrer:</b> '+(record.driverName||"")+'</p><p><b>Fahrzeug:</b> '+(record.vehicle||"")+'</p>'+
 '<h2>Prüfpunkte</h2><ul>'+((record.checks||[]).map(function(c){return '<li><span class="ok">✓</span> '+c.label+(c.comment?' – '+c.comment:'')+'</li>'}).join(""))+'</ul>'+
 '<h2>Fotos</h2><p>'+((record.photos||[]).join(", ")||"Keine Fotos")+'</p>'+
 '<h2>Unterschrift</h2><p>'+(record.signature?"Digital vorhanden":"Nicht vorhanden")+'</p></body></html>';
}



function queueInspectionMail(record){
 S.mailQueue=S.mailQueue||[];
 var item={id:Date.now(),to:MAIL_TO,subject:"Abfahrtskontrolle "+(record.vehicle||"")+" "+(record.date||""),type:"inspection_pdf",inspectionId:record.id,status:"prepared_backend_required",pdfHtml:inspectionPdfHtml(record),note:"Automatischer Versand an hinterlegte E-Mail ist vorbereitet. Echter Versand benötigt Backend/Mailservice.",created:new Date().toLocaleString()};
 S.mailQueue.unshift(item);
 saveAll();
 return item;
}




function openPdf(record){
 var html='<html><head><title>Abfahrtskontrolle</title><style>body{font-family:Arial;padding:24px}h1{margin-bottom:4px}.row{margin:8px 0}.ok{color:#15803d}.muted{color:#666}</style></head><body>'+
 '<h1>Abfahrtskontrolle</h1>'+
 '<p class="muted">'+(record.date||"")+'</p>'+
 '<div class="row"><b>Fahrer:</b> '+(record.driverName||"")+'</div>'+
 '<div class="row"><b>Fahrzeug:</b> '+(record.vehicle||"")+'</div>'+
 '<h2>Prüfpunkte</h2>'+
 '<ul>'+((record.checks||[]).map(function(c){return '<li><span class="ok">✓</span> '+c.label+(c.comment?' – '+c.comment:'')+'</li>'}).join(""))+'</ul>'+
 '<h2>Fotos</h2><p>'+((record.photos||[]).join(", ")||"Keine Fotos")+'</p>'+
 '<p class="muted">PDF/Druck über Browserfunktion speichern.</p>'+
 '</body></html>';
 try{
   var w=window.open("", "_blank");
   if(w&&w.document){w.document.write(html);w.document.close();if(w.print)setTimeout(function(){w.print()},200)}
 }catch(e){console.log("PDF/Druck konnte nicht geöffnet werden",e)}
}




function completeCheck(n){
 var vehicleSelect=document.getElementById("checkVehicle");
 var vehicleId=vehicleSelect?Number(vehicleSelect.value):0;
 if(!vehicleId){alert(t("required"));return}
 for(var i=0;i<n;i++){var el=document.getElementById("chk"+i);var checked=el?el.checked:S.checks[i];S.checks[i]=!!checked;if(!checked){alert(tt("allChecksRequired"));return}}
 var v=(S.vehicles||[]).find(function(x){return x.id===vehicleId});
 S.activeVehicle=vehicleId;
 if(v&&S.user&&S.user.role==="driver"){v.assigned=S.user.id}
 var photos=document.getElementById("damagePhotos");
 var photoNames=photos&&photos.files?Array.from(photos.files).map(function(f){return f.name}):[];
 var sigCanvas=document.getElementById("sig");
 if(sigCanvas&&!S.sig){try{S.sig=sigCanvas.toDataURL("image/png")}catch(e){}}
 var labels=CHECKS[S.lang]||CHECKS.de;
 var record={id:Date.now(),driver:S.user.id,driverName:S.user.name,vehicleId:vehicleId,vehicle:v?(v.name+" "+v.plate):"",date:new Date().toLocaleString(),fixed:!!S.fixed,checks:labels.map(function(label,i){return {label:label,checked:!!S.checks[i],comment:S.comments[i]||""}}),photos:photoNames,signature:S.sig||""};
 S.inspections=S.inspections||[];
 S.inspections.push(record);
 createCriticalDamage(record);
 if(S.user)S.user.status="green";
 queueInspectionMail(record);
 saveAll();
 S.checks={};S.comments={};S.sig="";
 alert("Abfahrtskontrolle abgeschlossen. PDF wurde automatisch für den Versand an "+MAIL_TO+" vorbereitet.");
 S.tab="home";render();
}




function createPdf(r){var rows=r.items.map(function(i,n){return "<tr><td>"+(n+1)+"</td><td>"+(i.label||"")+"</td><td>OK</td><td>"+(i.comment||"")+"</td></tr>"}).join("");var photos=(r.photos||[]).map(function(p){return "<li>"+p+"</li>"}).join("");var sig=r.signature?'<img src="'+r.signature+'" style="max-width:300px;border:1px solid #999">':"";var doc="<html><head><title>PDF</title><style>body{font-family:Arial;padding:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:6px}</style></head><body><h1>"+t("appTitle")+"</h1><p>"+t("driverPdf")+": "+r.driverName+"</p><p>"+t("vehicle")+": "+r.vehicle+"</p><p>"+t("fixedTrain")+": "+r.fixed+"</p><p>"+t("date")+": "+r.date+"</p><p>"+t("mailTo")+": "+r.mail+"</p><table><tr><th>#</th><th>"+t("check")+"</th><th>"+t("status")+"</th><th>"+t("comment")+"</th></tr>"+rows+"</table><h2>"+t("damagePhotos")+"</h2><p>"+(r.damageDesc||"")+"</p><ul>"+photos+"</ul><h2>"+t("signature")+"</h2>"+sig+"</body></html>";var w=window.open("","_blank");if(!w){return}w.document.write(doc);w.document.close();try{w.print()}catch(e){}}

function report(){
 var vehicleOptions=(S.vehicles||[]).map(function(v){return '<option value="'+v.name+' '+v.plate+'">'+v.name+' · '+v.plate+'</option>'}).join("");
 var form='<section class="card"><h2>'+t("reportDamage")+'</h2><select id="dVehicle">'+vehicleOptions+'</select><input id="dPosition" placeholder="'+t("position")+'"><textarea id="dDesc" placeholder="'+t("description")+'"></textarea><input id="dPhoto" type="file" accept="image/*"><button onclick="saveDamage()">'+t("save")+'</button></section>';
 return shell((S.user&&S.user.role==="driver"?form:"")+damageList());
}



function aiDamageScoreByInput(pos,desc,photo){
 var text=((pos||"")+" "+(desc||"")+" "+(photo||"")).toLowerCase();
 if(text.indexOf("bremse")>=0||text.indexOf("lenkung")>=0)return -20;
 if(text.indexOf("reifen")>=0||text.indexOf("tire")>=0)return -10;
 if(text.indexOf("ladung")>=0||text.indexOf("sicherung")>=0)return -10;
 if(text.indexOf("spiegel")>=0||text.indexOf("licht")>=0||text.indexOf("lampe")>=0)return -5;
 if(text.indexOf("kritisch")>=0||text.indexOf("unfall")>=0)return -20;
 return 0;
}
function aiDamageClassByScore(points){
 if(points<=-20)return "Kritisch";
 if(points<=-10)return "Mittel";
 if(points<0)return "Leicht";
 return "Hinweis / keine Punkte";
}


function saveDamage(){
 var vehicle=(document.getElementById("dVehicle")&&document.getElementById("dVehicle").value)||"";
 var pos=(document.getElementById("dPosition")&&document.getElementById("dPosition").value)||"";
 var desc=(document.getElementById("dDesc")&&document.getElementById("dDesc").value)||"";
 var file=document.getElementById("dPhoto");
 var photo=file&&file.files&&file.files[0]?file.files[0].name:"";
 if(!vehicle||!pos||!desc){alert(t("required"));return}
 var recommended=aiDamageScoreByInput(pos,desc,photo);
 var damage={
   id:Date.now(),
   driver:S.user?S.user.id:null,
   driverName:S.user?S.user.name:"",
   vehicle:vehicle,
   position:pos,
   description:desc,
   photo:photo,
   status:"open",
   workshop:true,
   aiTrainingLinked:true,
   source:"driverReport",
   aiRecommendation:recommended,
   aiSeverity:aiDamageClassByScore(recommended),
   aiApprovalStatus:"pending",
   approvedBy:"",
   approvedAt:"",
   pointsApplied:false,
   created:new Date().toLocaleString()
 };
 S.damages=S.damages||[];
 S.damages.unshift(damage);
 S.aiTraining=S.aiTraining||[];
 S.aiTraining.unshift({
   id:damage.id,
   file:photo,
   damageClass:pos||"Schaden",
   severity:damage.aiSeverity,
   points:recommended,
   note:"Aus Fahrerschadensmeldung übernommen: "+desc,
   confirmedBy:"",
   linkedDamageId:damage.id,
   approvalStatus:"pending",
   date:new Date().toLocaleString()
 });
 saveAll();
 alert(tt("damagePendingApproval"));
 render();
}




function approveAiDamage(id){
 if(!canApproveAiDamage()){alert(tt("notAllowed"));return}
 var d=(S.damages||[]).find(function(x){return x.id===id});
 if(!d)return;
 d.aiApprovalStatus="approved";
 d.approvedBy=S.user?S.user.name:"";
 d.approvedAt=new Date().toLocaleString();
 if(!d.pointsApplied&&Number(d.aiRecommendation||0)!==0){
   S.points=S.points||[];
   S.points.unshift({id:Date.now(),driver:d.driver,date:new Date().toLocaleDateString(),reason:"KI-Schadenfreigabe: "+(d.position||""),value:Number(d.aiRecommendation||0),by:S.user?S.user.name:""});
   d.pointsApplied=true;
 }
 (S.aiTraining||[]).forEach(function(t){if(t.linkedDamageId===id||t.id===id){t.approvalStatus="approved";t.confirmedBy=S.user?S.user.name:"";}});
 saveAll();
 alert(tt("damageApproved"));
 render();
}
function rejectAiDamage(id){
 if(!canApproveAiDamage()){alert(tt("notAllowed"));return}
 var d=(S.damages||[]).find(function(x){return x.id===id});
 if(!d)return;
 d.aiApprovalStatus="rejected";
 d.approvedBy=S.user?S.user.name:"";
 d.approvedAt=new Date().toLocaleString();
 (S.aiTraining||[]).forEach(function(t){if(t.linkedDamageId===id||t.id===id){t.approvalStatus="rejected";t.confirmedBy=S.user?S.user.name:"";}});
 saveAll();
 alert(tt("damageRejected"));
 render();
}




function damageList(){
 var visible=(S.damages||[]).filter(function(d){return admin()||work()||isChefFullAccess()||(S.user&&d.driver===S.user.id)});
 return '<section class="card"><h2>'+t("damageList")+'</h2>'+
 (visible.map(function(d){
   var approval=d.aiApprovalStatus||"pending";
   var ai='<br>🧠 '+tt("aiRecommendation")+': '+(Number(d.aiRecommendation||0)>0?"+":"")+Number(d.aiRecommendation||0)+' '+t("points")+' · '+tt("approvalStatus")+': '+tt(approval);
   var controls=(canApproveAiDamage()&&approval==="pending")?'<br><button onclick="approveAiDamage('+d.id+')">✅ '+tt("approve")+'</button><button class="secondary" onclick="rejectAiDamage('+d.id+')">✖ '+tt("reject")+'</button>':'';
   return '<div class="row"><span><b>'+(d.vehicle||"-")+'</b><br><small class="muted">'+(d.position||"")+' · '+(d.description||"")+' · '+(d.photo||"")+' · '+statusText(d.status)+ai+'<br>🔧 '+tt("workshopLinked")+'</small></span><span><button class="secondary" onclick="progressDamage('+d.id+')">'+t("markProgress")+'</button><button onclick="toggleDamage('+d.id+')">'+(d.status==="done"?t("reopen"):t("markDone"))+'</button>'+controls+'</span></div>'
 }).join("")||'<p class="muted">'+t("noReports")+'</p>')+
 '</section>'
}




function statusText(s){return s==="done"?t("done"):s==="progress"?t("inProgress"):t("open")}function progressDamage(id){S.damages=S.damages.map(function(d){return d.id===id?Object.assign({},d,{status:"progress"}):d});saveAll();render()}function toggleDamage(id){S.damages=S.damages.map(function(d){return d.id===id?Object.assign({},d,{status:d.status==="done"?"open":"done"}):d});saveAll();render()}
function statusPage(){var av=(S.user&&S.user.role==="driver")?driverSelectableVehicles():assignedVehicles();var v=S.vehicles.find(function(x){return x.id===S.activeVehicle})||av[0];if(v)S.activeVehicle=v.id;var openD=S.damages.filter(function(d){return d.status!=="done"&&(d.driver===S.user.id||admin()||work())});return shell('<h1 class="sectionTitle">'+t("statusOverview")+'</h1><section class="card"><label>'+t("chooseActiveVehicle")+'<select onchange="S.activeVehicle=Number(this.value);render()">'+av.map(function(x){return '<option value="'+x.id+'" '+(v&&v.id===x.id?'selected':'')+'>'+x.name+' · '+x.plate+'</option>'}).join("")+'</select></label></section>'+(v?'<section class="card"><h2>'+t("activeVehicle")+': '+v.name+'</h2>'+deadlineRow("HU/TÜV",v.hu)+deadlineRow("SP",v.sp)+deadlineRow(t("tacho"),v.tacho)+'</section>':'<div class="warn">'+t("noActiveVehicle")+'</div>')+'<section class="card"><h2>'+t("todos")+'</h2><div class="row"><span>'+t("openDamages")+'</span><b>'+openD.length+'</b></div><div class="row"><span>'+t("departureCheck")+'</span><b>'+todayCheckText()+'</b></div></section>')}
function deadlineRow(label,date){if(!date)return '<div class="row"><span>'+label+'</span><span class="tag yellow">-</span></div>';var d=new Date(date);var today=new Date();today.setHours(0,0,0,0);var days=Math.ceil((d-today)/86400000);var c=days<0?"red":days<30?"orange":days<60?"yellow":"green";var txt=days<0?t("expired"):days<30?t("dueVerySoon"):days<60?t("dueSoon"):t("valid");return '<div class="row"><span>'+label+'<br><small class="muted">'+date+' · '+days+' '+t("daysLeft")+'</small></span><span class="tag '+c+'">'+txt+'</span></div>'}
function todayCheckText(){var today=new Date().toLocaleDateString();return S.inspections.some(function(i){return i.driver===S.user.id && i.date.indexOf(today)>=0})?t("done"):t("open")}

function pointsPage(){
 var list=(S.points||[]).filter(function(p){return canAwardPoints()?true:Number(p.driver)===Number(S.user.id)});
 var shownId=S.user?S.user.id:0;
 return shell('<h1 class="sectionTitle">'+t("pointsHistory")+'</h1><section class="card"><h2>'+t("currentScore")+': '+pointTotal(shownId)+'</h2>'+list.map(function(p){var u=(S.users||[]).find(function(x){return Number(x.id)===Number(p.driver)});return '<div class="row"><span><b>'+(u?u.name:"")+'</b><br><small class="muted">'+p.date+' · '+p.reason+' · '+t("givenBy")+': '+p.by+'</small></span><b>'+(Number(p.value)>0?"+":"")+p.value+'</b></div>'}).join("")+(list.length?'':'<p class="muted">'+t("noPoints")+'</p>')+'</section>'+pointsForm());
}



function pointsForm(){
 if(!canAwardPoints())return "";
 var drivers=allDrivers();
 return '<section class="card"><h2>'+t("addPoints")+'</h2><select id="pDriver">'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select><input id="pValue" type="number" placeholder="'+t("points")+'"><input id="pReason" placeholder="'+t("reason")+'"><button onclick="addPoint()">'+t("save")+'</button></section>';
}




function addPoint(){
 if(!canAwardPoints()){alert(tt("notAllowed"));return}
 var driverId=Number(document.getElementById("pDriver").value);
 var value=Number(document.getElementById("pValue").value);
 var reason=document.getElementById("pReason").value;
 if(!driverId||!value||!reason){alert(t("required"));return}
 S.points=S.points||[];
 S.points.unshift({id:Date.now(),driver:driverId,date:new Date().toLocaleDateString(),reason:reason,value:value,by:S.user?S.user.name:""});
 saveAll();
 alert(tt("pointsSavedForDriver"));
 render();
}


function safetyTips(){return [t("tipShoes"),t("tipVest"),t("tipSpeed"),t("tipDistance"),t("tipLoad"),t("tipPhone"),t("tipMirrors"),t("tipRest"),t("tipLights"),t("tipWeather")]}function safetyPage(){return shell('<h1 class="sectionTitle">'+t("safetyTips")+'</h1><section class="card"><h2>'+t("todayTip")+'</h2><p>'+safetyTips()[new Date().getDate()%safetyTips().length]+'</p></section><section class="card">'+safetyTips().map(function(x){return '<div class="tip">🛡️ '+x+'</div>'}).join("")+'</section>')}function notificationsPage(){var items=notificationItems();return shell('<h1 class="sectionTitle">'+tt("notifications")+'</h1><section class="card">'+(items.length?items.map(function(n){return '<div class="row"><span>🔔 '+n.text+'</span></div>'}).join(""):'<p class="muted">'+tt("noNotifications")+'</p>')+'</section>')}


function more(){
 var buttons='';
 buttons+='<button onclick="go(\'license\')">🪪 '+tt("licenseCheck")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'documents\')">📂 '+tt("documentFolder")+' <span>›</span></button>';
 if(admin()||work())buttons+='<button onclick="go(\'maintenance\')">🛠 '+tt("maintenancePlanner")+' <span>›</span></button>';
 if(admin())buttons+='<button onclick="go(\'costs\')">💶 '+tt("costOverview")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'aiDamage\')">🤖 '+tt("aiDamageCheck")+' <span>›</span></button>';
 if(admin()||dev())buttons+='<button onclick="go(\'aiTraining\')">🧠 '+tt("aiTraining")+' <span>›</span></button>';
 if(admin()||work())buttons+='<button onclick="go(\'damageSummary\')">📊 '+tt("damageSummary")+' <span>›</span></button>';
 return shell('<section class="rolePhone settingsPanel"><div class="phoneGreeting"><span>'+rt("settings")+'</span></div>'+
 '<h2>'+rt("settings")+'</h2><p class="muted">Aktive Rolle: '+(S.user?(S.user.role+(S.user.extraRoles&&S.user.extraRoles.length?" + "+S.user.extraRoles.join(", "):"")):"-")+'</p>'+
 '<label>'+t("language")+'<select onchange="setLang(this.value)">'+LANG.map(function(l){return '<option value="'+l[0]+'" '+(S.lang===l[0]?"selected":"")+'>'+l[1]+'</option>'}).join("")+'</select></label>'+
 '<p class="muted">'+rt("perfectTranslationNote")+'</p>'+
 '<label>'+t("mode")+'<select onchange="setTheme(this.value)"><option value="light" '+(S.theme==="light"?"selected":"")+'>'+t("light")+'</option><option value="dark" '+(S.theme==="dark"?"selected":"")+'>'+t("dark")+'</option></select></label>'+
 '<div class="settingsList">'+buttons+'</div>'+
 '<button class="logoutAction" onclick="logout()">↩ '+rt("logout")+'</button>'+
 '</section>')
}


function userAdmin(){var drivers=allDrivers();return '<section class="card"><h2>'+t("users")+'</h2>'+S.users.map(function(u){return '<div class="row"><span>'+u.name+'<br><small class="muted">'+u.login+' · '+u.role+'</small></span></div>'}).join("")+'</section><section class="card"><h2>'+t("addDriver")+'</h2><input id="newName" placeholder="'+t("driverName")+'"><input id="newLogin" placeholder="'+t("driverUser")+'"><input id="newPass" placeholder="'+t("driverPassword")+'"><button onclick="addDriver()">'+t("save")+'</button><h2>'+t("removeDriver")+'</h2>'+drivers.map(function(d){return '<div class="row"><span>'+d.name+'</span><button class="danger" onclick="removeDriver('+d.id+')">'+t("delete")+'</button></div>'}).join("")+'</section>'}
function addDriver(){var n=document.getElementById("newName").value,l=document.getElementById("newLogin").value,p=document.getElementById("newPass").value;if(!n||!l||!p){alert(t("required"));return}S.users.push({id:Date.now(),name:n,login:l,password:p,role:"driver",language:S.lang,points:0,status:"red"});saveAll();render()}function removeDriver(id){S.users=S.users.filter(function(u){return u.id!==id});saveAll();render()}function resetData(){if(confirm("Reset?")){["fc_v17_users","fc_v17_vehicles","fc_v17_damages","fc_v17_inspections","fc_v17_points","fc_v17_licenses","fc_v17_maintenance","fc_v17_costs","fc_v17_docs"].forEach(function(k){localStorage.removeItem(k)});location.reload()}}

function licensePage(){var drivers=allDrivers();var current=driverLicenseFor(S.user.id);return shell('<h1 class="sectionTitle">'+tt("licenseCheck")+'</h1><section class="card">'+(admin()?'<label>'+tt("selectDriver")+'<select id="licDriver">'+drivers.map(function(d){var l=driverLicenseFor(d.id);return '<option value="'+d.id+'">'+d.name+(l?' · '+l.date:'')+'</option>'}).join("")+'</select></label>':'<p>'+S.user.name+'</p>')+'<label>'+tt("licenseDate")+'<input id="licDate" type="date" value="'+(current?current.date:'')+'"></label><button onclick="saveLicense()">'+tt("saveLicense")+'</button></section><section class="card">'+drivers.map(function(d){var l=driverLicenseFor(d.id);return '<div class="row"><span>'+d.name+'</span><span>'+(l?deadlineBadge(l.date):'-')+'</span></div>'}).join("")+'</section>')}
function fleetLivePage(){return shell('<h1 class="sectionTitle">'+tt("fleetLive")+'</h1><section class="card">'+(S.vehicles.map(function(v){var u=S.users.find(function(x){return x.id===v.assigned});var open=S.damages.filter(function(d){return d.status!=="done"&&String(d.vehicle||"").indexOf(v.name)>=0}).length;return '<div class="row"><span><b>'+v.name+'</b><br><small class="muted">'+v.plate+' · '+(u?u.name:'-')+'</small></span><span>'+deadlineBadge(v.hu)+' '+deadlineBadge(v.sp)+'<br><small>'+t("openDamages")+': '+open+'</small></span></div>'}).join("")||'<p class="muted">'+tt("noData")+'</p>')+'</section>')}
function maintenancePage(){var vehicles=S.vehicles;return shell('<h1 class="sectionTitle">'+tt("maintenancePlanner")+'</h1>'+(admin()||work()?'<section class="card"><h2>'+tt("addMaintenance")+'</h2><select id="mVehicle">'+vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("")+'</select><select id="mType"><option>'+tt("oilChange")+'</option><option>'+tt("tireChange")+'</option><option>HU/TÜV</option><option>SP</option><option>'+t("tacho")+'</option><option>'+tt("freeTask")+'</option></select><input id="mDate" type="date"><textarea id="mNote" placeholder="'+t("comment")+'"></textarea><button onclick="addMaintenance()">'+t("save")+'</button></section>':'')+'<section class="card">'+(S.maintenance.map(function(m){return '<div class="row"><span><b>'+vehicleName(m.vehicle)+'</b><br><small class="muted">'+m.type+' · '+m.date+' · '+(m.note||'')+'</small></span><span>'+deadlineBadge(m.date)+(admin()||work()?'<br><button class="secondary" onclick="doneMaintenance('+m.id+')">'+t("done")+'</button>':'')+'</span></div>'}).join("")||'<p class="muted">'+tt("noData")+'</p>')+'</section>')}
function costsPage(){var vehicles=S.vehicles;var total=S.costs.reduce(function(a,c){return a+Number(c.amount||0)},0);return shell('<h1 class="sectionTitle">'+tt("costOverview")+'</h1><section class="card"><h2>Total: '+total.toFixed(2)+' €</h2><select id="cVehicle">'+vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("")+'</select><input id="cCat" placeholder="'+tt("category")+'"><input id="cAmount" type="number" step="0.01" placeholder="'+tt("amount")+'"><textarea id="cNote" placeholder="'+t("comment")+'"></textarea><button onclick="addCost()">'+t("save")+'</button></section><section class="card">'+(S.costs.map(function(c){return '<div class="row"><span><b>'+vehicleName(c.vehicle)+'</b><br><small class="muted">'+c.date+' · '+c.category+' · '+(c.note||'')+'</small></span><b>'+Number(c.amount).toFixed(2)+' €</b></div>'}).join("")||'<p class="muted">'+tt("noData")+'</p>')+'</section>')}
function documentsPage(){var vehicles=S.vehicles;return shell('<h1 class="sectionTitle">'+tt("documentFolder")+'</h1>'+(admin()||work()?'<section class="card"><h2>'+tt("addDocument")+'</h2><select id="docVehicle">'+vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("")+'</select><input id="docName" placeholder="'+tt("documentName")+'"><input id="docType" placeholder="'+tt("documentType")+'"><input id="docFile" type="file"><button onclick="addDocument()">'+t("save")+'</button></section>':'')+'<section class="card">'+(S.docs.filter(function(d){return admin()||work()||(currentVehicle()&&currentVehicle().id===d.vehicle)}).map(function(d){return '<div class="row"><span><b>'+d.name+'</b><br><small class="muted">'+vehicleName(d.vehicle)+' · '+d.type+' · '+d.file+'</small></span><span>📄</span></div>'}).join("")||'<p class="muted">'+tt("noData")+'</p>')+'</section>')}
function rankingPage(){var drivers=allDrivers().map(function(d){return {driver:d,total:pointTotal(d.id)}}).sort(function(a,b){return b.total-a.total});return shell('<h1 class="sectionTitle">'+tt("monthlyRanking")+'</h1><section class="card">'+drivers.map(function(x,i){return '<div class="row"><span><b>'+(i+1)+'. '+x.driver.name+'</b><br><small class="muted">'+tt("bonusLevel")+': '+bonusText(x.total)+'</small></span><b>'+x.total+' '+t("points")+'</b></div>'}).join("")+'</section>')}

function damageSummaryPage(){
 var total=S.damages.length;
 var open=S.damages.filter(function(d){return d.status!=="done"}).length;
 var done=S.damages.filter(function(d){return d.status==="done"}).length;
 var critical=S.damages.filter(function(d){return d.critical}).length;
 var byVehicle={};
 S.damages.forEach(function(d){var k=d.vehicle||"-"; if(!byVehicle[k])byVehicle[k]={total:0,open:0,done:0,critical:0}; byVehicle[k].total++; if(d.status==="done")byVehicle[k].done++; else byVehicle[k].open++; if(d.critical)byVehicle[k].critical++;});
 var rows=Object.keys(byVehicle).map(function(k){var x=byVehicle[k];return '<div class="row"><span><b>'+k+'</b><br><small class="muted">'+tt("totalDamages")+': '+x.total+' · '+tt("openDamagesTotal")+': '+x.open+' · '+tt("doneDamagesTotal")+': '+x.done+'</small></span><span>'+(x.critical?'<span class="tag red">'+x.critical+' '+tt("criticalDamages")+'</span>':'<span class="tag green">OK</span>')+'</span></div>'}).join("");
 return shell('<h1 class="sectionTitle">'+tt("damageSummary")+'</h1><section class="metricGrid"><div class="metric"><b>'+total+'</b>'+tt("totalDamages")+'</div><div class="metric"><b>'+open+'</b>'+tt("openDamagesTotal")+'</div><div class="metric"><b>'+done+'</b>'+tt("doneDamagesTotal")+'</div><div class="metric"><b>'+critical+'</b>'+tt("criticalDamages")+'</div></section><section class="card"><h2>'+tt("damageOverview")+'</h2>'+(rows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+damageList())
}

function damageFreeBonusPage(){
 var drivers=S.users.filter(function(u){return u.role==="driver" || (u.extraRoles||[]).includes("driver")});
 if(!drivers.length)drivers=S.users.filter(function(u){return u.id===1||u.id===2});
 var rows=drivers.map(function(d){
   var openDamages=S.damages.filter(function(x){return x.driver===d.id && x.status!=="done"}).length;
   var already=S.points.some(function(p){return p.driver===d.id && String(p.reason||"").indexOf(tt("damageFreeMonth"))>=0 && String(p.date||"")===new Date().toLocaleDateString()});
   return '<div class="row"><span><b>'+d.name+'</b><br><small class="muted">'+tt("openDamagesTotal")+': '+openDamages+' · '+t("points")+': '+pointTotal(d.id)+'</small></span><button '+(already?'disabled':'')+' onclick="awardDamageFreeBonus('+d.id+')">+10 '+t("points")+'</button></div>';
 }).join("");
 return shell('<h1 class="sectionTitle">🎁 '+tt("damageFreeBonus")+'</h1><section class="card"><p class="muted">'+tt("damageFreeMonth")+' = +10 '+t("points")+'</p>'+(rows||'<p class="muted">'+tt("noData")+'</p>')+'</section>');
}
function awardDamageFreeBonus(id){
 if(!admin() && !(typeof dev==="function"&&dev())){alert(t("required"));return}
 S.points=S.points||[];
 var today=new Date().toLocaleDateString();
 var exists=S.points.some(function(p){return p.driver===id && String(p.reason||"").indexOf(tt("damageFreeMonth"))>=0 && String(p.date||"")===today});
 if(exists){alert(tt("bonusAwarded"));return}
 S.points.unshift({id:Date.now(),driver:id,date:today,reason:tt("damageFreeMonth"),value:10,by:S.user?S.user.name:"System"});
 saveAll();
 alert(tt("bonusAwarded"));
 render();
}

function aiDamagePoints(type,late){
 var p=0;
 if(type==="mirrorLight")p=-5;
 if(type==="tireDamage")p=-10;
 if(type==="brakeSteering")p=-20;
 if(type==="loadSecuring")p=-10;
 if(late)p-=5;
 return p;
}
function aiDamageLabel(type){
 var m={minorDamage:tt("minorDamage"),mirrorLight:tt("mirrorLight"),tireDamage:tt("tireDamage"),brakeSteering:tt("brakeSteering"),loadSecuring:tt("loadSecuring")};
 return m[type]||type;
}
function aiDamagePage(){
 var drivers=allDrivers();
 var vehicleOptions=S.vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("");
 return shell('<h1 class="sectionTitle">🤖 '+tt("aiDamageCheck")+'</h1><section class="card"><p class="muted">'+tt("aiHint")+'</p><label>'+t("vehicle")+'<select id="aiVehicle">'+vehicleOptions+'</select></label>'+(admin()?'<label>'+tt("selectDriver")+'<select id="aiDriver">'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select></label>':'')+'<label>'+tt("damageType")+'<select id="aiType" onchange="previewAiDamage()"><option value="minorDamage">'+tt("minorDamage")+'</option><option value="mirrorLight">'+tt("mirrorLight")+'</option><option value="tireDamage">'+tt("tireDamage")+'</option><option value="brakeSteering">'+tt("brakeSteering")+'</option><option value="loadSecuring">'+tt("loadSecuring")+'</option></select></label><label><input type="checkbox" id="aiLate" onchange="previewAiDamage()"> '+tt("lateReport")+'</label><label>'+t("photo")+'<input id="aiPhoto" type="file" accept="image/*"></label><textarea id="aiNote" placeholder="'+t("description")+'"></textarea><div id="aiPreview" class="warn">'+tt("pointsRecommendation")+': 0</div><button onclick="applyAiDamage()">'+tt("applyAiResult")+'</button></section>')
}
function previewAiDamage(){
 var type=document.getElementById("aiType").value;
 var late=document.getElementById("aiLate").checked;
 var p=aiDamagePoints(type,late);
 var box=document.getElementById("aiPreview");
 if(box)box.innerHTML=tt("aiRecommendation")+': '+aiDamageLabel(type)+' · '+tt("pointsRecommendation")+': '+(p>0?'+':'')+p;
}
function applyAiDamage(){
 var type=document.getElementById("aiType").value;
 var late=document.getElementById("aiLate").checked;
 var p=aiDamagePoints(type,late);
 var driverId=admin()?Number(document.getElementById("aiDriver").value):S.user.id;
 var v=S.vehicles.find(function(x){return x.id===Number(document.getElementById("aiVehicle").value)});
 var file=document.getElementById("aiPhoto");
 var photo=file&&file.files&&file.files[0]?file.files[0].name:"";
 var note=document.getElementById("aiNote").value||aiDamageLabel(type);
 var driverObj=S.users.find(function(u){return u.id===driverId});
 S.damages.unshift({id:Date.now(),driver:driverId,driverName:driverObj?driverObj.name:"",vehicle:v?(v.name+" "+v.plate):"",position:aiDamageLabel(type),description:note,photo:photo,status:"open",critical:(type==="tireDamage"||type==="brakeSteering"||type==="loadSecuring"),ai:true});
 if(p!==0){S.points.unshift({id:Date.now()+1,driver:driverId,date:new Date().toLocaleDateString(),reason:tt("aiDamageCheck")+": "+aiDamageLabel(type)+(late?" + "+tt("lateReport"):""),value:p,by:S.user?S.user.name:"KI-Beta"})}
 saveAll();alert(tt("aiApplied"));S.tab="damageSummary";render();
}

function aiTrainingPage(){
 var rows=S.aiTraining.map(function(r){return '<div class="row"><span><b>'+r.damageClass+' · '+r.severity+'</b><br><small class="muted">'+r.file+' · '+r.points+' '+t("points")+' · '+r.date+' · '+tt("confirmedBy")+': '+r.confirmedBy+'</small><br><small>'+(r.note||'')+'</small></span></div>'}).join("");
 return shell(`<h1 class="sectionTitle">🧠 ${tt("aiTraining")}</h1><section class="card"><p class="muted">${tt("trainingHint")}</p><label>${tt("photoFile")}<input id="trainPhoto" type="file" accept="image/*"></label><label>${tt("damageClass")}<select id="trainClass"><option>${tt("minorDamage")}</option><option>${tt("mirrorLight")}</option><option>${tt("tireDamage")}</option><option>${tt("brakeSteering")}</option><option>${tt("loadSecuring")}</option><option>${tt("criticalDefects")}</option></select></label><label>${tt("damageSeverity")}<select id="trainSeverity" onchange="updateTrainingPoints()"><option value="0">${tt("severityLight")}</option><option value="-5">${tt("severityMedium")}</option><option value="-10">${tt("severityCritical")}</option></select></label><input id="trainPoints" type="number" value="0" placeholder="${tt("pointsRecommendation")}"><textarea id="trainNote" placeholder="${t("comment")}"></textarea><button onclick="saveTrainingData()">${t("save")}</button><button class="secondary" onclick="exportTrainingData()">⬇ ${tt("exportTraining")}</button><p class="muted">${tt("trainingExportHint")}</p></section><section class="card"><h2>${tt("trainingData")}</h2>${rows||'<p class="muted">'+tt("noData")+'</p>'}</section>`)
}
function updateTrainingPoints(){var s=document.getElementById("trainSeverity"),p=document.getElementById("trainPoints");if(s&&p)p.value=s.value}
function saveTrainingData(){var file=document.getElementById("trainPhoto");var fname=file&&file.files&&file.files[0]?file.files[0].name:"";var cls=document.getElementById("trainClass").value;var sev=document.getElementById("trainSeverity").options[document.getElementById("trainSeverity").selectedIndex].text;var points=Number(document.getElementById("trainPoints").value||0);var note=document.getElementById("trainNote").value||"";S.aiTraining.unshift({id:Date.now(),file:fname,damageClass:cls,severity:sev,points:points,note:note,confirmedBy:S.user?S.user.name:"",date:new Date().toLocaleString()});saveAll();alert(tt("trainingSaved"));render()}
function downloadJson(data,filename){var blob=new Blob([data],{type:"application/json"});var url=URL.createObjectURL(blob);var a=document.createElement("a");a.href=url;a.download=filename;a.click();setTimeout(function(){URL.revokeObjectURL(url)},1000)}
function exportTrainingData(){downloadJson(JSON.stringify(S.aiTraining,null,2),"fleetcontrol_ki_trainingsdaten.json")}
function exportAllData(){downloadJson(JSON.stringify({users:S.users,vehicles:S.vehicles,damages:S.damages,inspections:S.inspections,points:S.points,licenses:S.licenses,maintenance:S.maintenance,costs:S.costs,docs:S.docs,aiTraining:S.aiTraining,exportedAt:new Date().toISOString()},null,2),"fleetcontrol_alle_testdaten.json")}

function developerHome(){
 return shell(roleHeader("⌘",rt("developer"),rt("focusDev"))+
 '<section class="rolePhone"><div class="phoneGreeting"><span>Guten Morgen,</span>'+settingsButton()+'</div><h2>Dev Team &lt;/&gt;</h2>'+
 '<p class="miniLabel">'+rt("systemStatus").toUpperCase()+'</p>'+
 roleCard("🛡",rt("apiStatus"),rt("allSystemsActive"),"✓","fleetlive")+
 roleCard("▣",rt("database"),rt("healthy"),"✓","documents")+
 roleCard("▤",rt("server"),rt("stable"),"✓","notifications")+
 roleCard("▦",rt("backup"),rt("today2")+", 02:00 Uhr","✓","more")+
 '<button class="mainAction small" onclick="exportAllData()">'+rt("logs")+' <span>›</span></button>'+
 '<p class="miniLabel">'+rt("quickAccess").toUpperCase()+'</p><div class="quickGrid"><button onclick="go(\'aiTraining\')">🚀<br>'+rt("deploy")+'</button><button onclick="go(\'fleetlive\')">☷<br>'+rt("systemLogs")+'</button></div></section>')
}


function addCost(){
 var vehicleEl=document.getElementById("cVehicle");
 var catEl=document.getElementById("cCat");
 var amountEl=document.getElementById("cAmount");
 var noteEl=document.getElementById("cNote");
 var v=vehicleEl?Number(vehicleEl.value):0;
 var cat=catEl?String(catEl.value||"").trim():"";
 var amount=amountEl?Number(String(amountEl.value||"").replace(",", ".")):0;
 var note=noteEl?noteEl.value:"";
 if(!v||!cat||!amount){alert(t("required"));return}
 if(!S.costs)S.costs=[];
 S.costs.unshift({id:Date.now(),vehicle:v,category:cat,amount:amount,note:note,date:new Date().toLocaleDateString(),by:S.user?S.user.name:""});
 saveAll();
 alert(t("saved"));
 render();
}
function costsPage(){
 var vehicles=S.vehicles||[];
 var costs=S.costs||[];
 var total=costs.reduce(function(a,c){return a+Number(c.amount||0)},0);
 var options=vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("");
 var canEdit=admin()||work()||(typeof dev==="function"&&dev());
 var form=canEdit?'<section class="card"><h2>'+tt("addCost")+'</h2>'+(vehicles.length?'<select id="cVehicle">'+options+'</select>':'<div class="warn">'+tt("noVehiclesCreated")+'</div>')+'<input id="cCat" placeholder="'+tt("category")+'"><input id="cAmount" type="number" step="0.01" placeholder="'+tt("amount")+'"><textarea id="cNote" placeholder="'+t("comment")+'"></textarea><button onclick="addCost()">'+t("save")+'</button></section>':'';
 var rows=costs.map(function(c){return '<div class="row"><span><b>'+vehicleName(c.vehicle)+'</b><br><small class="muted">'+(c.date||"")+' · '+(c.category||"")+' · '+(c.note||"")+'</small></span><b>'+Number(c.amount||0).toFixed(2)+' €</b></div>'}).join("");
 return shell('<h1 class="sectionTitle">'+tt("costOverview")+'</h1><section class="card"><h2>Total: '+total.toFixed(2)+' €</h2></section>'+form+'<section class="card">'+(rows||'<p class="muted">'+tt("noData")+'</p>')+'</section>');
}

function render(){base();var pages={home:home,check:check,vehicles:vehicles,report:report,more:more,status:statusPage,points:pointsPage,safety:safetyPage,notifications:notificationsPage,license:licensePage,fleetlive:fleetLivePage,maintenance:maintenancePage,costs:costsPage,documents:documentsPage,ranking:rankingPage,damageSummary:damageSummaryPage,damageBonus:damageFreeBonusPage,aiDamage:aiDamagePage,aiTraining:aiTrainingPage,settings:more};document.getElementById("root").innerHTML=S.user?(pages[S.tab]||home)():loginView();if(S.tab==="check")setTimeout(initSig,50)}
window.addEventListener("error",function(e){var r=document.getElementById("root");if(r){r.innerHTML='<div style="font-family:Arial;padding:24px"><h1>Fleet Control</h1><p>Startfehler: '+String(e.message)+'</p></div>'}})
render();


/* === MASTER RELEASE CONSOLIDATION V18.3 === */
function mLoad(k,f){try{var r=localStorage.getItem(k);return r==null?f:JSON.parse(r)}catch(e){return f}}
function mSave(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function masterNormalizeUsers(){
 S.users=S.users||[];
 var req=[
  {id:1,name:"Marcel Hoppe",login:"Hoppe.M",password:"Besen",role:"driver",language:"de",points:85,status:"green"},
  {id:991,name:"Marcel Hoppe",login:"Marcel",password:"Anhänger",role:"driver",extraRoles:["fleet"],language:"de",points:0,status:"green"},
  {id:992,name:"Sascha Thollembeek",login:"Sascha",password:"Schraubenschlüssel",role:"driver",extraRoles:["boss","workshop","deputy"],language:"de",points:0,status:"green"},
  {id:993,name:"Tamara",login:"Tamara",password:"Sternenhimmel",role:"boss",extraRoles:["fleet","workshop","driver"],language:"de",points:0,status:"green"},
  {id:994,name:"Hidir Daglioglu",login:"Hidir Daglioglu",password:"Einhorn",role:"boss",extraRoles:["fleet","workshop"],language:"de",points:0,status:"green"},
  {id:800,name:"Chef",login:"Chef",password:"Wassermelonen",role:"boss",language:"de",points:0,status:"green"},
  {id:910,name:"Fuhrparkmanagement",login:"fuhrpark",password:"demo",role:"fleet",language:"de",points:0,status:"green"},
  {id:900,name:"Werkstatt",login:"Werkstatt",password:"Eisbecher",role:"workshop",language:"de",points:0,status:"green"},
  {id:999,name:"Entwickler",login:"Entwickler",password:"Laubblätter",role:"developer",language:"de",points:0,status:"green"}
 ];
 req.forEach(function(r){
   var f=S.users.find(function(u){return Number(u.id)===Number(r.id)||String(u.login||"").toLowerCase()===String(r.login).toLowerCase()});
   if(f){Object.keys(r).forEach(function(k){f[k]=r[k]})}else{S.users.push(r)}
 });
}
function mExtra(r){return !!(S.user&&(S.user.extraRoles||[]).indexOf(r)>=0)}
function canAwardPoints(){return !!(S.user&&(S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||S.user.role==="admin"||mExtra("boss")||mExtra("fleet")||mExtra("deputy")||mExtra("admin")))}
function canApproveAiDamage(){return canAwardPoints()}
function isChefFullAccess(){return !!(S.user&&(S.user.role==="boss"||S.user.role==="admin"||mExtra("boss")||mExtra("admin")))}
function canDoInspection(){return !!(S.user&&(S.user.role==="driver"||S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||S.user.role==="admin"||mExtra("driver")||mExtra("boss")||mExtra("fleet")||mExtra("deputy")||mExtra("admin")))}
function isDeputyRole(){return !!(S.user&&(S.user.role==="deputy"||mExtra("deputy")||mExtra("boss")||S.user.role==="boss"))}
function isDashboardRole(){return !!(S.user&&(S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||mExtra("boss")||mExtra("fleet")||mExtra("deputy")))}
function admin(){return !!(S.user&&(S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="developer"||S.user.role==="admin"||mExtra("boss")||mExtra("fleet")||mExtra("developer")||mExtra("admin")))}
function work(){return !!(S.user&&(S.user.role==="workshop"||mExtra("workshop")||isChefFullAccess()))}
function dev(){return !!(S.user&&(S.user.role==="developer"||mExtra("developer")))}
function allDrivers(){return (S.users||[]).filter(function(u){return u.role==="driver"||(u.extraRoles||[]).indexOf("driver")>=0})}
function masterFallback(k){var m={notAllowed:"Keine Berechtigung",pointsSavedForDriver:"Punkte wurden beim Fahrer angerechnet",pending:"wartet",approved:"freigegeben",rejected:"abgelehnt",approve:"Freigeben",reject:"Ablehnen",aiRecommendation:"KI-Empfehlung",approvalStatus:"Freigabestatus",allChecksRequired:"Bitte alle Prüfpunkte abhaken.",commentOptional:"Kommentar optional",costAnalysis:"Kostenanalyse",costOverview:"Kostenübersicht",total:"Gesamt",addCost:"Kosten hinzufügen",category:"Kategorie",amount:"Betrag",unknown:"Unbekannt",system:"System"};return m[k]||k}
function t(k){var l=S.lang||mLoad("fc_v17_lang","de");return (TR[l]||TR.de||{})[k]||(TR.de||{})[k]||masterFallback(k)}
function tt(k){return t(k)}
function setLang(v){S.lang=v;mSave("fc_v17_lang",v);if(S.user){S.user.language=v;S.users=(S.users||[]).map(function(u){return Number(u.id)===Number(S.user.id)?Object.assign({},u,{language:v}):u})}saveAll();render()}
function logout(){mSave("fc_v17_lang",S.lang||"de");S.user=null;S.tab="home";render()}
function login(e){if(e&&e.preventDefault)e.preventDefault();masterNormalizeUsers();var n=(document.getElementById("loginName")&&document.getElementById("loginName").value||"").trim().toLowerCase();var p=(document.getElementById("loginPass")&&document.getElementById("loginPass").value||"").trim();var u=(S.users||[]).find(function(x){return String(x.login||x.user||"").trim().toLowerCase()===n&&String(x.password||x.pass||"").trim()===p});if(!u){alert(t("loginFailed"));return}S.user=Object.assign({},u);S.lang=mLoad("fc_v17_lang",u.language||"de");S.tab="home";var av=(S.vehicles||[]).filter(function(v){return Number(v.assigned)===Number(S.user.id)});if(av[0])S.activeVehicle=av[0].id;saveAll();render()}
function togglePassword(){var el=document.getElementById("loginPass");if(el)el.type=el.type==="password"?"text":"password"}
function pointTotal(id){return (S.points||[]).filter(function(p){return Number(p.driver)===Number(id)}).reduce(function(a,p){return a+Number(p.value||0)},0)}
function dashStatus(d){var done=(S.inspections||[]).some(function(i){return Number(i.driver)===Number(d.id)});if(done)return '<span class="dashStatus green">Unterwegs</span>';if(d.status==="red")return '<span class="dashStatus red">Offen</span>';return '<span class="dashStatus yellow">Pause</span>'}
function dashOpenChecks(){return allDrivers().slice(0,5).map(function(d,i){var v=(S.vehicles||[]).find(function(x){return Number(x.assigned)===Number(d.id)})||(S.vehicles||[])[i]||{};var checked=(S.inspections||[]).some(function(ins){return Number(ins.driver)===Number(d.id)});var label=checked?'Heute':(i===0?'Überfällig':(i===1?'Heute':'Morgen'));var cls=label==='Überfällig'?'red':(label==='Heute'?'yellow':'blue');return '<div class="dashListRow"><span class="dashPlate">'+(v.plate||('B-'+(1000+i)))+'</span><span>'+d.name+'</span><span class="dashStatus '+cls+'">'+label+'</span></div>'}).join("")}

/* === MASTER RELEASE I18N FIX V18.4 === */
var MASTER_I18N = {
 de:{
  goodMorning:"Guten Morgen", fleetOverview:"Hier ist die aktuelle Übersicht deines Fuhrparks.",
  driversTotal:"Fahrer gesamt", vehiclesTotal:"Fahrzeuge gesamt", openDamages:"Offene Schäden", dueChecks:"Fällige Prüfungen",
  active:"Aktiv", inUse:"Im Einsatz", urgent:"Dringend", thisWeek:"Diese Woche",
  driverStatus:"Fahrerstatus", showAll:"Alle anzeigen", showAllDrivers:"Alle Fahrer anzeigen",
  openControls:"Offene Kontrollen", showAllControls:"Alle Kontrollen anzeigen",
  damagePriority:"Offene Schäden", high:"Hoch", medium:"Mittel", low:"Niedrig",
  nextWeek:"Nächste Woche", in30Days:"In 30 Tagen", pointsOverview:"Punkteübersicht", average:"Durchschnitt",
  good:"Gut", critical:"Kritisch", openPoints:"Punkteübersicht öffnen",
  currentMessages:"Aktuelle Meldungen", damageReported:"Schaden gemeldet", noOpenDamages:"Keine offenen Schäden",
  controlCompleted:"Kontrolle abgeschlossen", departureSaved:"Abfahrtskontrolle gespeichert",
  quickAccess:"Schnellzugriff", addDriver:"Fahrer hinzufügen", addVehicle:"Fahrzeug hinzufügen", reportDamageQuick:"Schaden melden",
  createInspection:"Prüfung erstellen", createReport:"Bericht erstellen",
  notAllowed:"Keine Berechtigung", pointsSavedForDriver:"Punkte wurden beim Fahrer angerechnet",
  pending:"wartet", approved:"freigegeben", rejected:"abgelehnt", approve:"Freigeben", reject:"Ablehnen",
  aiRecommendation:"KI-Punkteempfehlung", approval:"Freigabe", workshopLinked:"Werkstatt verknüpft",
  aiDamageInfo:"Foto hochladen, Schaden beschreiben. Die KI erstellt automatisch eine Punkteempfehlung, die erst durch Chef/Fuhrpark/Stellvertretung freigegeben wird.",
  damageSavedPending:"Schadensmeldung gespeichert. KI-Punkteempfehlung wartet auf Freigabe.",
  pdfArchive:"PDF-Archiv Abfahrtskontrollen", temporaryArchive:"Vorübergehendes Archiv bis zum Livebetrieb.", noPdfReports:"Noch keine PDF-Berichte vorhanden.", viewPdf:"PDF ansehen",
  costAnalysis:"Kostenanalyse", costOverview:"Kostenübersicht", total:"Gesamt", addCost:"Kosten hinzufügen", category:"Kategorie", amount:"Betrag", unknown:"Unbekannt",
  allRequired:"Bitte alle Pflichtfelder ausfüllen.", pdfPrepared:"Abfahrtskontrolle abgeschlossen. PDF wurde automatisch für den Versand vorbereitet.",
  today:"Heute", overdue:"Überfällig", tomorrow:"Morgen", pause:"Pause", unterwegs:"Unterwegs", open:"Offen"
 },
 en:{
  goodMorning:"Good morning", fleetOverview:"Here is the current overview of your fleet.",
  driversTotal:"Total drivers", vehiclesTotal:"Total vehicles", openDamages:"Open damages", dueChecks:"Due inspections",
  active:"Active", inUse:"In use", urgent:"Urgent", thisWeek:"This week",
  driverStatus:"Driver status", showAll:"Show all", showAllDrivers:"Show all drivers",
  openControls:"Open checks", showAllControls:"Show all checks",
  damagePriority:"Open damages", high:"High", medium:"Medium", low:"Low",
  nextWeek:"Next week", in30Days:"In 30 days", pointsOverview:"Points overview", average:"Average",
  good:"Good", critical:"Critical", openPoints:"Open points overview",
  currentMessages:"Current messages", damageReported:"Damage reported", noOpenDamages:"No open damages",
  controlCompleted:"Check completed", departureSaved:"Departure check saved",
  quickAccess:"Quick access", addDriver:"Add driver", addVehicle:"Add vehicle", reportDamageQuick:"Report damage",
  createInspection:"Create inspection", createReport:"Create report",
  notAllowed:"Not authorized", pointsSavedForDriver:"Points have been assigned to the driver",
  pending:"pending", approved:"approved", rejected:"rejected", approve:"Approve", reject:"Reject",
  aiRecommendation:"AI points recommendation", approval:"Approval", workshopLinked:"Workshop linked",
  aiDamageInfo:"Upload a photo and describe the damage. The AI creates a points recommendation that must be approved by management, fleet management or deputy.",
  damageSavedPending:"Damage report saved. AI points recommendation is waiting for approval.",
  pdfArchive:"PDF archive departure checks", temporaryArchive:"Temporary archive until live operation.", noPdfReports:"No PDF reports yet.", viewPdf:"View PDF",
  costAnalysis:"Cost analysis", costOverview:"Cost overview", total:"Total", addCost:"Add cost", category:"Category", amount:"Amount", unknown:"Unknown",
  allRequired:"Please complete all required fields.", pdfPrepared:"Departure check completed. PDF has been prepared automatically for sending.",
  today:"Today", overdue:"Overdue", tomorrow:"Tomorrow", pause:"Break", unterwegs:"On route", open:"Open"
 },
 tr:{
  goodMorning:"Günaydın", fleetOverview:"Filonuzun güncel özeti burada.",
  driversTotal:"Toplam sürücü", vehiclesTotal:"Toplam araç", openDamages:"Açık hasarlar", dueChecks:"Yaklaşan kontroller",
  active:"Aktif", inUse:"Kullanımda", urgent:"Acil", thisWeek:"Bu hafta",
  driverStatus:"Sürücü durumu", showAll:"Tümünü göster", showAllDrivers:"Tüm sürücüleri göster",
  openControls:"Açık kontroller", showAllControls:"Tüm kontrolleri göster",
  damagePriority:"Açık hasarlar", high:"Yüksek", medium:"Orta", low:"Düşük",
  nextWeek:"Gelecek hafta", in30Days:"30 gün içinde", pointsOverview:"Puan özeti", average:"Ortalama",
  good:"İyi", critical:"Kritik", openPoints:"Puan özetini aç",
  currentMessages:"Güncel bildirimler", damageReported:"Hasar bildirildi", noOpenDamages:"Açık hasar yok",
  controlCompleted:"Kontrol tamamlandı", departureSaved:"Çıkış kontrolü kaydedildi",
  quickAccess:"Hızlı erişim", addDriver:"Sürücü ekle", addVehicle:"Araç ekle", reportDamageQuick:"Hasar bildir",
  createInspection:"Kontrol oluştur", createReport:"Rapor oluştur",
  notAllowed:"Yetkiniz yok", pointsSavedForDriver:"Puanlar sürücüye işlendi",
  pending:"bekliyor", approved:"onaylandı", rejected:"reddedildi", approve:"Onayla", reject:"Reddet",
  aiRecommendation:"Yapay zekâ puan önerisi", approval:"Onay", workshopLinked:"Atölye bağlantılı",
  aiDamageInfo:"Fotoğraf yükleyin ve hasarı açıklayın. Yapay zekâ bir puan önerisi oluşturur; bu öneri yönetim, filo yönetimi veya vekil tarafından onaylanmalıdır.",
  damageSavedPending:"Hasar kaydedildi. Yapay zekâ puan önerisi onay bekliyor.",
  pdfArchive:"Çıkış kontrolleri PDF arşivi", temporaryArchive:"Canlı kullanıma kadar geçici arşiv.", noPdfReports:"Henüz PDF raporu yok.", viewPdf:"PDF görüntüle",
  costAnalysis:"Maliyet analizi", costOverview:"Maliyet özeti", total:"Toplam", addCost:"Maliyet ekle", category:"Kategori", amount:"Tutar", unknown:"Bilinmiyor",
  allRequired:"Lütfen tüm zorunlu alanları doldurun.", pdfPrepared:"Çıkış kontrolü tamamlandı. PDF gönderim için otomatik hazırlandı.",
  today:"Bugün", overdue:"Gecikmiş", tomorrow:"Yarın", pause:"Mola", unterwegs:"Yolda", open:"Açık"
 },
 pl:{
  goodMorning:"Dzień dobry", fleetOverview:"Oto aktualny przegląd Twojej floty.",
  driversTotal:"Kierowcy łącznie", vehiclesTotal:"Pojazdy łącznie", openDamages:"Otwarte szkody", dueChecks:"Terminy kontroli",
  active:"Aktywni", inUse:"W użyciu", urgent:"Pilne", thisWeek:"W tym tygodniu",
  driverStatus:"Status kierowców", showAll:"Pokaż wszystko", showAllDrivers:"Pokaż wszystkich kierowców",
  openControls:"Otwarte kontrole", showAllControls:"Pokaż wszystkie kontrole",
  damagePriority:"Otwarte szkody", high:"Wysoki", medium:"Średni", low:"Niski",
  nextWeek:"W przyszłym tygodniu", in30Days:"W ciągu 30 dni", pointsOverview:"Przegląd punktów", average:"Średnia",
  good:"Dobrze", critical:"Krytycznie", openPoints:"Otwórz przegląd punktów",
  currentMessages:"Aktualne komunikaty", damageReported:"Zgłoszono szkodę", noOpenDamages:"Brak otwartych szkód",
  controlCompleted:"Kontrola zakończona", departureSaved:"Kontrola wyjazdowa zapisana",
  quickAccess:"Szybki dostęp", addDriver:"Dodaj kierowcę", addVehicle:"Dodaj pojazd", reportDamageQuick:"Zgłoś szkodę",
  createInspection:"Utwórz kontrolę", createReport:"Utwórz raport",
  notAllowed:"Brak uprawnień", pointsSavedForDriver:"Punkty zostały przypisane kierowcy",
  pending:"oczekuje", approved:"zatwierdzone", rejected:"odrzucone", approve:"Zatwierdź", reject:"Odrzuć",
  aiRecommendation:"Rekomendacja punktów AI", approval:"Zatwierdzenie", workshopLinked:"Połączono z warsztatem",
  aiDamageInfo:"Prześlij zdjęcie i opisz szkodę. AI tworzy rekomendację punktów, którą musi zatwierdzić kierownictwo, flota lub zastępca.",
  damageSavedPending:"Zgłoszenie szkody zapisane. Rekomendacja AI oczekuje na zatwierdzenie.",
  pdfArchive:"Archiwum PDF kontroli wyjazdowych", temporaryArchive:"Tymczasowe archiwum do uruchomienia online.", noPdfReports:"Brak raportów PDF.", viewPdf:"Pokaż PDF",
  costAnalysis:"Analiza kosztów", costOverview:"Przegląd kosztów", total:"Razem", addCost:"Dodaj koszt", category:"Kategoria", amount:"Kwota", unknown:"Nieznany",
  allRequired:"Wypełnij wszystkie wymagane pola.", pdfPrepared:"Kontrola wyjazdowa zakończona. PDF przygotowano automatycznie do wysyłki.",
  today:"Dzisiaj", overdue:"Zaległe", tomorrow:"Jutro", pause:"Przerwa", unterwegs:"W trasie", open:"Otwarte"
 },
 ro:{
  goodMorning:"Bună dimineața", fleetOverview:"Aici este situația actuală a flotei tale.",
  driversTotal:"Total șoferi", vehiclesTotal:"Total vehicule", openDamages:"Daune deschise", dueChecks:"Verificări scadente",
  active:"Activi", inUse:"În utilizare", urgent:"Urgent", thisWeek:"Săptămâna aceasta",
  driverStatus:"Status șoferi", showAll:"Afișează tot", showAllDrivers:"Afișează toți șoferii",
  openControls:"Controale deschise", showAllControls:"Afișează toate controalele",
  damagePriority:"Daune deschise", high:"Ridicat", medium:"Mediu", low:"Scăzut",
  nextWeek:"Săptămâna viitoare", in30Days:"În 30 de zile", pointsOverview:"Prezentare puncte", average:"Medie",
  good:"Bine", critical:"Critic", openPoints:"Deschide punctele",
  currentMessages:"Mesaje actuale", damageReported:"Daună raportată", noOpenDamages:"Nu există daune deschise",
  controlCompleted:"Control finalizat", departureSaved:"Controlul de plecare a fost salvat",
  quickAccess:"Acces rapid", addDriver:"Adaugă șofer", addVehicle:"Adaugă vehicul", reportDamageQuick:"Raportează daună",
  createInspection:"Creează verificare", createReport:"Creează raport",
  notAllowed:"Fără permisiune", pointsSavedForDriver:"Punctele au fost atribuite șoferului",
  pending:"în așteptare", approved:"aprobat", rejected:"respins", approve:"Aprobă", reject:"Respinge",
  aiRecommendation:"Recomandare puncte AI", approval:"Aprobare", workshopLinked:"Atelier conectat",
  aiDamageInfo:"Încarcă o fotografie și descrie dauna. AI creează o recomandare de puncte care trebuie aprobată de management, flotă sau înlocuitor.",
  damageSavedPending:"Raportul de daună a fost salvat. Recomandarea AI așteaptă aprobare.",
  pdfArchive:"Arhivă PDF controale de plecare", temporaryArchive:"Arhivă temporară până la lansarea live.", noPdfReports:"Nu există rapoarte PDF.", viewPdf:"Vezi PDF",
  costAnalysis:"Analiză costuri", costOverview:"Prezentare costuri", total:"Total", addCost:"Adaugă cost", category:"Categorie", amount:"Sumă", unknown:"Necunoscut",
  allRequired:"Completați toate câmpurile obligatorii.", pdfPrepared:"Controlul de plecare a fost finalizat. PDF-ul a fost pregătit automat pentru trimitere.",
  today:"Astăzi", overdue:"Întârziat", tomorrow:"Mâine", pause:"Pauză", unterwegs:"În cursă", open:"Deschis"
 },
 ru:{
  goodMorning:"Доброе утро", fleetOverview:"Актуальный обзор вашего автопарка.",
  driversTotal:"Всего водителей", vehiclesTotal:"Всего ТС", openDamages:"Открытые повреждения", dueChecks:"Проверки к сроку",
  active:"Активно", inUse:"В работе", urgent:"Срочно", thisWeek:"На этой неделе",
  driverStatus:"Статус водителей", showAll:"Показать все", showAllDrivers:"Показать всех водителей",
  openControls:"Открытые проверки", showAllControls:"Показать все проверки",
  damagePriority:"Открытые повреждения", high:"Высокий", medium:"Средний", low:"Низкий",
  nextWeek:"На следующей неделе", in30Days:"В течение 30 дней", pointsOverview:"Обзор баллов", average:"Среднее",
  good:"Хорошо", critical:"Критично", openPoints:"Открыть обзор баллов",
  currentMessages:"Текущие сообщения", damageReported:"Повреждение сообщено", noOpenDamages:"Нет открытых повреждений",
  controlCompleted:"Проверка завершена", departureSaved:"Предрейсовая проверка сохранена",
  quickAccess:"Быстрый доступ", addDriver:"Добавить водителя", addVehicle:"Добавить ТС", reportDamageQuick:"Сообщить о повреждении",
  createInspection:"Создать проверку", createReport:"Создать отчет",
  notAllowed:"Нет разрешения", pointsSavedForDriver:"Баллы начислены водителю",
  pending:"ожидает", approved:"одобрено", rejected:"отклонено", approve:"Одобрить", reject:"Отклонить",
  aiRecommendation:"Рекомендация ИИ по баллам", approval:"Одобрение", workshopLinked:"Связано с мастерской",
  aiDamageInfo:"Загрузите фото и опишите повреждение. ИИ создает рекомендацию по баллам, которую должны одобрить руководство, автопарк или заместитель.",
  damageSavedPending:"Повреждение сохранено. Рекомендация ИИ ожидает одобрения.",
  pdfArchive:"PDF-архив предрейсовых проверок", temporaryArchive:"Временный архив до запуска онлайн.", noPdfReports:"PDF-отчетов пока нет.", viewPdf:"Открыть PDF",
  costAnalysis:"Анализ затрат", costOverview:"Обзор затрат", total:"Итого", addCost:"Добавить затраты", category:"Категория", amount:"Сумма", unknown:"Неизвестно",
  allRequired:"Заполните все обязательные поля.", pdfPrepared:"Предрейсовая проверка завершена. PDF автоматически подготовлен к отправке.",
  today:"Сегодня", overdue:"Просрочено", tomorrow:"Завтра", pause:"Пауза", unterwegs:"В рейсе", open:"Открыто"
 },
 uk:{
  goodMorning:"Доброго ранку", fleetOverview:"Актуальний огляд вашого автопарку.",
  driversTotal:"Усього водіїв", vehiclesTotal:"Усього авто", openDamages:"Відкриті пошкодження", dueChecks:"Перевірки до строку",
  active:"Активні", inUse:"У роботі", urgent:"Терміново", thisWeek:"Цього тижня",
  driverStatus:"Статус водіїв", showAll:"Показати все", showAllDrivers:"Показати всіх водіїв",
  openControls:"Відкриті перевірки", showAllControls:"Показати всі перевірки",
  damagePriority:"Відкриті пошкодження", high:"Високий", medium:"Середній", low:"Низький",
  nextWeek:"Наступного тижня", in30Days:"Протягом 30 днів", pointsOverview:"Огляд балів", average:"Середнє",
  good:"Добре", critical:"Критично", openPoints:"Відкрити огляд балів",
  currentMessages:"Поточні повідомлення", damageReported:"Пошкодження повідомлено", noOpenDamages:"Немає відкритих пошкоджень",
  controlCompleted:"Перевірку завершено", departureSaved:"Передрейсову перевірку збережено",
  quickAccess:"Швидкий доступ", addDriver:"Додати водія", addVehicle:"Додати авто", reportDamageQuick:"Повідомити пошкодження",
  createInspection:"Створити перевірку", createReport:"Створити звіт",
  notAllowed:"Немає дозволу", pointsSavedForDriver:"Бали нараховано водію",
  pending:"очікує", approved:"схвалено", rejected:"відхилено", approve:"Схвалити", reject:"Відхилити",
  aiRecommendation:"Рекомендація ШІ щодо балів", approval:"Схвалення", workshopLinked:"Пов’язано з майстернею",
  aiDamageInfo:"Завантажте фото та опишіть пошкодження. ШІ створює рекомендацію щодо балів, яку має схвалити керівництво, автопарк або заступник.",
  damageSavedPending:"Пошкодження збережено. Рекомендація ШІ очікує схвалення.",
  pdfArchive:"PDF-архів передрейсових перевірок", temporaryArchive:"Тимчасовий архів до запуску онлайн.", noPdfReports:"PDF-звітів ще немає.", viewPdf:"Переглянути PDF",
  costAnalysis:"Аналіз витрат", costOverview:"Огляд витрат", total:"Разом", addCost:"Додати витрати", category:"Категорія", amount:"Сума", unknown:"Невідомо",
  allRequired:"Заповніть усі обов’язкові поля.", pdfPrepared:"Передрейсову перевірку завершено. PDF автоматично підготовлено до надсилання.",
  today:"Сьогодні", overdue:"Прострочено", tomorrow:"Завтра", pause:"Пауза", unterwegs:"У рейсі", open:"Відкрито"
 },
 ar:{
  goodMorning:"صباح الخير", fleetOverview:"إليك النظرة الحالية على أسطولك.",
  driversTotal:"إجمالي السائقين", vehiclesTotal:"إجمالي المركبات", openDamages:"الأضرار المفتوحة", dueChecks:"الفحوصات المستحقة",
  active:"نشط", inUse:"قيد الاستخدام", urgent:"عاجل", thisWeek:"هذا الأسبوع",
  driverStatus:"حالة السائقين", showAll:"عرض الكل", showAllDrivers:"عرض كل السائقين",
  openControls:"الفحوصات المفتوحة", showAllControls:"عرض كل الفحوصات",
  damagePriority:"الأضرار المفتوحة", high:"مرتفع", medium:"متوسط", low:"منخفض",
  nextWeek:"الأسبوع القادم", in30Days:"خلال 30 يومًا", pointsOverview:"نظرة النقاط", average:"المتوسط",
  good:"جيد", critical:"حرج", openPoints:"فتح نظرة النقاط",
  currentMessages:"الرسائل الحالية", damageReported:"تم الإبلاغ عن ضرر", noOpenDamages:"لا توجد أضرار مفتوحة",
  controlCompleted:"اكتمل الفحص", departureSaved:"تم حفظ فحص الانطلاق",
  quickAccess:"وصول سريع", addDriver:"إضافة سائق", addVehicle:"إضافة مركبة", reportDamageQuick:"الإبلاغ عن ضرر",
  createInspection:"إنشاء فحص", createReport:"إنشاء تقرير",
  notAllowed:"غير مصرح", pointsSavedForDriver:"تم احتساب النقاط للسائق",
  pending:"قيد الانتظار", approved:"تمت الموافقة", rejected:"مرفوض", approve:"موافقة", reject:"رفض",
  aiRecommendation:"توصية نقاط الذكاء الاصطناعي", approval:"الموافقة", workshopLinked:"مرتبط بالورشة",
  aiDamageInfo:"ارفع صورة وصف الضرر. ينشئ الذكاء الاصطناعي توصية نقاط يجب أن توافق عليها الإدارة أو الأسطول أو النائب.",
  damageSavedPending:"تم حفظ بلاغ الضرر. توصية النقاط بانتظار الموافقة.",
  pdfArchive:"أرشيف PDF لفحوصات الانطلاق", temporaryArchive:"أرشيف مؤقت حتى التشغيل المباشر.", noPdfReports:"لا توجد تقارير PDF بعد.", viewPdf:"عرض PDF",
  costAnalysis:"تحليل التكاليف", costOverview:"نظرة التكاليف", total:"الإجمالي", addCost:"إضافة تكلفة", category:"الفئة", amount:"المبلغ", unknown:"غير معروف",
  allRequired:"يرجى ملء جميع الحقول المطلوبة.", pdfPrepared:"اكتمل فحص الانطلاق. تم تجهيز PDF تلقائيًا للإرسال.",
  today:"اليوم", overdue:"متأخر", tomorrow:"غدًا", pause:"استراحة", unterwegs:"في الطريق", open:"مفتوح"
 }
};
function mt(k){var lang=S.lang||mLoad("fc_v17_lang","de");return (MASTER_I18N[lang]&&MASTER_I18N[lang][k])||(MASTER_I18N.de&&MASTER_I18N.de[k])||t(k)||k}
function masterStatusLabel(x){return mt(x)||x}
function exactManagementDashboard(){var drivers=allDrivers(),vehicles=S.vehicles||[],open=(S.damages||[]).filter(function(d){return d.status!=="done"}).length;var avg=drivers.length?Math.round(drivers.reduce(function(a,d){return a+Number(pointTotal(d.id)||d.points||0)},0)/drivers.length):0;var name=(S.user&&S.user.name?S.user.name.split(" ")[0]:"");var rows=drivers.slice(0,5).map(function(d){return '<div class="dashListRow"><span class="dashAvatar">👤</span><span><b>'+d.name+'</b></span>'+dashStatus(d)+'<span class="dashPoint">'+(pointTotal(d.id)||d.points||0)+'</span></div>'}).join("");return shell('<section class="exactDash"><div class="dashHero"><div><h1>Guten Morgen,<br>'+name+'!</h1><p>Hier ist die aktuelle Übersicht deines Fuhrparks.</p></div><div class="dashClock"><small>Dienstag, 20. Mai 2025</small><b>08:24 Uhr</b></div></div><div class="dashKpis"><div class="dashKpi"><span>Fahrer gesamt</span><div><i>👥</i><b>'+drivers.length+'</b></div><small class="green">Aktiv: '+drivers.length+'</small></div><div class="dashKpi"><span>Fahrzeuge gesamt</span><div><i>🚚</i><b>'+vehicles.length+'</b></div><small class="blue">Im Einsatz: '+Math.max(vehicles.length-1,0)+'</small></div><div class="dashKpi"><span>Offene Schäden</span><div><i>⚠</i><b>'+open+'</b></div><small class="red">Dringend: '+Math.min(open,2)+'</small></div><div class="dashKpi"><span>Fällige Prüfungen</span><div><i>▣</i><b>'+vehicles.length+'</b></div><small class="orange">Diese Woche</small></div></div><div class="dashGridTwo"><section class="dashPanel"><h2>Fahrerstatus <button onclick="go(\'vehicles\')">Alle anzeigen →</button></h2>'+rows+'<button class="dashLink" onclick="go(\'vehicles\')">Alle Fahrer anzeigen →</button></section><section class="dashPanel"><h2>Offene Kontrollen <button onclick="go(\'check\')">Alle anzeigen →</button></h2>'+dashOpenChecks()+'<button class="dashLink" onclick="go(\'check\')">Alle Kontrollen anzeigen →</button></section></div><div class="dashGridThree"><section class="dashPanel"><h2>Offene Schäden <button onclick="go(\'report\')">Alle anzeigen →</button></h2><div class="dashMetricLine"><span class="red">⚠</span><span>Dringend</span><b>'+Math.min(open,2)+'</b></div><div class="dashMetricLine"><span class="orange">⚠</span><span>Hoch</span><b>'+Math.max(open-2,0)+'</b></div><div class="dashMetricLine"><span class="yellow">⚠</span><span>Mittel</span><b>0</b></div></section><section class="dashPanel"><h2>Fällige Prüfungen <button onclick="go(\'maintenance\')">Alle anzeigen →</button></h2><div class="dashMetricLine"><span class="orange">▣</span><span>Diese Woche</span><b>'+vehicles.length+'</b></div><div class="dashMetricLine"><span class="orange">▣</span><span>Nächste Woche</span><b>3</b></div><div class="dashMetricLine"><span class="blue">▣</span><span>In 30 Tagen</span><b>4</b></div></section><section class="dashPanel"><h2>Punkteübersicht</h2><div class="dashDonut"><div><b>'+avg+'</b><small>Durchschnitt</small></div></div><div class="dashLegend"><span class="green">● Gut</span><span class="yellow">● Mittel</span><span class="red">● Kritisch</span></div><button class="dashLink" onclick="go(\'points\')">Punkteübersicht öffnen →</button></section></div><div class="dashGridTwo"><section class="dashPanel"><h2>Aktuelle Meldungen <button onclick="go(\'notifications\')">Alle anzeigen →</button></h2><div class="dashMsg"><span class="red">⚠</span><div><b>Schaden gemeldet</b><small>'+(open?open+' offene Schäden':'Keine offenen Schäden')+'</small></div><small>Heute</small></div><div class="dashMsg"><span class="blue">ⓘ</span><div><b>Kontrolle abgeschlossen</b><small>Abfahrtskontrolle gespeichert</small></div><small>Heute</small></div></section><section class="dashPanel"><h2>Schnellzugriff</h2><div class="dashQuick"><button onclick="go(\'vehicles\')">👥<br>Fahrer hinzufügen</button><button onclick="go(\'vehicles\')">🚚<br>Fahrzeug hinzufügen</button><button onclick="go(\'report\')">⚠<br>Schaden melden</button><button onclick="go(\'maintenance\')">▣<br>Prüfung erstellen</button><button onclick="go(\'ranking\')">📄<br>Bericht erstellen</button></div></section></div></section>')}
function home(){if(dev())return developerHome();if(isDashboardRole())return exactManagementDashboard();if(S.user&&S.user.role==="workshop")return workshopHome();return driverHome()}
function shell(content){var nav;if(dev())nav=[["home","⌂",t("home")],["fleetlive","▦",t("system")],["notifications","◷",t("notifications")],["more","☰",t("more")]];else if(S.user&&S.user.role==="workshop")nav=[["home","⌂",t("home")],["maintenance","🔧",t("maintenancePlanner")],["report","⚠",t("report")],["more","☰",t("more")]];else if(isDashboardRole())nav=[["home","⌂",t("home")],["check","☑",t("departureCheck")],["report","⚠",t("report")],["more","☰",t("more")]];else nav=[["home","⌂",t("home")],["check","☑",t("departureCheck")],["report","⚠",t("report")],["more","☰",t("more")]];return topbar()+'<main class="app ziel-app">'+(S.tab!=="home"?'<button class="secondary backBtn" onclick="back()">← '+t("back")+'</button>':'')+content+'</main><nav class="nav ziel-nav" style="grid-template-columns:repeat('+nav.length+',1fr)">'+nav.map(function(n){return '<button class="'+(S.tab===n[0]?'active':'')+'" onclick="go(\''+n[0]+'\')"><span class="navIcon">'+n[1]+'</span>'+n[2]+'</button>'}).join("")+'</nav>'}
function pointsForm(){if(!canAwardPoints())return "";var drivers=allDrivers();return '<section class="card"><h2>'+t("addPoints")+'</h2><select id="pDriver">'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select><input id="pValue" type="number" placeholder="'+t("points")+'"><input id="pReason" placeholder="'+t("reason")+'"><button onclick="addPoint()">'+t("save")+'</button></section>'}
function addPoint(){if(!canAwardPoints()){alert(t("notAllowed"));return}var driverId=Number(document.getElementById("pDriver").value),value=Number(document.getElementById("pValue").value),reason=(document.getElementById("pReason").value||"").trim();if(!driverId||!value||!reason){alert(t("required"));return}S.points=S.points||[];S.points.unshift({id:Date.now(),driver:driverId,date:new Date().toLocaleDateString(),reason:reason,value:value,by:S.user?S.user.name:""});saveAll();render()}
function pointsPage(){var can=canAwardPoints();var list=(S.points||[]).filter(function(p){return can?true:Number(p.driver)===Number(S.user.id)});var score=can?"-":pointTotal(S.user.id);return shell('<h1 class="sectionTitle">'+t("pointsHistory")+'</h1><section class="card"><h2>'+t("currentScore")+': '+score+'</h2>'+(list.map(function(p){var u=(S.users||[]).find(function(x){return Number(x.id)===Number(p.driver)});return '<div class="row"><span><b>'+(u?u.name:"")+'</b><br><small class="muted">'+p.date+' · '+p.reason+' · '+t("givenBy")+': '+p.by+'</small></span><b>'+(Number(p.value)>0?"+":"")+p.value+'</b></div>'}).join("")||'<p class="muted">'+t("noPoints")+'</p>')+'</section>'+pointsForm())}
function aiDamageScoreByInput(pos,desc,photo){var text=((pos||"")+" "+(desc||"")+" "+(photo||"")).toLowerCase();if(text.indexOf("bremse")>=0||text.indexOf("lenkung")>=0||text.indexOf("unfall")>=0||text.indexOf("kritisch")>=0)return -20;if(text.indexOf("reifen")>=0||text.indexOf("tire")>=0||text.indexOf("ladung")>=0||text.indexOf("sicherung")>=0)return -10;if(text.indexOf("spiegel")>=0||text.indexOf("licht")>=0||text.indexOf("lampe")>=0)return -5;return 0}
function aiDamageClassByScore(points){if(points<=-20)return "Kritisch";if(points<=-10)return "Mittel";if(points<0)return "Leicht";return "Hinweis / keine Punkte"}
function saveDamage(){var vehicle=(document.getElementById("dVehicle")&&document.getElementById("dVehicle").value)||"",pos=(document.getElementById("dPosition")&&document.getElementById("dPosition").value)||"",desc=(document.getElementById("dDesc")&&document.getElementById("dDesc").value)||"",file=document.getElementById("dPhoto"),photo=file&&file.files&&file.files[0]?file.files[0].name:"";if(!vehicle||!pos||!desc){alert(t("required"));return}var recommended=aiDamageScoreByInput(pos,desc,photo);var damage={id:Date.now(),driver:S.user?S.user.id:null,driverName:S.user?S.user.name:"",vehicle:vehicle,position:pos,description:desc,photo:photo,status:"open",workshop:true,aiTrainingLinked:true,source:"driverReport",aiRecommendation:recommended,aiSeverity:aiDamageClassByScore(recommended),aiApprovalStatus:"pending",pointsApplied:false,created:new Date().toLocaleString()};S.damages=S.damages||[];S.damages.unshift(damage);S.aiTraining=S.aiTraining||[];S.aiTraining.unshift({id:damage.id,file:photo,damageClass:pos,severity:damage.aiSeverity,points:recommended,linkedDamageId:damage.id,approvalStatus:"pending",date:new Date().toLocaleString()});saveAll();render()}
function approveAiDamage(id){if(!canApproveAiDamage()){alert(t("notAllowed"));return}var d=(S.damages||[]).find(function(x){return x.id===id});if(!d)return;d.aiApprovalStatus="approved";d.approvedBy=S.user?S.user.name:"";if(!d.pointsApplied&&Number(d.aiRecommendation||0)!==0){S.points=S.points||[];S.points.unshift({id:Date.now(),driver:d.driver,date:new Date().toLocaleDateString(),reason:"KI-Schadenfreigabe: "+(d.position||""),value:Number(d.aiRecommendation||0),by:S.user?S.user.name:""});d.pointsApplied=true}saveAll();render()}
function rejectAiDamage(id){if(!canApproveAiDamage()){alert(t("notAllowed"));return}var d=(S.damages||[]).find(function(x){return x.id===id});if(d){d.aiApprovalStatus="rejected";saveAll();render()}}
function report(){var canReport=!!S.user&&(S.user.role==="driver"||isDashboardRole()||mExtra("driver"));var opts=(S.vehicles||[]).map(function(v){return '<option value="'+v.name+' '+v.plate+'">'+v.name+' · '+v.plate+'</option>'}).join("");var form=canReport?'<section class="card"><h2>'+t("reportDamage")+'</h2><p class="muted">Foto hochladen, Schaden beschreiben. Die KI erstellt automatisch eine Punkteempfehlung, die erst durch Chef/Fuhrpark/Stellvertretung freigegeben wird.</p><select id="dVehicle">'+opts+'</select><input id="dPosition" placeholder="'+t("position")+'"><textarea id="dDesc" placeholder="'+t("description")+'"></textarea><input id="dPhoto" type="file" accept="image/*"><button onclick="saveDamage()">'+t("save")+'</button></section>':"";return shell(form+damageList())}
function damageList(){var visible=(S.damages||[]).filter(function(d){return admin()||work()||isChefFullAccess()||(S.user&&Number(d.driver)===Number(S.user.id))});return '<section class="card"><h2>'+t("damageList")+'</h2>'+(visible.map(function(d){var approval=d.aiApprovalStatus||"pending";var ai='<br>🧠 KI-Punkteempfehlung: '+(Number(d.aiRecommendation||0)>0?"+":"")+Number(d.aiRecommendation||0)+' Punkte · Freigabe: '+approval;var controls=(canApproveAiDamage()&&approval==="pending")?'<br><button onclick="approveAiDamage('+d.id+')">✅ Freigeben</button><button class="secondary" onclick="rejectAiDamage('+d.id+')">✖ Ablehnen</button>':"";return '<div class="row"><span><b>'+(d.vehicle||"-")+'</b><br><small class="muted">'+(d.position||"")+' · '+(d.description||"")+' · '+(d.photo||"")+' · '+statusText(d.status)+ai+'<br>🔧 Werkstatt verknüpft</small></span><span><button class="secondary" onclick="progressDamage('+d.id+')">'+t("markProgress")+'</button><button onclick="toggleDamage('+d.id+')">'+(d.status==="done"?t("reopen"):t("markDone"))+'</button>'+controls+'</span></div>'}).join("")||'<p class="muted">'+t("noReports")+'</p>')+'</section>'}
function inspectionPdfHtml(record){return '<html><head><title>Abfahrtskontrolle</title></head><body><h1>Abfahrtskontrolle</h1><p>'+record.date+'</p><p><b>Fahrer:</b> '+record.driverName+'</p><p><b>Fahrzeug:</b> '+record.vehicle+'</p></body></html>'}
function ensurePdfArchive(){S.pdfArchive=S.pdfArchive||mLoad("fc_v17_pdf_archive",[]);return S.pdfArchive}
function archiveInspectionPdf(record){ensurePdfArchive();S.pdfArchive.unshift({id:Date.now(),inspectionId:record.id,driver:record.driver,driverName:record.driverName,vehicle:record.vehicle,date:record.date,pdfHtml:inspectionPdfHtml(record),created:new Date().toLocaleString(),visibleFor:"deputy"});mSave("fc_v17_pdf_archive",S.pdfArchive)}
function queueInspectionMail(record){S.mailQueue=S.mailQueue||[];S.mailQueue.unshift({id:Date.now(),to:MAIL_TO,subject:"Abfahrtskontrolle "+(record.vehicle||"")+" "+(record.date||""),type:"inspection_pdf",inspectionId:record.id,status:"prepared_backend_required",pdfHtml:inspectionPdfHtml(record),created:new Date().toLocaleString()});archiveInspectionPdf(record);saveAll()}
function deputyPdfArchivePage(){if(!isDeputyRole())return shell('<section class="card"><h2>'+t("notAllowed")+'</h2></section>');var list=ensurePdfArchive();return shell('<h1 class="sectionTitle">PDF-Archiv Abfahrtskontrollen</h1><section class="card"><p class="muted">Vorübergehendes Archiv bis zum Livebetrieb.</p>'+(list.map(function(p){return '<div class="row"><span><b>'+p.driverName+'</b><br><small class="muted">'+p.vehicle+' · '+p.date+'</small></span><button onclick="openArchivedPdf('+p.id+')">PDF ansehen</button></div>'}).join("")||'<p class="muted">Noch keine PDF-Berichte vorhanden.</p>')+'</section>')}
function openArchivedPdf(id){var p=ensurePdfArchive().find(function(x){return x.id===id});if(!p)return;var w=window.open("", "_blank");if(w&&w.document){w.document.write(p.pdfHtml||"");w.document.close()}}
function initSig(){var c=document.getElementById("sig");if(!c)return;var ctx=c.getContext("2d");ctx.lineWidth=3;ctx.lineCap="round";ctx.strokeStyle="#111";var drawing=false,last=null;function pos(e){var r=c.getBoundingClientRect();var p=e.touches&&e.touches[0]?e.touches[0]:e;return {x:(p.clientX-r.left)*(c.width/r.width),y:(p.clientY-r.top)*(c.height/r.height)}}function start(e){drawing=true;last=pos(e);if(e.preventDefault)e.preventDefault()}function move(e){if(!drawing)return;var p=pos(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;try{S.sig=c.toDataURL("image/png")}catch(err){};if(e.preventDefault)e.preventDefault()}function end(e){drawing=false;try{S.sig=c.toDataURL("image/png")}catch(err){}}c.onmousedown=start;c.onmousemove=move;c.onmouseup=end;c.onmouseleave=end;c.ontouchstart=start;c.ontouchmove=move;c.ontouchend=end}
function clearSig(){var c=document.getElementById("sig");if(c)c.getContext("2d").clearRect(0,0,c.width,c.height);S.sig=""}
function check(){if(!canDoInspection())return shell('<section class="card"><h2>'+t("notAllowed")+'</h2></section>');ensurePilotVehicle();var av=(S.user&&S.user.role==="driver"&&!canAwardPoints())?driverSelectableVehicles():(S.vehicles||[]);if(!av.length)av=S.vehicles||[];var labels=CHECKS[S.lang]||CHECKS.de;var options=av.map(function(v){return '<option value="'+v.id+'" '+(S.activeVehicle===v.id?'selected':'')+'>'+v.name+' · '+v.plate+'</option>'}).join("");return shell('<h1 class="sectionTitle">'+t("departureCheck")+'</h1><section class="card warn"><b>'+t("mustCheck")+'</b><p>'+t("laborNotice")+'</p></section><section class="card"><label>'+t("vehicle")+'<select id="checkVehicle">'+options+'</select></label></section><section class="card">'+labels.map(function(x,i){return '<label class="checkrow"><input type="checkbox" id="chk'+i+'" '+(S.checks[i]?'checked':'')+' onchange="S.checks['+i+']=this.checked"> <span>'+x+'</span></label><textarea id="cmt'+i+'" placeholder="Kommentar optional" oninput="S.comments['+i+']=this.value">'+(S.comments[i]||'')+'</textarea>'}).join("")+'</section><section class="card"><h2>'+t("damagePhotos")+'</h2><input id="damagePhotos" type="file" accept="image/*" multiple></section><section class="card"><h2>'+t("signature")+'</h2><canvas id="sig" width="600" height="240"></canvas><button class="secondary" onclick="clearSig()">'+t("clear")+'</button></section><button class="lm-primary primary" onclick="completeCheck('+labels.length+')">'+t("complete")+'</button>')}
function completeCheck(n){var vehicleId=Number((document.getElementById("checkVehicle")||{}).value||0);if(!vehicleId){alert(t("required"));return}for(var i=0;i<n;i++){var el=document.getElementById("chk"+i);var checked=el?el.checked:S.checks[i];if(!checked){alert("Bitte alle Pflichtfelder ausfüllen.");return}S.checks[i]=true}var v=(S.vehicles||[]).find(function(x){return x.id===vehicleId});var sigCanvas=document.getElementById("sig");if(sigCanvas&&!S.sig){try{S.sig=sigCanvas.toDataURL("image/png")}catch(e){}}var photos=document.getElementById("damagePhotos");var photoNames=photos&&photos.files?Array.from(photos.files).map(function(f){return f.name}):[];var labels=CHECKS[S.lang]||CHECKS.de;var record={id:Date.now(),driver:S.user.id,driverName:S.user.name,vehicleId:vehicleId,vehicle:v?(v.name+" "+v.plate):"",date:new Date().toLocaleString(),checks:labels.map(function(label,i){return {label:label,checked:true,comment:S.comments[i]||""}}),photos:photoNames,signature:S.sig||""};S.inspections=S.inspections||[];S.inspections.push(record);queueInspectionMail(record);saveAll();S.checks={};S.comments={};S.sig="";alert("Abfahrtskontrolle abgeschlossen. PDF wurde automatisch für den Versand vorbereitet.");S.tab="home";render()}
function costsPage(){var costs=S.costs||[],vehicles=S.vehicles||[];var total=costs.reduce(function(a,c){return a+Number(c.amount||0)},0);var grouped={};costs.forEach(function(c){var k=c.vehicle||c.vehicleId||0;grouped[k]=(grouped[k]||0)+Number(c.amount||0)});var rows=Object.keys(grouped).map(function(k){var v=vehicles.find(function(x){return String(x.id)===String(k)});return '<div class="row"><span><b>'+(v?v.name+' · '+v.plate:'Unbekannt')+'</b></span><b>'+grouped[k].toFixed(2)+' €</b></div>'}).join("");var options=vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("");var form=canAwardPoints()?'<section class="card"><h2>Kosten hinzufügen</h2><select id="cVehicle">'+options+'</select><input id="cCat" placeholder="Kategorie"><input id="cAmount" type="number" step="0.01" placeholder="Betrag"><textarea id="cNote" placeholder="'+t("comment")+'"></textarea><button onclick="addCost()">'+t("save")+'</button></section>':"";return shell('<h1 class="sectionTitle">Kostenanalyse</h1><section class="card"><h2>Kostenübersicht</h2><div class="row"><span>Gesamt</span><b>'+total.toFixed(2)+' €</b></div>'+rows+'</section>'+form)}
function more(){var buttons='';buttons+='<button onclick="go(\'license\')">🪪 '+t("licenseCheck")+' <span>›</span></button>';buttons+='<button onclick="go(\'documents\')">📂 '+t("documentFolder")+' <span>›</span></button>';if(admin()||work())buttons+='<button onclick="go(\'maintenance\')">🛠 '+t("maintenancePlanner")+' <span>›</span></button>';if(admin())buttons+='<button onclick="go(\'costs\')">💶 Kostenanalyse <span>›</span></button>';buttons+='<button onclick="go(\'aiDamage\')">🤖 '+t("aiDamageCheck")+' <span>›</span></button>';if(admin()||dev())buttons+='<button onclick="go(\'aiTraining\')">🧠 '+t("aiTraining")+' <span>›</span></button>';if(isDeputyRole())buttons+='<button onclick="go(\'pdfArchive\')">📄 PDF-Archiv Abfahrtskontrollen <span>›</span></button>';return shell('<section class="rolePhone settingsPanel"><div class="phoneGreeting"><span>'+t("settings")+'</span></div><h2>'+t("settings")+'</h2><label>'+t("language")+'<select onchange="setLang(this.value)">'+LANG.map(function(l){return '<option value="'+l[0]+'" '+(S.lang===l[0]?"selected":"")+'>'+l[1]+'</option>'}).join("")+'</select></label><label>'+t("mode")+'<select onchange="setTheme(this.value)"><option value="light" '+(S.theme==="light"?"selected":"")+'>'+t("light")+'</option><option value="dark" '+(S.theme==="dark"?"selected":"")+'>'+t("dark")+'</option></select></label><div class="settingsList">'+buttons+'</div><button class="logoutAction" onclick="logout()">↩ '+t("logout")+'</button></section>')}

function masterSafePage(title){return function(){return shell('<section class="card"><h2>'+title+'</h2><p class="muted">Bereich ist vorbereitet.</p></section>')}}
if(typeof damageBonusPage==="undefined")var damageBonusPage=masterSafePage("Bonus Schadensfreiheit");
if(typeof damageSummaryPage==="undefined")var damageSummaryPage=masterSafePage("Schadensübersicht");
if(typeof aiDamagePage==="undefined")var aiDamagePage=masterSafePage("KI-Schadenprüfung");
if(typeof aiTrainingPage==="undefined")var aiTrainingPage=masterSafePage("KI-Trainingsdaten");
if(typeof fleetLivePage==="undefined")var fleetLivePage=masterSafePage("Fuhrpark Live");
if(typeof rankingPage==="undefined")var rankingPage=masterSafePage("Ranking");

function render(){masterNormalizeUsers();document.body.classList.toggle("dark",S.theme==="dark");var routes={home:home,vehicles:vehicles,check:check,report:report,more:more,status:statusPage,points:pointsPage,safety:safetyPage,notifications:notificationsPage,license:licensePage,fleetlive:fleetLivePage,maintenance:maintenancePage,costs:costsPage,documents:documentsPage,ranking:rankingPage,damageSummary:damageSummaryPage,damageBonus:damageBonusPage,aiDamage:aiDamagePage,aiTraining:aiTrainingPage,pdfArchive:deputyPdfArchivePage,settings:more};var root=document.getElementById("root");if(!S.user){root.innerHTML=loginView();return}root.innerHTML=(routes[S.tab]||home)();setTimeout(function(){if(S.tab==="check")initSig()},50)}
masterNormalizeUsers();
render();


/* === V18.4 i18n function overrides === */
function dashStatus(d){var done=(S.inspections||[]).some(function(i){return Number(i.driver)===Number(d.id)});if(done)return '<span class="dashStatus green">'+mt('unterwegs')+'</span>';if(d.status==="red")return '<span class="dashStatus red">'+mt('open')+'</span>';return '<span class="dashStatus yellow">'+mt('pause')+'</span>'}
function dashOpenChecks(){return allDrivers().slice(0,5).map(function(d,i){var v=(S.vehicles||[]).find(function(x){return Number(x.assigned)===Number(d.id)})||(S.vehicles||[])[i]||{};var checked=(S.inspections||[]).some(function(ins){return Number(ins.driver)===Number(d.id)});var label=checked?mt('today'):(i===0?mt('overdue'):(i===1?mt('today'):mt('tomorrow')));var cls=label===mt('overdue')?'red':(label===mt('today')?'yellow':'blue');return '<div class="dashListRow"><span class="dashPlate">'+(v.plate||('B-'+(1000+i)))+'</span><span>'+d.name+'</span><span class="dashStatus '+cls+'">'+label+'</span></div>'}).join("")}
function exactManagementDashboard(){var drivers=allDrivers(),vehicles=S.vehicles||[],open=(S.damages||[]).filter(function(d){return d.status!=="done"}).length;var avg=drivers.length?Math.round(drivers.reduce(function(a,d){return a+Number(pointTotal(d.id)||d.points||0)},0)/drivers.length):0;var name=(S.user&&S.user.name?S.user.name.split(" ")[0]:"");var rows=drivers.slice(0,5).map(function(d){return '<div class="dashListRow"><span class="dashAvatar">👤</span><span><b>'+d.name+'</b></span>'+dashStatus(d)+'<span class="dashPoint">'+(pointTotal(d.id)||d.points||0)+'</span></div>'}).join("");return shell('<section class="exactDash"><div class="dashHero"><div><h1>'+mt('goodMorning')+'<br>'+name+'!</h1><p>'+mt('fleetOverview')+'</p></div><div class="dashClock"><small>Dienstag, 20. Mai 2025</small><b>08:24 Uhr</b></div></div><div class="dashKpis"><div class="dashKpi"><span>'+mt('driversTotal')+'</span><div><i>👥</i><b>'+drivers.length+'</b></div><small class="green">'+mt('active')+': '+drivers.length+'</small></div><div class="dashKpi"><span>'+mt('vehiclesTotal')+'</span><div><i>🚚</i><b>'+vehicles.length+'</b></div><small class="blue">'+mt('inUse')+': '+Math.max(vehicles.length-1,0)+'</small></div><div class="dashKpi"><span>'+mt('openDamages')+'</span><div><i>⚠</i><b>'+open+'</b></div><small class="red">'+mt('urgent')+': '+Math.min(open,2)+'</small></div><div class="dashKpi"><span>'+mt('dueChecks')+'</span><div><i>▣</i><b>'+vehicles.length+'</b></div><small class="orange">'+mt('thisWeek')+'</small></div></div><div class="dashGridTwo"><section class="dashPanel"><h2>'+mt('driverStatus')+' <button onclick="go(\'vehicles\')">'+mt('showAll')+' →</button></h2>'+rows+'<button class="dashLink" onclick="go(\'vehicles\')">'+mt('showAllDrivers')+' →</button></section><section class="dashPanel"><h2>'+mt('openControls')+' <button onclick="go(\'check\')">'+mt('showAll')+' →</button></h2>'+dashOpenChecks()+'<button class="dashLink" onclick="go(\'check\')">'+mt('showAllControls')+' →</button></section></div><div class="dashGridThree"><section class="dashPanel"><h2>'+mt('openDamages')+' <button onclick="go(\'report\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="red">⚠</span><span>'+mt('urgent')+'</span><b>'+Math.min(open,2)+'</b></div><div class="dashMetricLine"><span class="orange">⚠</span><span>'+mt('high')+'</span><b>'+Math.max(open-2,0)+'</b></div><div class="dashMetricLine"><span class="yellow">⚠</span><span>'+mt('medium')+'</span><b>0</b></div></section><section class="dashPanel"><h2>'+mt('dueChecks')+' <button onclick="go(\'maintenance\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('thisWeek')+'</span><b>'+vehicles.length+'</b></div><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('nextWeek')+'</span><b>3</b></div><div class="dashMetricLine"><span class="blue">▣</span><span>'+mt('in30Days')+'</span><b>4</b></div></section><section class="dashPanel"><h2>'+mt('pointsOverview')+'</h2><div class="dashDonut"><div><b>'+avg+'</b><small>'+mt('average')+'</small></div></div><div class="dashLegend"><span class="green">● '+mt('good')+'</span><span class="yellow">● '+mt('medium')+'</span><span class="red">● '+mt('critical')+'</span></div><button class="dashLink" onclick="go(\'points\')">'+mt('openPoints')+' →</button></section></div><div class="dashGridTwo"><section class="dashPanel"><h2>'+mt('currentMessages')+' <button onclick="go(\'notifications\')">'+mt('showAll')+' →</button></h2><div class="dashMsg"><span class="red">⚠</span><div><b>'+mt('damageReported')+'</b><small>'+(open?open+' '+mt('openDamages'):mt('noOpenDamages'))+'</small></div><small>'+mt('today')+'</small></div><div class="dashMsg"><span class="blue">ⓘ</span><div><b>'+mt('controlCompleted')+'</b><small>'+mt('departureSaved')+'</small></div><small>'+mt('today')+'</small></div></section><section class="dashPanel"><h2>'+mt('quickAccess')+'</h2><div class="dashQuick"><button onclick="go(\'vehicles\')">👥<br>'+mt('addDriver')+'</button><button onclick="go(\'vehicles\')">🚚<br>'+mt('addVehicle')+'</button><button onclick="go(\'report\')">⚠<br>'+mt('reportDamageQuick')+'</button><button onclick="go(\'maintenance\')">▣<br>'+mt('createInspection')+'</button><button onclick="go(\'ranking\')">📄<br>'+mt('createReport')+'</button></div></section></div></section>')}
function saveDamage(){var vehicle=(document.getElementById("dVehicle")&&document.getElementById("dVehicle").value)||"",pos=(document.getElementById("dPosition")&&document.getElementById("dPosition").value)||"",desc=(document.getElementById("dDesc")&&document.getElementById("dDesc").value)||"",file=document.getElementById("dPhoto"),photo=file&&file.files&&file.files[0]?file.files[0].name:"";if(!vehicle||!pos||!desc){alert(t("required"));return}var recommended=aiDamageScoreByInput(pos,desc,photo);var damage={id:Date.now(),driver:S.user?S.user.id:null,driverName:S.user?S.user.name:"",vehicle:vehicle,position:pos,description:desc,photo:photo,status:"open",workshop:true,aiTrainingLinked:true,source:"driverReport",aiRecommendation:recommended,aiSeverity:aiDamageClassByScore(recommended),aiApprovalStatus:"pending",pointsApplied:false,created:new Date().toLocaleString()};S.damages=S.damages||[];S.damages.unshift(damage);S.aiTraining=S.aiTraining||[];S.aiTraining.unshift({id:damage.id,file:photo,damageClass:pos,severity:damage.aiSeverity,points:recommended,linkedDamageId:damage.id,approvalStatus:"pending",date:new Date().toLocaleString()});saveAll();alert(mt('damageSavedPending'));render()}
function report(){var canReport=!!S.user&&(S.user.role==="driver"||isDashboardRole()||mExtra("driver"));var opts=(S.vehicles||[]).map(function(v){return '<option value="'+v.name+' '+v.plate+'">'+v.name+' · '+v.plate+'</option>'}).join("");var form=canReport?'<section class="card"><h2>'+t("reportDamage")+'</h2><p class="muted">'+mt('aiDamageInfo')+'</p><select id="dVehicle">'+opts+'</select><input id="dPosition" placeholder="'+t("position")+'"><textarea id="dDesc" placeholder="'+t("description")+'"></textarea><input id="dPhoto" type="file" accept="image/*"><button onclick="saveDamage()">'+t("save")+'</button></section>':"";return shell(form+damageList())}
function damageList(){var visible=(S.damages||[]).filter(function(d){return admin()||work()||isChefFullAccess()||(S.user&&Number(d.driver)===Number(S.user.id))});return '<section class="card"><h2>'+t("damageList")+'</h2>'+(visible.map(function(d){var approval=d.aiApprovalStatus||"pending";var ai='<br>🧠 '+mt('aiRecommendation')+': '+(Number(d.aiRecommendation||0)>0?"+":"")+Number(d.aiRecommendation||0)+' '+t('points')+' · '+mt('approval')+': '+mt(approval);var controls=(canApproveAiDamage()&&approval==="pending")?'<br><button onclick="approveAiDamage('+d.id+')">✅ '+mt('approve')+'</button><button class="secondary" onclick="rejectAiDamage('+d.id+')">✖ '+mt('reject')+'</button>':"";return '<div class="row"><span><b>'+(d.vehicle||"-")+'</b><br><small class="muted">'+(d.position||"")+' · '+(d.description||"")+' · '+(d.photo||"")+' · '+statusText(d.status)+ai+'<br>🔧 '+mt('workshopLinked')+'</small></span><span><button class="secondary" onclick="progressDamage('+d.id+')">'+t("markProgress")+'</button><button onclick="toggleDamage('+d.id+')">'+(d.status==="done"?t("reopen"):t("markDone"))+'</button>'+controls+'</span></div>'}).join("")||'<p class="muted">'+t("noReports")+'</p>')+'</section>'}
function deputyPdfArchivePage(){if(!isDeputyRole())return shell('<section class="card"><h2>'+mt('notAllowed')+'</h2></section>');var list=ensurePdfArchive();return shell('<h1 class="sectionTitle">'+mt('pdfArchive')+'</h1><section class="card"><p class="muted">'+mt('temporaryArchive')+'</p>'+(list.map(function(p){return '<div class="row"><span><b>'+p.driverName+'</b><br><small class="muted">'+p.vehicle+' · '+p.date+'</small></span><button onclick="openArchivedPdf('+p.id+')">'+mt('viewPdf')+'</button></div>'}).join("")||'<p class="muted">'+mt('noPdfReports')+'</p>')+'</section>')}
function completeCheck(n){var vehicleId=Number((document.getElementById("checkVehicle")||{}).value||0);if(!vehicleId){alert(t("required"));return}for(var i=0;i<n;i++){var el=document.getElementById("chk"+i);var checked=el?el.checked:S.checks[i];if(!checked){alert(mt('allRequired'));return}S.checks[i]=true}var v=(S.vehicles||[]).find(function(x){return x.id===vehicleId});var sigCanvas=document.getElementById("sig");if(sigCanvas&&!S.sig){try{S.sig=sigCanvas.toDataURL("image/png")}catch(e){}}var photos=document.getElementById("damagePhotos");var photoNames=photos&&photos.files?Array.from(photos.files).map(function(f){return f.name}):[];var labels=CHECKS[S.lang]||CHECKS.de;var record={id:Date.now(),driver:S.user.id,driverName:S.user.name,vehicleId:vehicleId,vehicle:v?(v.name+" "+v.plate):"",date:new Date().toLocaleString(),checks:labels.map(function(label,i){return {label:label,checked:true,comment:S.comments[i]||""}}),photos:photoNames,signature:S.sig||""};S.inspections=S.inspections||[];S.inspections.push(record);queueInspectionMail(record);saveAll();S.checks={};S.comments={};S.sig="";alert(mt('pdfPrepared'));S.tab="home";render()}
function costsPage(){var costs=S.costs||[],vehicles=S.vehicles||[];var total=costs.reduce(function(a,c){return a+Number(c.amount||0)},0);var grouped={};costs.forEach(function(c){var k=c.vehicle||c.vehicleId||0;grouped[k]=(grouped[k]||0)+Number(c.amount||0)});var rows=Object.keys(grouped).map(function(k){var v=vehicles.find(function(x){return String(x.id)===String(k)});return '<div class="row"><span><b>'+(v?v.name+' · '+v.plate:mt('unknown'))+'</b></span><b>'+grouped[k].toFixed(2)+' €</b></div>'}).join("");var options=vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("");var form=canAwardPoints()?'<section class="card"><h2>'+mt('addCost')+'</h2><select id="cVehicle">'+options+'</select><input id="cCat" placeholder="'+mt('category')+'"><input id="cAmount" type="number" step="0.01" placeholder="'+mt('amount')+'"><textarea id="cNote" placeholder="'+t("comment")+'"></textarea><button onclick="addCost()">'+t("save")+'</button></section>':"";return shell('<h1 class="sectionTitle">'+mt('costAnalysis')+'</h1><section class="card"><h2>'+mt('costOverview')+'</h2><div class="row"><span>'+mt('total')+'</span><b>'+total.toFixed(2)+' €</b></div>'+rows+'</section>'+form)}


/* === MASTER RELEASE V18.5 FAHRER FAHRZEUG FIX === */

/* Klare Rollen: reine Fahrer dürfen nur Fahrerfunktionen sehen. */
function masterNormalizeUsers(){
 S.users=S.users||[];
 var required=[
  {id:1,name:"Marcel Hoppe",login:"Hoppe.M",password:"Besen",role:"driver",extraRoles:[],language:"de",points:85,status:"green"},
  {id:2,name:"Pilot Fahrer 2",login:"Fahrer.2",password:"Pilot2",role:"driver",extraRoles:[],language:"de",points:0,status:"green"},
  {id:991,name:"Marcel Hoppe Fuhrpark",login:"Marcel",password:"Anhänger",role:"driver",extraRoles:["fleet"],language:"de",points:0,status:"green"},
  {id:992,name:"Sascha Thollembeek",login:"Sascha",password:"Schraubenschlüssel",role:"driver",extraRoles:["boss","workshop","deputy"],language:"de",points:0,status:"green"},
  {id:993,name:"Tamara",login:"Tamara",password:"Sternenhimmel",role:"boss",extraRoles:["fleet","workshop","driver"],language:"de",points:0,status:"green"},
  {id:994,name:"Hidir Daglioglu",login:"Hidir Daglioglu",password:"Einhorn",role:"boss",extraRoles:["fleet","workshop"],language:"de",points:0,status:"green"},
  {id:800,name:"Chef",login:"Chef",password:"Wassermelonen",role:"boss",language:"de",points:0,status:"green"},
  {id:910,name:"Fuhrparkmanagement",login:"fuhrpark",password:"demo",role:"fleet",language:"de",points:0,status:"green"},
  {id:900,name:"Werkstatt",login:"Werkstatt",password:"Eisbecher",role:"workshop",language:"de",points:0,status:"green"},
  {id:999,name:"Entwickler",login:"Entwickler",password:"Laubblätter",role:"developer",language:"de",points:0,status:"green"}
 ];
 required.forEach(function(r){
   var f=S.users.find(function(u){
    return Number(u.id)===Number(r.id)||
      String(u.login||"").trim().toLowerCase()===String(r.login).trim().toLowerCase()||
      (r.login==="Hoppe.M"&&String(u.login||"").trim().toLowerCase()==="hopper.m");
   });
   if(f){Object.keys(r).forEach(function(k){f[k]=r[k]})}else{S.users.push(r)}
 });
 /* alte falsche Vollzugriffe bei reinen Fahrerzugängen entfernen */
 S.users.forEach(function(u){
   if(String(u.login||"").toLowerCase()==="hoppe.m"||String(u.login||"").toLowerCase()==="hopper.m"||String(u.login||"").toLowerCase()==="fahrer.2"){
     u.role="driver";u.extraRoles=[];
   }
 });
}

/* Alias Hopper.M akzeptieren, aber als reinen Fahrer Hoppe.M anmelden. */
function login(e){
 if(e&&e.preventDefault)e.preventDefault();
 masterNormalizeUsers();
 var n=(document.getElementById("loginName")&&document.getElementById("loginName").value||"").trim().toLowerCase();
 var p=(document.getElementById("loginPass")&&document.getElementById("loginPass").value||"").trim();
 if(n==="hopper.m")n="hoppe.m";
 var u=(S.users||[]).find(function(x){return String(x.login||x.user||"").trim().toLowerCase()===n&&String(x.password||x.pass||"").trim()===p});
 if(!u){alert(t("loginFailed"));return}
 S.user=Object.assign({},u);
 S.lang=mLoad("fc_v17_lang",u.language||"de");
 S.tab="home";
 var av=(S.vehicles||[]).filter(function(v){return Number(v.assigned)===Number(S.user.id)});
 if(av[0])S.activeVehicle=av[0].id;
 saveAll();
 render();
}

function isPureDriver(){
 return !!(S.user&&S.user.role==="driver"&&(!S.user.extraRoles||S.user.extraRoles.length===0));
}

function canAwardPoints(){return !!(S.user&&!isPureDriver()&&(S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||S.user.role==="admin"||mExtra("boss")||mExtra("fleet")||mExtra("deputy")||mExtra("admin")))}
function canApproveAiDamage(){return canAwardPoints()}
function isChefFullAccess(){return !!(S.user&&!isPureDriver()&&(S.user.role==="boss"||S.user.role==="admin"||mExtra("boss")||mExtra("admin")))}
function isDashboardRole(){return !!(S.user&&!isPureDriver()&&(S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||mExtra("boss")||mExtra("fleet")||mExtra("deputy")))}
function canDoInspection(){return !!(S.user&&(S.user.role==="driver"||S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||S.user.role==="admin"||mExtra("driver")||mExtra("boss")||mExtra("fleet")||mExtra("deputy")||mExtra("admin")))}
function admin(){return !!(S.user&&!isPureDriver()&&(S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="developer"||S.user.role==="admin"||mExtra("boss")||mExtra("fleet")||mExtra("developer")||mExtra("admin")))}
function work(){return !!(S.user&&!isPureDriver()&&(S.user.role==="workshop"||mExtra("workshop")||isChefFullAccess()))}

function home(){
 if(dev())return developerHome();
 if(isDashboardRole())return exactManagementDashboard();
 if(S.user&&S.user.role==="workshop")return workshopHome();
 return driverHome();
}

function shell(content){
 var nav;
 if(dev())nav=[["home","⌂",t("home")],["fleetlive","▦",t("system")],["notifications","◷",t("notifications")],["more","☰",t("more")]];
 else if(S.user&&S.user.role==="workshop")nav=[["home","⌂",t("home")],["maintenance","🔧",t("maintenancePlanner")],["report","⚠",t("report")],["more","☰",t("more")]];
 else if(isDashboardRole())nav=[["home","⌂",t("home")],["check","☑",t("departureCheck")],["report","⚠",t("report")],["more","☰",t("more")]];
 else nav=[["home","⌂",t("home")],["check","☑",t("departureCheck")],["report","⚠",t("report")],["more","☰",t("more")]];
 return topbar()+'<main class="app ziel-app">'+(S.tab!=="home"?'<button class="secondary backBtn" onclick="back()">← '+t("back")+'</button>':'')+content+'</main><nav class="nav ziel-nav" style="grid-template-columns:repeat('+nav.length+',1fr)">'+nav.map(function(n){return '<button class="'+(S.tab===n[0]?'active':'')+'" onclick="go(\''+n[0]+'\')"><span class="navIcon">'+n[1]+'</span>'+n[2]+'</button>'}).join("")+'</nav>';
}

/* Fahrzeug-/Pilotfahrzeug-Eintragung inkl. HU/TÜV/SP/Tachoprüfung als Datum. */
function vehicleForm(){
 if(!admin())return "";
 var drivers=allDrivers();
 return '<section class="card"><h2>Pilotfahrzeug / Kombination eintragen</h2>'+
 '<input id="vName" placeholder="Fahrzeug / Anhänger / Kombination">'+
 '<input id="vPlate" placeholder="Kennzeichen">'+
 '<select id="vType"><option value="vehicle">Fahrzeug</option><option value="trailer">Anhänger</option><option value="combo">Kombination</option></select>'+
 '<select id="vAssigned"><option value="">nicht zugewiesen</option>'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select>'+
 '<label>HU / TÜV <input id="vHu" type="date"></label>'+
 '<label>SP <input id="vSp" type="date"></label>'+
 '<label>Tachoprüfung <input id="vTacho" type="date"></label>'+
 '<button onclick="addVehicle()">'+t("save")+'</button></section>';
}

function addVehicle(){
 if(!admin()){alert(mt("notAllowed"));return}
 var name=(document.getElementById("vName")&&document.getElementById("vName").value||"").trim();
 var plate=(document.getElementById("vPlate")&&document.getElementById("vPlate").value||"").trim();
 var type=(document.getElementById("vType")&&document.getElementById("vType").value)||"vehicle";
 var assignedRaw=(document.getElementById("vAssigned")&&document.getElementById("vAssigned").value)||"";
 var hu=(document.getElementById("vHu")&&document.getElementById("vHu").value)||"";
 var sp=(document.getElementById("vSp")&&document.getElementById("vSp").value)||"";
 var tacho=(document.getElementById("vTacho")&&document.getElementById("vTacho").value)||"";
 if(!name||!plate){alert(t("required"));return}
 S.vehicles=S.vehicles||[];
 S.vehicles.unshift({
   id:Date.now(),
   name:name,
   plate:plate,
   type:type,
   assigned:assignedRaw?Number(assignedRaw):null,
   hu:hu,
   tuv:hu,
   sp:sp,
   tacho:tacho,
   created:new Date().toLocaleString()
 });
 saveAll();
 render();
}

function vehicles(){
 var list=(S.vehicles||[]).filter(function(v){return admin()||work()||isDashboardRole()||!v.assigned||(S.user&&Number(v.assigned)===Number(S.user.id))});
 return shell('<h1 class="sectionTitle">'+t("vehicles")+'</h1>'+vehicleForm()+
 '<section class="card"><h2>Fahrzeuge / Pilotfahrzeuge</h2>'+
 (list.map(function(v){
   var u=(S.users||[]).find(function(x){return Number(x.id)===Number(v.assigned)});
   return '<div class="row"><span><b>'+v.name+' · '+v.plate+'</b><br><small class="muted">Typ: '+(v.type||"Fahrzeug")+' · Fahrer: '+(u?u.name:"nicht zugewiesen")+'<br>HU/TÜV: '+(v.hu||v.tuv||"-")+' · SP: '+(v.sp||"-")+' · Tachoprüfung: '+(v.tacho||"-")+'</small></span><span>'+deadlineBadge(v.hu||v.tuv)+' '+deadlineBadge(v.sp)+' '+deadlineBadge(v.tacho)+'</span></div>';
 }).join("")||'<p class="muted">'+t("noData")+'</p>')+'</section>');
}

/* render erneut binden */
function render(){
 masterNormalizeUsers();
 document.body.classList.toggle("dark",S.theme==="dark");
 var routes={home:home,vehicles:vehicles,check:check,report:report,more:more,status:statusPage,points:pointsPage,safety:safetyPage,notifications:notificationsPage,license:licensePage,fleetlive:fleetLivePage,maintenance:maintenancePage,costs:costsPage,documents:documentsPage,ranking:rankingPage,damageSummary:damageSummaryPage,damageBonus:damageBonusPage,aiDamage:aiDamagePage,aiTraining:aiTrainingPage,pdfArchive:deputyPdfArchivePage,settings:more};
 var root=document.getElementById("root");
 if(!S.user){root.innerHTML=loginView();return}
 root.innerHTML=(routes[S.tab]||home)();
 setTimeout(function(){if(S.tab==="check")initSig()},50);
}
masterNormalizeUsers();


/* === FINAL MASTER RELEASE V18.6 CLOCK + CONSOLIDATION === */

function getCurrentDateTime(){
 var lang=S.lang||mLoad("fc_v17_lang","de");
 var localeMap={de:"de-DE",en:"en-GB",tr:"tr-TR",pl:"pl-PL",ro:"ro-RO",ru:"ru-RU",uk:"uk-UA",ar:"ar-SA"};
 var locale=localeMap[lang]||"de-DE";
 var now=new Date();
 return {
  date:new Intl.DateTimeFormat(locale,{weekday:"long",day:"2-digit",month:"long",year:"numeric",timeZone:"Europe/Berlin"}).format(now),
  time:new Intl.DateTimeFormat(locale,{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Berlin"}).format(now)
 };
}

function exactManagementDashboard(){
 var drivers=allDrivers(),vehicles=S.vehicles||[],open=(S.damages||[]).filter(function(d){return d.status!=="done"}).length;
 var avg=drivers.length?Math.round(drivers.reduce(function(a,d){return a+Number(pointTotal(d.id)||d.points||0)},0)/drivers.length):0;
 var name=(S.user&&S.user.name?S.user.name.split(" ")[0]:"");
 var current=getCurrentDateTime();
 var rows=drivers.slice(0,5).map(function(d){
   return '<div class="dashListRow"><span class="dashAvatar">👤</span><span><b>'+d.name+'</b></span>'+dashStatus(d)+'<span class="dashPoint">'+(pointTotal(d.id)||d.points||0)+'</span></div>';
 }).join("");
 return shell('<section class="exactDash">'+
 '<div class="dashHero"><div><h1>'+mt('goodMorning')+'<br>'+name+'!</h1><p>'+mt('fleetOverview')+'</p></div><div class="dashClock"><small>'+current.date+'</small><b>'+current.time+' Uhr</b></div></div>'+
 '<div class="dashKpis">'+
 '<div class="dashKpi"><span>'+mt('driversTotal')+'</span><div><i>👥</i><b>'+drivers.length+'</b></div><small class="green">'+mt('active')+': '+drivers.length+'</small></div>'+
 '<div class="dashKpi"><span>'+mt('vehiclesTotal')+'</span><div><i>🚚</i><b>'+vehicles.length+'</b></div><small class="blue">'+mt('inUse')+': '+Math.max(vehicles.length-1,0)+'</small></div>'+
 '<div class="dashKpi"><span>'+mt('openDamages')+'</span><div><i>⚠</i><b>'+open+'</b></div><small class="red">'+mt('urgent')+': '+Math.min(open,2)+'</small></div>'+
 '<div class="dashKpi"><span>'+mt('dueChecks')+'</span><div><i>▣</i><b>'+vehicles.length+'</b></div><small class="orange">'+mt('thisWeek')+'</small></div>'+
 '</div>'+
 '<div class="dashGridTwo"><section class="dashPanel"><h2>'+mt('driverStatus')+' <button onclick="go(\'vehicles\')">'+mt('showAll')+' →</button></h2>'+rows+'<button class="dashLink" onclick="go(\'vehicles\')">'+mt('showAllDrivers')+' →</button></section><section class="dashPanel"><h2>'+mt('openControls')+' <button onclick="go(\'check\')">'+mt('showAll')+' →</button></h2>'+dashOpenChecks()+'<button class="dashLink" onclick="go(\'check\')">'+mt('showAllControls')+' →</button></section></div>'+
 '<div class="dashGridThree"><section class="dashPanel"><h2>'+mt('openDamages')+' <button onclick="go(\'report\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="red">⚠</span><span>'+mt('urgent')+'</span><b>'+Math.min(open,2)+'</b></div><div class="dashMetricLine"><span class="orange">⚠</span><span>'+mt('high')+'</span><b>'+Math.max(open-2,0)+'</b></div><div class="dashMetricLine"><span class="yellow">⚠</span><span>'+mt('medium')+'</span><b>0</b></div></section><section class="dashPanel"><h2>'+mt('dueChecks')+' <button onclick="go(\'maintenance\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('thisWeek')+'</span><b>'+vehicles.length+'</b></div><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('nextWeek')+'</span><b>3</b></div><div class="dashMetricLine"><span class="blue">▣</span><span>'+mt('in30Days')+'</span><b>4</b></div></section><section class="dashPanel"><h2>'+mt('pointsOverview')+'</h2><div class="dashDonut"><div><b>'+avg+'</b><small>'+mt('average')+'</small></div></div><div class="dashLegend"><span class="green">● '+mt('good')+'</span><span class="yellow">● '+mt('medium')+'</span><span class="red">● '+mt('critical')+'</span></div><button class="dashLink" onclick="go(\'points\')">'+mt('openPoints')+' →</button></section></div>'+
 '<div class="dashGridTwo"><section class="dashPanel"><h2>'+mt('currentMessages')+' <button onclick="go(\'notifications\')">'+mt('showAll')+' →</button></h2><div class="dashMsg"><span class="red">⚠</span><div><b>'+mt('damageReported')+'</b><small>'+(open?open+' '+mt('openDamages'):mt('noOpenDamages'))+'</small></div><small>'+mt('today')+'</small></div><div class="dashMsg"><span class="blue">ⓘ</span><div><b>'+mt('controlCompleted')+'</b><small>'+mt('departureSaved')+'</small></div><small>'+mt('today')+'</small></div></section><section class="dashPanel"><h2>'+mt('quickAccess')+'</h2><div class="dashQuick"><button onclick="go(\'vehicles\')">👥<br>'+mt('addDriver')+'</button><button onclick="go(\'vehicles\')">🚚<br>'+mt('addVehicle')+'</button><button onclick="go(\'report\')">⚠<br>'+mt('reportDamageQuick')+'</button><button onclick="go(\'maintenance\')">▣<br>'+mt('createInspection')+'</button><button onclick="go(\'ranking\')">📄<br>'+mt('createReport')+'</button></div></section></div>'+
 '</section>');
}

if(!window.fcClockRefresh){
 window.fcClockRefresh=setInterval(function(){
   if(S&&S.user&&S.tab==="home"){render();}
 },60000);
 document.addEventListener("visibilitychange",function(){
   if(!document.hidden&&S&&S.user&&S.tab==="home"){render();}
 });
}


/* === FINAL MASTER RELEASE V18.7 FIXES === */
(function(){
 if(typeof MASTER_I18N==="undefined")window.MASTER_I18N={};
 var pack={
  de:{loginFailedInline:"Login fehlgeschlagen. Bitte Benutzername und Passwort prüfen.",vehicleEntry:"Pilotfahrzeug / Fahrzeug eintragen",vehicleName:"Fahrzeugname",plate:"Kennzeichen",assignedDriver:"Fahrer zuweisen",notAssigned:"nicht zugewiesen",saveVehicle:"Fahrzeug speichern",vehiclesPilot:"Fahrzeuge / Pilotfahrzeuge",huTuv:"HU / TÜV",spCheck:"SP",tachoCheck:"Tachoprüfung",type:"Typ",driver:"Fahrer",allDamagesList:"Gesamtauflistung aller eingetragener Schäden",damagePhoto:"Schadenbild",damageImages:"Bilder der Schäden",comments:"Kommentare",detailedDeparturePdf:"Detaillierter PDF-Bericht Abfahrtskontrolle",checkItems:"Prüfpunkte",noImages:"Keine Bilder hochgeladen",signaturePresent:"Digitale Unterschrift vorhanden",signatureMissing:"Keine digitale Unterschrift",reportContains:"Der Bericht enthält Prüfpunkte, Kommentare, Bilder und Fahrer-/Fahrzeugdaten.",required:"Bitte alle Pflichtfelder ausfüllen."},
  en:{loginFailedInline:"Login failed. Please check username and password.",vehicleEntry:"Enter pilot vehicle / vehicle",vehicleName:"Vehicle name",plate:"Plate number",assignedDriver:"Assign driver",notAssigned:"not assigned",saveVehicle:"Save vehicle",vehiclesPilot:"Vehicles / pilot vehicles",huTuv:"HU / TÜV",spCheck:"Safety inspection",tachoCheck:"Tachograph inspection",type:"Type",driver:"Driver",allDamagesList:"Complete list of all entered damages",damagePhoto:"Damage image",damageImages:"Damage images",comments:"Comments",detailedDeparturePdf:"Detailed departure check PDF report",checkItems:"Check items",noImages:"No images uploaded",signaturePresent:"Digital signature available",signatureMissing:"No digital signature",reportContains:"The report contains check items, comments, images and driver/vehicle data.",required:"Please complete all required fields."},
  tr:{loginFailedInline:"Giriş başarısız. Lütfen kullanıcı adı ve şifreyi kontrol edin.",vehicleEntry:"Pilot araç / araç gir",vehicleName:"Araç adı",plate:"Plaka",assignedDriver:"Sürücü ata",notAssigned:"atanmadı",saveVehicle:"Aracı kaydet",vehiclesPilot:"Araçlar / pilot araçlar",huTuv:"HU / TÜV",spCheck:"SP kontrolü",tachoCheck:"Takograf kontrolü",type:"Tip",driver:"Sürücü",allDamagesList:"Girilen tüm hasarların tam listesi",damagePhoto:"Hasar resmi",damageImages:"Hasar resimleri",comments:"Yorumlar",detailedDeparturePdf:"Detaylı çıkış kontrolü PDF raporu",checkItems:"Kontrol noktaları",noImages:"Resim yüklenmedi",signaturePresent:"Dijital imza mevcut",signatureMissing:"Dijital imza yok",reportContains:"Rapor kontrol noktalarını, yorumları, resimleri ve sürücü/araç bilgilerini içerir.",required:"Lütfen tüm zorunlu alanları doldurun."},
  pl:{loginFailedInline:"Logowanie nieudane. Sprawdź nazwę użytkownika i hasło.",vehicleEntry:"Wprowadź pojazd pilotażowy / pojazd",vehicleName:"Nazwa pojazdu",plate:"Numer rejestracyjny",assignedDriver:"Przypisz kierowcę",notAssigned:"nie przypisano",saveVehicle:"Zapisz pojazd",vehiclesPilot:"Pojazdy / pojazdy pilotażowe",huTuv:"HU / TÜV",spCheck:"SP",tachoCheck:"Kontrola tachografu",type:"Typ",driver:"Kierowca",allDamagesList:"Pełna lista wszystkich zgłoszonych szkód",damagePhoto:"Zdjęcie szkody",damageImages:"Zdjęcia szkód",comments:"Komentarze",detailedDeparturePdf:"Szczegółowy raport PDF kontroli wyjazdowej",checkItems:"Punkty kontroli",noImages:"Nie przesłano zdjęć",signaturePresent:"Podpis cyfrowy dostępny",signatureMissing:"Brak podpisu cyfrowego",reportContains:"Raport zawiera punkty kontroli, komentarze, zdjęcia oraz dane kierowcy/pojazdu.",required:"Wypełnij wszystkie wymagane pola."},
  ro:{loginFailedInline:"Autentificare eșuată. Verificați utilizatorul și parola.",vehicleEntry:"Introduceți vehicul pilot / vehicul",vehicleName:"Nume vehicul",plate:"Număr de înmatriculare",assignedDriver:"Atribuie șofer",notAssigned:"neatribuit",saveVehicle:"Salvează vehiculul",vehiclesPilot:"Vehicule / vehicule pilot",huTuv:"HU / TÜV",spCheck:"SP",tachoCheck:"Verificare tahograf",type:"Tip",driver:"Șofer",allDamagesList:"Lista completă a daunelor introduse",damagePhoto:"Imagine daună",damageImages:"Imagini daune",comments:"Comentarii",detailedDeparturePdf:"Raport PDF detaliat control plecare",checkItems:"Puncte de control",noImages:"Nu au fost încărcate imagini",signaturePresent:"Semnătură digitală disponibilă",signatureMissing:"Fără semnătură digitală",reportContains:"Raportul conține puncte de control, comentarii, imagini și date șofer/vehicul.",required:"Completați toate câmpurile obligatorii."},
  ru:{loginFailedInline:"Ошибка входа. Проверьте имя пользователя и пароль.",vehicleEntry:"Ввести пилотное ТС / ТС",vehicleName:"Название ТС",plate:"Госномер",assignedDriver:"Назначить водителя",notAssigned:"не назначено",saveVehicle:"Сохранить ТС",vehiclesPilot:"ТС / пилотные ТС",huTuv:"HU / TÜV",spCheck:"SP",tachoCheck:"Проверка тахографа",type:"Тип",driver:"Водитель",allDamagesList:"Полный список всех внесенных повреждений",damagePhoto:"Фото повреждения",damageImages:"Изображения повреждений",comments:"Комментарии",detailedDeparturePdf:"Подробный PDF-отчет предрейсовой проверки",checkItems:"Пункты проверки",noImages:"Изображения не загружены",signaturePresent:"Цифровая подпись есть",signatureMissing:"Цифровой подписи нет",reportContains:"Отчет содержит пункты проверки, комментарии, изображения и данные водителя/ТС.",required:"Заполните все обязательные поля."},
  uk:{loginFailedInline:"Помилка входу. Перевірте ім’я користувача та пароль.",vehicleEntry:"Ввести пілотне авто / авто",vehicleName:"Назва авто",plate:"Номерний знак",assignedDriver:"Призначити водія",notAssigned:"не призначено",saveVehicle:"Зберегти авто",vehiclesPilot:"Авто / пілотні авто",huTuv:"HU / TÜV",spCheck:"SP",tachoCheck:"Перевірка тахографа",type:"Тип",driver:"Водій",allDamagesList:"Повний список усіх внесених пошкоджень",damagePhoto:"Фото пошкодження",damageImages:"Зображення пошкоджень",comments:"Коментарі",detailedDeparturePdf:"Детальний PDF-звіт передрейсової перевірки",checkItems:"Пункти перевірки",noImages:"Зображення не завантажено",signaturePresent:"Цифровий підпис наявний",signatureMissing:"Немає цифрового підпису",reportContains:"Звіт містить пункти перевірки, коментарі, зображення та дані водія/авто.",required:"Заповніть усі обов’язкові поля."},
  ar:{loginFailedInline:"فشل تسجيل الدخول. يرجى التحقق من اسم المستخدم وكلمة المرور.",vehicleEntry:"إدخال مركبة تجريبية / مركبة",vehicleName:"اسم المركبة",plate:"رقم اللوحة",assignedDriver:"تعيين السائق",notAssigned:"غير مخصص",saveVehicle:"حفظ المركبة",vehiclesPilot:"المركبات / المركبات التجريبية",huTuv:"HU / TÜV",spCheck:"SP",tachoCheck:"فحص التاكوغراف",type:"النوع",driver:"السائق",allDamagesList:"القائمة الكاملة لكل الأضرار المدخلة",damagePhoto:"صورة الضرر",damageImages:"صور الأضرار",comments:"تعليقات",detailedDeparturePdf:"تقرير PDF مفصل لفحص الانطلاق",checkItems:"نقاط الفحص",noImages:"لم يتم تحميل صور",signaturePresent:"التوقيع الرقمي موجود",signatureMissing:"لا يوجد توقيع رقمي",reportContains:"يحتوي التقرير على نقاط الفحص والتعليقات والصور وبيانات السائق/المركبة.",required:"يرجى ملء جميع الحقول المطلوبة."}
 };
 Object.keys(pack).forEach(function(l){MASTER_I18N[l]=Object.assign(MASTER_I18N[l]||{},pack[l])});
})();

function saveAll(){
 localStorage.setItem("fc_v17_users",JSON.stringify(S.users||[]));
 localStorage.setItem("fc_v17_vehicles",JSON.stringify(S.vehicles||[]));
 localStorage.setItem("fc_v17_points",JSON.stringify(S.points||[]));
 localStorage.setItem("fc_v17_damages",JSON.stringify(S.damages||[]));
 localStorage.setItem("fc_v17_inspections",JSON.stringify(S.inspections||[]));
 localStorage.setItem("fc_v17_docs",JSON.stringify(S.docs||[]));
 localStorage.setItem("fc_v17_costs",JSON.stringify(S.costs||[]));
 localStorage.setItem("fc_v17_maintenance",JSON.stringify(S.maintenance||[]));
 localStorage.setItem("fc_v17_licenses",JSON.stringify(S.licenses||[]));
 localStorage.setItem("fc_v17_ai_training",JSON.stringify(S.aiTraining||[]));
 localStorage.setItem("fc_v17_mail_queue",JSON.stringify(S.mailQueue||[]));
 localStorage.setItem("fc_v17_pdf_archive",JSON.stringify(S.pdfArchive||[]));
 localStorage.setItem("fc_v17_lang",JSON.stringify(S.lang||"de"));
 localStorage.setItem("fc_v17_theme",JSON.stringify(S.theme||"dark"));
 if(S.user)localStorage.setItem("fc_v17_session_user",JSON.stringify({id:S.user.id,login:S.user.login}));
 if(S.tab)localStorage.setItem("fc_v17_session_tab",JSON.stringify(S.tab));
}

function restoreSession(){
 masterNormalizeUsers();
 var sess=mLoad("fc_v17_session_user",null);
 if(sess&&sess.login&&!S.user){
   var u=(S.users||[]).find(function(x){return String(x.login||"").toLowerCase()===String(sess.login||"").toLowerCase()||Number(x.id)===Number(sess.id)});
   if(u)S.user=Object.assign({},u);
 }
 if(!S.tab||S.tab==="home")S.tab=mLoad("fc_v17_session_tab",S.tab||"home");
 S.lang=mLoad("fc_v17_lang",S.lang||"de");
 S.theme=mLoad("fc_v17_theme",S.theme||"dark");
}
function logout(){localStorage.removeItem("fc_v17_session_user");localStorage.removeItem("fc_v17_session_tab");mSave("fc_v17_lang",S.lang||"de");S.user=null;S.tab="home";render()}
function go(tab){S.tab=tab;localStorage.setItem("fc_v17_session_tab",JSON.stringify(tab));render()}

function loginView(){
 var logo=(window.FC_LOGO?'<img src="'+window.FC_LOGO+'" alt="Fleet Control">':'<div class="brandIcon">🛡</div>');
 return '<div class="loginPage"><section class="loginCard"><div class="brand">'+logo+'<div><h1>Fleet Control</h1><p>Einfach. Sicher. Zuverlässig.</p></div></div><h2>'+t("welcomeBack")+'</h2><p class="muted">'+t("loginHint")+'</p><form onsubmit="login(event)"><div class="inputIcon">👤<input id="loginName" placeholder="'+t("username")+'" autocomplete="username"></div><div class="inputIcon">🔒<input id="loginPass" type="password" placeholder="'+t("password")+'" autocomplete="current-password"><button type="button" class="eyeBtn" onclick="togglePassword()">👁</button></div><div id="loginError" class="loginError" style="display:none"></div><button class="loginBtn" type="submit">↪ '+t("login")+'</button></form><div class="roleTiles"><div>👤<b>'+t("driver")+'</b><small>Abfahrt & Kontrolle</small></div><div>🔧<b>'+t("workshop")+'</b><small>Reparatur & Wartung</small></div><div>🚚<b>'+t("fleet")+'</b><small>Fahrzeuge & Status</small></div><div>📊<b>'+t("boss")+'</b><small>Kennzahlen & Boni</small></div><div>⌘<b>'+t("developer")+'</b><small>System & Daten</small></div></div><p class="muted foot">🌐 '+(S.lang||"DE").toUpperCase()+' · Datenschutz · Hilfe</p></section><aside class="loginInfo"><h2>Ihre Flotte. Ihre Kontrolle.</h2><p>Behalte Fahrzeuge, Fahrer, Wartungen, Schäden und Kennzahlen im Blick.</p><div class="chips"><span>♡ Sicher</span><span>☁ Cloud-ready</span><span>▣ Mobil</span><span>⚡ Schnell</span></div><small>Version 18.7 · Final Master</small></aside></div>';
}
function login(e){
 if(e&&e.preventDefault)e.preventDefault();
 masterNormalizeUsers();
 var err=document.getElementById("loginError");if(err){err.style.display="none";err.textContent=""}
 var n=(document.getElementById("loginName")&&document.getElementById("loginName").value||"").trim().toLowerCase();
 var p=(document.getElementById("loginPass")&&document.getElementById("loginPass").value||"").trim();
 if(n==="hopper.m")n="hoppe.m";
 var u=(S.users||[]).find(function(x){return String(x.login||x.user||"").trim().toLowerCase()===n&&String(x.password||x.pass||"").trim()===p});
 if(!u){if(err){err.textContent=mt("loginFailedInline");err.style.display="block"}return}
 S.user=Object.assign({},u);S.lang=mLoad("fc_v17_lang",u.language||"de");S.tab=mLoad("fc_v17_session_tab","home");var av=(S.vehicles||[]).filter(function(v){return Number(v.assigned)===Number(S.user.id)});if(av[0])S.activeVehicle=av[0].id;saveAll();render();
}

function exactManagementDashboard(){
 var drivers=allDrivers(),vehicles=S.vehicles||[],open=(S.damages||[]).filter(function(d){return d.status!=="done"}).length;
 var avg=drivers.length?Math.round(drivers.reduce(function(a,d){return a+Number(pointTotal(d.id)||d.points||0)},0)/drivers.length):0;
 var name=(S.user&&S.user.name?S.user.name.split(" ")[0]:"");
 var current=getCurrentDateTime();
 var rows=drivers.slice(0,5).map(function(d){return '<div class="dashListRow"><span class="dashAvatar">👤</span><span><b>'+d.name+'</b></span>'+dashStatus(d)+'<span class="dashPoint">'+(pointTotal(d.id)||d.points||0)+'</span></div>'}).join("");
 return shell('<section class="exactDash"><div class="dashHero"><div><h1>'+mt('goodMorning')+'<br>'+name+'!</h1><p>'+mt('fleetOverview')+'</p></div><div class="dashClock"><small>'+current.date+'</small><b>'+current.time+' Uhr</b></div></div><div class="dashKpis"><div class="dashKpi"><span>'+mt('driversTotal')+'</span><div><i>👥</i><b>'+drivers.length+'</b></div><small class="green">'+mt('active')+': '+drivers.length+'</small></div><div class="dashKpi"><span>'+mt('vehiclesTotal')+'</span><div><i>🚚</i><b>'+vehicles.length+'</b></div><small class="blue">'+mt('inUse')+': '+Math.max(vehicles.length-1,0)+'</small></div><div class="dashKpi"><span>'+mt('openDamages')+'</span><div><i>⚠</i><b>'+open+'</b></div><small class="red">'+mt('urgent')+': '+Math.min(open,2)+'</small></div><div class="dashKpi"><span>'+mt('dueChecks')+'</span><div><i>▣</i><b>'+vehicles.length+'</b></div><small class="orange">'+mt('thisWeek')+'</small></div></div><div class="dashGridTwo"><section class="dashPanel"><h2>'+mt('driverStatus')+' <button onclick="go(\'vehicles\')">'+mt('showAll')+' →</button></h2>'+rows+'<button class="dashLink" onclick="go(\'vehicles\')">'+mt('showAllDrivers')+' →</button></section><section class="dashPanel"><h2>'+mt('openControls')+' <button onclick="go(\'check\')">'+mt('showAll')+' →</button></h2>'+dashOpenChecks()+'<button class="dashLink" onclick="go(\'check\')">'+mt('showAllControls')+' →</button></section></div><div class="dashGridThree"><section class="dashPanel"><h2>'+mt('openDamages')+' <button onclick="go(\'report\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="red">⚠</span><span>'+mt('urgent')+'</span><b>'+Math.min(open,2)+'</b></div><div class="dashMetricLine"><span class="orange">⚠</span><span>'+mt('high')+'</span><b>'+Math.max(open-2,0)+'</b></div><div class="dashMetricLine"><span class="yellow">⚠</span><span>'+mt('medium')+'</span><b>0</b></div></section><section class="dashPanel"><h2>'+mt('dueChecks')+' <button onclick="go(\'maintenance\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('thisWeek')+'</span><b>'+vehicles.length+'</b></div><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('nextWeek')+'</span><b>3</b></div><div class="dashMetricLine"><span class="blue">▣</span><span>'+mt('in30Days')+'</span><b>4</b></div></section><section class="dashPanel"><h2>'+mt('pointsOverview')+'</h2><div class="dashDonut"><div><b>'+avg+'</b><small>'+mt('average')+'</small></div></div><div class="dashLegend"><span class="green">● '+mt('good')+'</span><span class="yellow">● '+mt('medium')+'</span><span class="red">● '+mt('critical')+'</span></div><button class="dashLink" onclick="go(\'points\')">'+mt('openPoints')+' →</button></section></div><div class="dashGridTwo"><section class="dashPanel"><h2>'+mt('currentMessages')+' <button onclick="go(\'notifications\')">'+mt('showAll')+' →</button></h2><div class="dashMsg"><span class="red">⚠</span><div><b>'+mt('damageReported')+'</b><small>'+(open?open+' '+mt('openDamages'):mt('noOpenDamages'))+'</small></div><small>'+mt('today')+'</small></div><div class="dashMsg"><span class="blue">ⓘ</span><div><b>'+mt('controlCompleted')+'</b><small>'+mt('departureSaved')+'</small></div><small>'+mt('today')+'</small></div></section><section class="dashPanel"><h2>'+mt('quickAccess')+'</h2><div class="dashQuick"><button onclick="go(\'vehicles\')">👥<br>'+mt('addDriver')+'</button><button onclick="go(\'vehicles\')">🚚<br>'+mt('addVehicle')+'</button><button onclick="go(\'report\')">⚠<br>'+mt('reportDamageQuick')+'</button><button onclick="go(\'maintenance\')">▣<br>'+mt('createInspection')+'</button><button onclick="go(\'ranking\')">📄<br>'+mt('createReport')+'</button></div></section></div></section>');
}

function vehicleForm(){if(!admin())return "";var drivers=allDrivers();return '<section class="card"><h2>'+mt('vehicleEntry')+'</h2><input id="vName" placeholder="'+mt('vehicleName')+'"><input id="vPlate" placeholder="'+mt('plate')+'"><select id="vType"><option value="vehicle">Fahrzeug</option><option value="trailer">Anhänger</option><option value="combo">Kombination</option></select><select id="vAssigned"><option value="">'+mt('notAssigned')+'</option>'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select><label>'+mt('huTuv')+' <input id="vHu" type="date"></label><label>'+mt('spCheck')+' <input id="vSp" type="date"></label><label>'+mt('tachoCheck')+' <input id="vTacho" type="date"></label><button onclick="addVehicle()">'+mt('saveVehicle')+'</button></section>'}
function addVehicle(){if(!admin()){alert(mt("notAllowed"));return}var name=(document.getElementById("vName")&&document.getElementById("vName").value||"").trim();var plate=(document.getElementById("vPlate")&&document.getElementById("vPlate").value||"").trim();var type=(document.getElementById("vType")&&document.getElementById("vType").value)||"vehicle";var assignedRaw=(document.getElementById("vAssigned")&&document.getElementById("vAssigned").value)||"";var hu=(document.getElementById("vHu")&&document.getElementById("vHu").value)||"";var sp=(document.getElementById("vSp")&&document.getElementById("vSp").value)||"";var tacho=(document.getElementById("vTacho")&&document.getElementById("vTacho").value)||"";if(!name||!plate){alert(mt("required"));return}S.vehicles=S.vehicles||[];S.vehicles.unshift({id:Date.now(),name:name,plate:plate,type:type,assigned:assignedRaw?Number(assignedRaw):null,hu:hu,tuv:hu,sp:sp,tacho:tacho,created:new Date().toLocaleString()});saveAll();render()}
function vehicles(){var list=(S.vehicles||[]).filter(function(v){return admin()||work()||isDashboardRole()||!v.assigned||(S.user&&Number(v.assigned)===Number(S.user.id))});return shell('<h1 class="sectionTitle">'+t("vehicles")+'</h1>'+vehicleForm()+'<section class="card"><h2>'+mt('vehiclesPilot')+'</h2>'+(list.map(function(v){var u=(S.users||[]).find(function(x){return Number(x.id)===Number(v.assigned)});return '<div class="row"><span><b>'+v.name+' · '+v.plate+'</b><br><small class="muted">'+mt('type')+': '+(v.type||"Fahrzeug")+' · '+mt('driver')+': '+(u?u.name:mt('notAssigned'))+'<br>'+mt('huTuv')+': '+(v.hu||v.tuv||"-")+' · '+mt('spCheck')+': '+(v.sp||"-")+' · '+mt('tachoCheck')+': '+(v.tacho||"-")+'</small></span><span>'+deadlineBadge(v.hu||v.tuv)+' '+deadlineBadge(v.sp)+' '+deadlineBadge(v.tacho)+'</span></div>'}).join("")||'<p class="muted">'+t("noData")+'</p>')+'</section>')}

function damageList(){var visible=(S.damages||[]).filter(function(d){return admin()||work()||isChefFullAccess()||(S.user&&Number(d.driver)===Number(S.user.id))});return '<section class="card"><h2>'+mt('allDamagesList')+'</h2>'+(visible.map(function(d){var approval=d.aiApprovalStatus||"pending";var imgs=(d.photo?'<br>📷 '+mt('damagePhoto')+': '+d.photo:'');var ai='<br>🧠 '+mt('aiRecommendation')+': '+(Number(d.aiRecommendation||0)>0?"+":"")+Number(d.aiRecommendation||0)+' '+t('points')+' · '+mt('approval')+': '+mt(approval);var controls=(canApproveAiDamage()&&approval==="pending")?'<br><button onclick="approveAiDamage('+d.id+')">✅ '+mt('approve')+'</button><button class="secondary" onclick="rejectAiDamage('+d.id+')">✖ '+mt('reject')+'</button>':"";return '<div class="row"><span><b>'+(d.vehicle||"-")+'</b><br><small class="muted">'+(d.driverName||"")+' · '+(d.position||"")+' · '+(d.description||"")+' · '+statusText(d.status)+imgs+ai+'<br>🔧 '+mt('workshopLinked')+'</small></span><span><button class="secondary" onclick="progressDamage('+d.id+')">'+t("markProgress")+'</button><button onclick="toggleDamage('+d.id+')">'+(d.status==="done"?t("reopen"):t("markDone"))+'</button>'+controls+'</span></div>'}).join("")||'<p class="muted">'+t("noReports")+'</p>')+'</section>'}

function inspectionPdfHtml(record){var rows=(record.checks||[]).map(function(c){return '<tr><td>'+c.label+'</td><td>'+(c.checked?'✓':'—')+'</td><td>'+(c.comment||'')+'</td></tr>'}).join("");var imgs=(record.photos||[]).length?record.photos.map(function(p){return '<li>'+p+'</li>'}).join(""):'<li>'+mt('noImages')+'</li>';var damages=(S.damages||[]).filter(function(d){return Number(d.driver)===Number(record.driver)||String(d.vehicle||"")===String(record.vehicle||"")});var dmg=damages.length?damages.map(function(d){return '<li><b>'+(d.position||'')+'</b> – '+(d.description||'')+' '+(d.photo?'('+d.photo+')':'')+'</li>'}).join(""):'<li>'+mt('noOpenDamages')+'</li>';return '<html><head><title>'+mt('detailedDeparturePdf')+'</title><style>body{font-family:Arial;padding:24px;color:#111}h1{margin-bottom:4px}table{width:100%;border-collapse:collapse;margin-top:12px}td,th{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f3f3f3}.muted{color:#666}</style></head><body><h1>'+mt('detailedDeparturePdf')+'</h1><p class="muted">'+mt('reportContains')+'</p><p><b>'+mt('driver')+':</b> '+record.driverName+'</p><p><b>'+t('vehicle')+':</b> '+record.vehicle+'</p><p><b>Datum:</b> '+record.date+'</p><h2>'+mt('checkItems')+'</h2><table><thead><tr><th>Prüfpunkt</th><th>Status</th><th>'+mt('comments')+'</th></tr></thead><tbody>'+rows+'</tbody></table><h2>'+mt('damageImages')+'</h2><ul>'+imgs+'</ul><h2>'+mt('allDamagesList')+'</h2><ul>'+dmg+'</ul><h2>'+t('signature')+'</h2><p>'+(record.signature?mt('signaturePresent'):mt('signatureMissing'))+'</p></body></html>'}
function queueInspectionMail(record){S.mailQueue=S.mailQueue||[];S.mailQueue.unshift({id:Date.now(),to:MAIL_TO,subject:"Abfahrtskontrolle "+(record.vehicle||"")+" "+(record.date||""),type:"inspection_pdf",inspectionId:record.id,status:"prepared_backend_required",pdfHtml:inspectionPdfHtml(record),created:new Date().toLocaleString()});archiveInspectionPdf(record);saveAll()}

function render(){
 restoreSession();
 masterNormalizeUsers();
 document.body.classList.toggle("dark",S.theme==="dark");
 var routes={home:home,vehicles:vehicles,check:check,report:report,more:more,status:statusPage,points:pointsPage,safety:safetyPage,notifications:notificationsPage,license:licensePage,fleetlive:fleetLivePage,maintenance:maintenancePage,costs:costsPage,documents:documentsPage,ranking:rankingPage,damageSummary:damageSummaryPage,damageBonus:damageBonusPage,aiDamage:aiDamagePage,aiTraining:aiTrainingPage,pdfArchive:deputyPdfArchivePage,settings:more};
 var root=document.getElementById("root");
 if(!S.user){root.innerHTML=loginView();return}
 root.innerHTML=(routes[S.tab]||home)();
 setTimeout(function(){if(S.tab==="check")initSig()},50);
}
restoreSession();


/* === V18.7 SESSION RESTORE FINAL OVERRIDE === */
var FC_SESSION_RESTORED = false;
function restoreSession(){
 masterNormalizeUsers();
 var sess=mLoad("fc_v17_session_user",null);
 if(sess&&sess.login&&!S.user){
   var u=(S.users||[]).find(function(x){return String(x.login||"").toLowerCase()===String(sess.login||"").toLowerCase()||Number(x.id)===Number(sess.id)});
   if(u)S.user=Object.assign({},u);
 }
 if(!FC_SESSION_RESTORED){
   S.tab=mLoad("fc_v17_session_tab",S.tab||"home");
   FC_SESSION_RESTORED=true;
 }
 S.lang=mLoad("fc_v17_lang",S.lang||"de");
 S.theme=mLoad("fc_v17_theme",S.theme||"dark");
}
function go(tab){S.tab=tab;FC_SESSION_RESTORED=true;localStorage.setItem("fc_v17_session_tab",JSON.stringify(tab));render()}
function render(){
 restoreSession();
 masterNormalizeUsers();
 document.body.classList.toggle("dark",S.theme==="dark");
 var routes={home:home,vehicles:vehicles,check:check,report:report,more:more,status:statusPage,points:pointsPage,safety:safetyPage,notifications:notificationsPage,license:licensePage,fleetlive:fleetLivePage,maintenance:maintenancePage,costs:costsPage,documents:documentsPage,ranking:rankingPage,damageSummary:damageSummaryPage,damageBonus:damageBonusPage,aiDamage:aiDamagePage,aiTraining:aiTrainingPage,pdfArchive:deputyPdfArchivePage,settings:more};
 var root=document.getElementById("root");
 if(!S.user){root.innerHTML=loginView();return}
 root.innerHTML=(routes[S.tab]||home)();
 setTimeout(function(){if(S.tab==="check")initSig()},50);
}


/* === FINAL MASTER RELEASE V18.8 WORKSHOP SUITE === */

(function(){
 if(typeof MASTER_I18N==="undefined")window.MASTER_I18N={};
 var w={
  de:{
   workshopSuite:"Werkstatt-System", workOrders:"Arbeitsaufträge", newWorkOrder:"Neuer Arbeitsauftrag",
   orderTitle:"Auftragstitel", priority:"Priorität", assignedMechanic:"Mechaniker", startTime:"Startzeit",
   endTime:"Endzeit", status:"Status", parts:"Ersatzteile", laborHours:"Arbeitsstunden",
   beforePhoto:"Vorher-Foto", afterPhoto:"Nachher-Foto", mechanicSignature:"Mechaniker-Unterschrift",
   createOrder:"Arbeitsauftrag erstellen", openOrders:"Offene Arbeitsaufträge",
   low:"Niedrig", medium:"Mittel", high:"Hoch", critical:"Kritisch",
   statusOpen:"Offen", statusProgress:"In Bearbeitung", statusParts:"Warten auf Ersatzteile", statusDone:"Fertig", statusApproved:"Freigegeben",
   partsInventory:"Ersatzteillager", addPart:"Ersatzteil hinzufügen", partName:"Ersatzteil", stock:"Bestand", minStock:"Mindestbestand",
   supplier:"Lieferant", price:"Preis", reorderWarning:"Nachbestellung erforderlich",
   workshopCalendar:"Werkstattkalender", appointment:"Termin", bay:"Hebebühne / Platz", mechanic:"Mechaniker", createAppointment:"Termin erstellen",
   vehicleHistory:"Fahrzeughistorie", vehicleFilePdf:"Fahrzeugakte als PDF", completeVehicleFile:"Komplette Fahrzeugakte",
   workshopCosts:"Werkstattkosten", monthlyCosts:"Kosten diesen Monat", avgRepairTime:"Ø Reparaturdauer", workshopUtilization:"Werkstattauslastung",
   outOfService:"Außer Betrieb", missingParts:"Fehlende Ersatzteile", recurringDamage:"Wiederkehrende Schäden",
   aiRepairEstimate:"KI-Reparaturschätzung", estimatedCost:"Geschätzte Kosten", estimatedDuration:"Geschätzte Dauer", suggestedParts:"Vorgeschlagene Ersatzteile",
   notificationsWorkshop:"Werkstatt-Benachrichtigungen", overdueMaintenance:"Wartung überfällig", dueSoon:"bald fällig",
   voiceNote:"Sprachnotiz", offlineReady:"Offline vorbereitet", noOrders:"Keine Arbeitsaufträge vorhanden",
   noParts:"Keine Ersatzteile vorhanden", noAppointments:"Keine Termine vorhanden"
  },
  en:{
   workshopSuite:"Workshop system", workOrders:"Work orders", newWorkOrder:"New work order",
   orderTitle:"Order title", priority:"Priority", assignedMechanic:"Mechanic", startTime:"Start time",
   endTime:"End time", status:"Status", parts:"Parts", laborHours:"Labor hours",
   beforePhoto:"Before photo", afterPhoto:"After photo", mechanicSignature:"Mechanic signature",
   createOrder:"Create work order", openOrders:"Open work orders",
   low:"Low", medium:"Medium", high:"High", critical:"Critical",
   statusOpen:"Open", statusProgress:"In progress", statusParts:"Waiting for parts", statusDone:"Done", statusApproved:"Approved",
   partsInventory:"Parts inventory", addPart:"Add part", partName:"Part", stock:"Stock", minStock:"Minimum stock",
   supplier:"Supplier", price:"Price", reorderWarning:"Reorder required",
   workshopCalendar:"Workshop calendar", appointment:"Appointment", bay:"Lift / bay", mechanic:"Mechanic", createAppointment:"Create appointment",
   vehicleHistory:"Vehicle history", vehicleFilePdf:"Vehicle file as PDF", completeVehicleFile:"Complete vehicle file",
   workshopCosts:"Workshop costs", monthlyCosts:"Costs this month", avgRepairTime:"Avg. repair time", workshopUtilization:"Workshop utilization",
   outOfService:"Out of service", missingParts:"Missing parts", recurringDamage:"Recurring damages",
   aiRepairEstimate:"AI repair estimate", estimatedCost:"Estimated cost", estimatedDuration:"Estimated duration", suggestedParts:"Suggested parts",
   notificationsWorkshop:"Workshop notifications", overdueMaintenance:"Maintenance overdue", dueSoon:"due soon",
   voiceNote:"Voice note", offlineReady:"Offline-ready", noOrders:"No work orders", noParts:"No parts", noAppointments:"No appointments"
  },
  tr:{
   workshopSuite:"Atölye sistemi", workOrders:"İş emirleri", newWorkOrder:"Yeni iş emri",
   orderTitle:"İş emri başlığı", priority:"Öncelik", assignedMechanic:"Mekanik", startTime:"Başlangıç",
   endTime:"Bitiş", status:"Durum", parts:"Yedek parçalar", laborHours:"Çalışma saati",
   beforePhoto:"Önce fotoğrafı", afterPhoto:"Sonra fotoğrafı", mechanicSignature:"Mekanik imzası",
   createOrder:"İş emri oluştur", openOrders:"Açık iş emirleri",
   low:"Düşük", medium:"Orta", high:"Yüksek", critical:"Kritik",
   statusOpen:"Açık", statusProgress:"İşlemde", statusParts:"Parça bekliyor", statusDone:"Tamamlandı", statusApproved:"Onaylandı",
   partsInventory:"Yedek parça deposu", addPart:"Parça ekle", partName:"Parça", stock:"Stok", minStock:"Minimum stok",
   supplier:"Tedarikçi", price:"Fiyat", reorderWarning:"Yeniden sipariş gerekli",
   workshopCalendar:"Atölye takvimi", appointment:"Randevu", bay:"Lift / alan", mechanic:"Mekanik", createAppointment:"Randevu oluştur",
   vehicleHistory:"Araç geçmişi", vehicleFilePdf:"Araç dosyası PDF", completeVehicleFile:"Tam araç dosyası",
   workshopCosts:"Atölye maliyetleri", monthlyCosts:"Bu ayki maliyet", avgRepairTime:"Ort. onarım süresi", workshopUtilization:"Atölye doluluğu",
   outOfService:"Kullanım dışı", missingParts:"Eksik parçalar", recurringDamage:"Tekrarlayan hasarlar",
   aiRepairEstimate:"AI onarım tahmini", estimatedCost:"Tahmini maliyet", estimatedDuration:"Tahmini süre", suggestedParts:"Önerilen parçalar",
   notificationsWorkshop:"Atölye bildirimleri", overdueMaintenance:"Bakım gecikmiş", dueSoon:"yakında",
   voiceNote:"Sesli not", offlineReady:"Çevrimdışı hazır", noOrders:"İş emri yok", noParts:"Parça yok", noAppointments:"Randevu yok"
  },
  pl:{workshopSuite:"System warsztatu",workOrders:"Zlecenia robocze",newWorkOrder:"Nowe zlecenie",orderTitle:"Tytuł zlecenia",priority:"Priorytet",assignedMechanic:"Mechanik",startTime:"Start",endTime:"Koniec",status:"Status",parts:"Części",laborHours:"Godziny pracy",beforePhoto:"Zdjęcie przed",afterPhoto:"Zdjęcie po",mechanicSignature:"Podpis mechanika",createOrder:"Utwórz zlecenie",openOrders:"Otwarte zlecenia",low:"Niski",medium:"Średni",high:"Wysoki",critical:"Krytyczny",statusOpen:"Otwarte",statusProgress:"W trakcie",statusParts:"Czeka na części",statusDone:"Gotowe",statusApproved:"Zatwierdzone",partsInventory:"Magazyn części",addPart:"Dodaj część",partName:"Część",stock:"Stan",minStock:"Minimum",supplier:"Dostawca",price:"Cena",reorderWarning:"Wymagane zamówienie",workshopCalendar:"Kalendarz warsztatu",appointment:"Termin",bay:"Stanowisko",mechanic:"Mechanik",createAppointment:"Utwórz termin",vehicleHistory:"Historia pojazdu",vehicleFilePdf:"Akta pojazdu PDF",completeVehicleFile:"Pełne akta pojazdu",workshopCosts:"Koszty warsztatu",monthlyCosts:"Koszty w tym miesiącu",avgRepairTime:"Śr. czas naprawy",workshopUtilization:"Wykorzystanie warsztatu",outOfService:"Poza eksploatacją",missingParts:"Brakujące części",recurringDamage:"Powtarzające się szkody",aiRepairEstimate:"Szacunek naprawy AI",estimatedCost:"Szacowany koszt",estimatedDuration:"Szacowany czas",suggestedParts:"Sugerowane części",notificationsWorkshop:"Powiadomienia warsztatu",overdueMaintenance:"Przegląd zaległy",dueSoon:"wkrótce",voiceNote:"Notatka głosowa",offlineReady:"Gotowe offline",noOrders:"Brak zleceń",noParts:"Brak części",noAppointments:"Brak terminów"},
  ro:{workshopSuite:"Sistem atelier",workOrders:"Ordine de lucru",newWorkOrder:"Ordin nou",orderTitle:"Titlu ordin",priority:"Prioritate",assignedMechanic:"Mecanic",startTime:"Start",endTime:"Sfârșit",status:"Status",parts:"Piese",laborHours:"Ore lucru",beforePhoto:"Foto înainte",afterPhoto:"Foto după",mechanicSignature:"Semnătură mecanic",createOrder:"Creează ordin",openOrders:"Ordine deschise",low:"Scăzut",medium:"Mediu",high:"Ridicat",critical:"Critic",statusOpen:"Deschis",statusProgress:"În lucru",statusParts:"Așteaptă piese",statusDone:"Gata",statusApproved:"Aprobat",partsInventory:"Stoc piese",addPart:"Adaugă piesă",partName:"Piesă",stock:"Stoc",minStock:"Stoc minim",supplier:"Furnizor",price:"Preț",reorderWarning:"Recomandare comandă",workshopCalendar:"Calendar atelier",appointment:"Programare",bay:"Elevator / loc",mechanic:"Mecanic",createAppointment:"Creează programare",vehicleHistory:"Istoric vehicul",vehicleFilePdf:"Fișă vehicul PDF",completeVehicleFile:"Fișă completă vehicul",workshopCosts:"Costuri atelier",monthlyCosts:"Costuri luna aceasta",avgRepairTime:"Timp mediu reparație",workshopUtilization:"Utilizare atelier",outOfService:"Scos din uz",missingParts:"Piese lipsă",recurringDamage:"Daune recurente",aiRepairEstimate:"Estimare reparație AI",estimatedCost:"Cost estimat",estimatedDuration:"Durată estimată",suggestedParts:"Piese sugerate",notificationsWorkshop:"Notificări atelier",overdueMaintenance:"Mentenanță întârziată",dueSoon:"în curând",voiceNote:"Notă vocală",offlineReady:"Pregătit offline",noOrders:"Nu există ordine",noParts:"Nu există piese",noAppointments:"Nu există programări"}
 };
 Object.keys(w).forEach(function(l){MASTER_I18N[l]=Object.assign(MASTER_I18N[l]||{},w[l])});
})();

function workshopDataInit(){
 S.workOrders=S.workOrders||mLoad("fc_v18_work_orders",[]);
 S.partsInventory=S.partsInventory||mLoad("fc_v18_parts_inventory",[]);
 S.workshopAppointments=S.workshopAppointments||mLoad("fc_v18_workshop_calendar",[]);
 S.workshopNotes=S.workshopNotes||mLoad("fc_v18_workshop_notes",[]);
}
function workshopSave(){
 workshopDataInit();
 localStorage.setItem("fc_v18_work_orders",JSON.stringify(S.workOrders||[]));
 localStorage.setItem("fc_v18_parts_inventory",JSON.stringify(S.partsInventory||[]));
 localStorage.setItem("fc_v18_workshop_calendar",JSON.stringify(S.workshopAppointments||[]));
 localStorage.setItem("fc_v18_workshop_notes",JSON.stringify(S.workshopNotes||[]));
 saveAll();
}
function saveAll(){
 localStorage.setItem("fc_v17_users",JSON.stringify(S.users||[]));
 localStorage.setItem("fc_v17_vehicles",JSON.stringify(S.vehicles||[]));
 localStorage.setItem("fc_v17_points",JSON.stringify(S.points||[]));
 localStorage.setItem("fc_v17_damages",JSON.stringify(S.damages||[]));
 localStorage.setItem("fc_v17_inspections",JSON.stringify(S.inspections||[]));
 localStorage.setItem("fc_v17_docs",JSON.stringify(S.docs||[]));
 localStorage.setItem("fc_v17_costs",JSON.stringify(S.costs||[]));
 localStorage.setItem("fc_v17_maintenance",JSON.stringify(S.maintenance||[]));
 localStorage.setItem("fc_v17_licenses",JSON.stringify(S.licenses||[]));
 localStorage.setItem("fc_v17_ai_training",JSON.stringify(S.aiTraining||[]));
 localStorage.setItem("fc_v17_mail_queue",JSON.stringify(S.mailQueue||[]));
 localStorage.setItem("fc_v17_pdf_archive",JSON.stringify(S.pdfArchive||[]));
 localStorage.setItem("fc_v18_work_orders",JSON.stringify(S.workOrders||[]));
 localStorage.setItem("fc_v18_parts_inventory",JSON.stringify(S.partsInventory||[]));
 localStorage.setItem("fc_v18_workshop_calendar",JSON.stringify(S.workshopAppointments||[]));
 localStorage.setItem("fc_v18_workshop_notes",JSON.stringify(S.workshopNotes||[]));
 localStorage.setItem("fc_v17_lang",JSON.stringify(S.lang||"de"));
 localStorage.setItem("fc_v17_theme",JSON.stringify(S.theme||"dark"));
 if(S.user)localStorage.setItem("fc_v17_session_user",JSON.stringify({id:S.user.id,login:S.user.login}));
 if(S.tab)localStorage.setItem("fc_v17_session_tab",JSON.stringify(S.tab));
}

function workVehiclesOptions(){
 return (S.vehicles||[]).map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("");
}
function statusOptions(selected){
 var opts=[["open","statusOpen"],["progress","statusProgress"],["parts","statusParts"],["done","statusDone"],["approved","statusApproved"]];
 return opts.map(function(o){return '<option value="'+o[0]+'" '+(selected===o[0]?'selected':'')+'>'+mt(o[1])+'</option>'}).join("");
}
function priorityOptions(selected){
 var opts=[["low","low"],["medium","medium"],["high","high"],["critical","critical"]];
 return opts.map(function(o){return '<option value="'+o[0]+'" '+(selected===o[0]?'selected':'')+'>'+mt(o[1])+'</option>'}).join("");
}
function aiRepairFor(desc){
 var text=(desc||"").toLowerCase();
 if(text.indexOf("bremse")>=0)return {cost:650,duration:"4-6 h",parts:"Bremsbeläge, Bremsscheibe, Sensor"};
 if(text.indexOf("reifen")>=0)return {cost:320,duration:"1-2 h",parts:"Reifen, Ventil, Auswuchten"};
 if(text.indexOf("licht")>=0||text.indexOf("lampe")>=0)return {cost:85,duration:"0.5 h",parts:"Leuchtmittel, Sicherung"};
 return {cost:180,duration:"1-3 h",parts:"Prüfung, Standardmaterial"};
}

function createWorkOrderFromDamage(d){
 workshopDataInit();
 var v=(S.vehicles||[]).find(function(x){return (d.vehicle||"").indexOf(x.plate)>=0||(d.vehicle||"").indexOf(x.name)>=0});
 var est=aiRepairFor((d.position||"")+" "+(d.description||""));
 var order={id:Date.now(),vehicleId:v?v.id:null,vehicle:d.vehicle||"",title:(d.position||mt("damageReported")),description:d.description||"",priority:(d.aiSeverity==="Kritisch"?"critical":"medium"),status:"open",mechanic:"",start:"",end:"",parts:est.parts,laborHours:"",beforePhoto:d.photo||"",afterPhoto:"",signature:"",sourceDamageId:d.id,estimateCost:est.cost,estimateDuration:est.duration,created:new Date().toLocaleString()};
 S.workOrders.unshift(order);
 d.workOrderId=order.id;
 workshopSave();
 return order;
}
function saveDamage(){
 var vehicle=(document.getElementById("dVehicle")&&document.getElementById("dVehicle").value)||"",pos=(document.getElementById("dPosition")&&document.getElementById("dPosition").value)||"",desc=(document.getElementById("dDesc")&&document.getElementById("dDesc").value)||"",file=document.getElementById("dPhoto"),photo=file&&file.files&&file.files[0]?file.files[0].name:"";
 if(!vehicle||!pos||!desc){alert(t("required"));return}
 var recommended=aiDamageScoreByInput(pos,desc,photo);
 var damage={id:Date.now(),driver:S.user?S.user.id:null,driverName:S.user?S.user.name:"",vehicle:vehicle,position:pos,description:desc,photo:photo,status:"open",workshop:true,aiTrainingLinked:true,source:"driverReport",aiRecommendation:recommended,aiSeverity:aiDamageClassByScore(recommended),aiApprovalStatus:"pending",pointsApplied:false,created:new Date().toLocaleString()};
 S.damages=S.damages||[];S.damages.unshift(damage);
 S.aiTraining=S.aiTraining||[];S.aiTraining.unshift({id:damage.id,file:photo,damageClass:pos,severity:damage.aiSeverity,points:recommended,linkedDamageId:damage.id,approvalStatus:"pending",date:new Date().toLocaleString()});
 createWorkOrderFromDamage(damage);
 saveAll();alert(mt('damageSavedPending'));render();
}

function addWorkOrder(){
 if(!work()&&!admin()){alert(mt("notAllowed"));return}
 workshopDataInit();
 var vehicleId=Number((document.getElementById("woVehicle")||{}).value||0);
 var vehicle=(S.vehicles||[]).find(function(v){return Number(v.id)===vehicleId});
 var title=(document.getElementById("woTitle")&&document.getElementById("woTitle").value||"").trim();
 if(!title){alert(mt("required"));return}
 var desc=(document.getElementById("woDesc")&&document.getElementById("woDesc").value||"").trim();
 var est=aiRepairFor(desc||title);
 S.workOrders.unshift({id:Date.now(),vehicleId:vehicleId,vehicle:vehicle?(vehicle.name+" "+vehicle.plate):"",title:title,description:desc,priority:(document.getElementById("woPriority")||{}).value||"medium",status:"open",mechanic:(document.getElementById("woMechanic")||{}).value||"",start:(document.getElementById("woStart")||{}).value||"",end:(document.getElementById("woEnd")||{}).value||"",parts:(document.getElementById("woParts")||{}).value||est.parts,laborHours:(document.getElementById("woHours")||{}).value||"",beforePhoto:((document.getElementById("woBefore")||{}).files||[])[0]?document.getElementById("woBefore").files[0].name:"",afterPhoto:((document.getElementById("woAfter")||{}).files||[])[0]?document.getElementById("woAfter").files[0].name:"",signature:(document.getElementById("woSign")&&document.getElementById("woSign").value)||"",estimateCost:est.cost,estimateDuration:est.duration,created:new Date().toLocaleString()});
 workshopSave();render();
}
function updateWorkOrderStatus(id,status){
 workshopDataInit();
 var o=S.workOrders.find(function(x){return x.id===id});
 if(o){o.status=status;if(status==="done"&&!o.end)o.end=new Date().toISOString().slice(0,16);workshopSave();render();}
}
function workOrdersPage(){
 workshopDataInit();
 var form=(work()||admin())?'<section class="card"><h2>'+mt('newWorkOrder')+'</h2><select id="woVehicle">'+workVehiclesOptions()+'</select><input id="woTitle" placeholder="'+mt('orderTitle')+'"><textarea id="woDesc" placeholder="'+t('description')+'"></textarea><select id="woPriority">'+priorityOptions("medium")+'</select><input id="woMechanic" placeholder="'+mt('assignedMechanic')+'"><label>'+mt('startTime')+'<input id="woStart" type="datetime-local"></label><label>'+mt('endTime')+'<input id="woEnd" type="datetime-local"></label><input id="woParts" placeholder="'+mt('parts')+'"><input id="woHours" type="number" step="0.25" placeholder="'+mt('laborHours')+'"><label>'+mt('beforePhoto')+'<input id="woBefore" type="file" accept="image/*"></label><label>'+mt('afterPhoto')+'<input id="woAfter" type="file" accept="image/*"></label><textarea id="woSign" placeholder="'+mt('mechanicSignature')+'"></textarea><button onclick="addWorkOrder()">'+mt('createOrder')+'</button></section>':'';
 var list=(S.workOrders||[]).map(function(o){return '<div class="workItem"><div><b>'+o.title+'</b><small>'+((o.vehicle)||'')+' · '+mt('priority')+': '+mt(o.priority)+' · '+mt('status')+': '+mt('status'+o.status.charAt(0).toUpperCase()+o.status.slice(1))+'</small><small>🤖 '+mt('aiRepairEstimate')+': '+mt('estimatedCost')+' '+(o.estimateCost||0)+' € · '+mt('estimatedDuration')+' '+(o.estimateDuration||'-')+' · '+mt('suggestedParts')+': '+(o.parts||'-')+'</small></div><select onchange="updateWorkOrderStatus('+o.id+',this.value)">'+statusOptions(o.status)+'</select></div>'}).join("");
 return shell('<h1 class="sectionTitle">'+mt('workOrders')+'</h1>'+form+'<section class="card"><h2>'+mt('openOrders')+'</h2>'+(list||'<p class="muted">'+mt('noOrders')+'</p>')+'</section>');
}

function addPart(){
 workshopDataInit();
 var name=(document.getElementById("partName")&&document.getElementById("partName").value||"").trim();
 if(!name){alert(mt("required"));return}
 S.partsInventory.unshift({id:Date.now(),name:name,stock:Number((document.getElementById("partStock")||{}).value||0),min:Number((document.getElementById("partMin")||{}).value||0),supplier:(document.getElementById("partSupplier")||{}).value||"",price:Number((document.getElementById("partPrice")||{}).value||0),created:new Date().toLocaleString()});
 workshopSave();render();
}
function partsPage(){
 workshopDataInit();
 var form=(work()||admin())?'<section class="card"><h2>'+mt('addPart')+'</h2><input id="partName" placeholder="'+mt('partName')+'"><input id="partStock" type="number" placeholder="'+mt('stock')+'"><input id="partMin" type="number" placeholder="'+mt('minStock')+'"><input id="partSupplier" placeholder="'+mt('supplier')+'"><input id="partPrice" type="number" step="0.01" placeholder="'+mt('price')+'"><button onclick="addPart()">'+mt('addPart')+'</button></section>':'';
 var list=(S.partsInventory||[]).map(function(p){var warn=Number(p.stock)<=Number(p.min)?' <span class="red">⚠ '+mt('reorderWarning')+'</span>':'';return '<div class="row"><span><b>'+p.name+'</b><br><small class="muted">'+mt('stock')+': '+p.stock+' · '+mt('minStock')+': '+p.min+' · '+mt('supplier')+': '+(p.supplier||'-')+'</small></span><b>'+Number(p.price||0).toFixed(2)+' €</b>'+warn+'</div>'}).join("");
 return shell('<h1 class="sectionTitle">'+mt('partsInventory')+'</h1>'+form+'<section class="card">'+(list||'<p class="muted">'+mt('noParts')+'</p>')+'</section>');
}

function addWorkshopAppointment(){
 workshopDataInit();
 var vehicleId=Number((document.getElementById("calVehicle")||{}).value||0);
 var vehicle=(S.vehicles||[]).find(function(v){return Number(v.id)===vehicleId});
 var title=(document.getElementById("calTitle")&&document.getElementById("calTitle").value||"").trim();
 if(!title){alert(mt("required"));return}
 S.workshopAppointments.unshift({id:Date.now(),title:title,vehicleId:vehicleId,vehicle:vehicle?(vehicle.name+" "+vehicle.plate):"",date:(document.getElementById("calDate")||{}).value||"",bay:(document.getElementById("calBay")||{}).value||"",mechanic:(document.getElementById("calMechanic")||{}).value||"",created:new Date().toLocaleString()});
 workshopSave();render();
}
function workshopCalendarPage(){
 workshopDataInit();
 var form=(work()||admin())?'<section class="card"><h2>'+mt('appointment')+'</h2><input id="calTitle" placeholder="'+mt('appointment')+'"><select id="calVehicle">'+workVehiclesOptions()+'</select><input id="calDate" type="datetime-local"><input id="calBay" placeholder="'+mt('bay')+'"><input id="calMechanic" placeholder="'+mt('mechanic')+'"><button onclick="addWorkshopAppointment()">'+mt('createAppointment')+'</button></section>':'';
 var list=(S.workshopAppointments||[]).map(function(a){return '<div class="row"><span><b>'+a.title+'</b><br><small class="muted">'+a.vehicle+' · '+a.date+' · '+a.bay+' · '+a.mechanic+'</small></span></div>'}).join("");
 return shell('<h1 class="sectionTitle">'+mt('workshopCalendar')+'</h1>'+form+'<section class="card">'+(list||'<p class="muted">'+mt('noAppointments')+'</p>')+'</section>');
}

function vehicleHistoryPage(){
 var vehicles=S.vehicles||[];
 var selected=Number((document.getElementById("histVehicle")||{}).value||((vehicles[0]||{}).id||0));
 var v=vehicles.find(function(x){return Number(x.id)===selected})||vehicles[0]||{};
 var damages=(S.damages||[]).filter(function(d){return (d.vehicle||"").indexOf(v.plate)>=0||(d.vehicle||"").indexOf(v.name)>=0});
 var orders=(S.workOrders||[]).filter(function(o){return Number(o.vehicleId)===Number(v.id)||(o.vehicle||"").indexOf(v.plate)>=0});
 var maint=(S.maintenance||[]).filter(function(m){return Number(m.vehicle)===Number(v.id)||Number(m.vehicleId)===Number(v.id)});
 return shell('<h1 class="sectionTitle">'+mt('vehicleHistory')+'</h1><section class="card"><select id="histVehicle" onchange="render()">'+vehicles.map(function(x){return '<option value="'+x.id+'" '+(Number(x.id)===Number(v.id)?'selected':'')+'>'+x.name+' · '+x.plate+'</option>'}).join("")+'</select><button onclick="openVehicleFilePdf('+v.id+')">'+mt('vehicleFilePdf')+'</button></section><section class="card"><h2>'+mt('completeVehicleFile')+'</h2><p><b>'+((v.name||"")+' '+(v.plate||""))+'</b></p><p>'+mt('huTuv')+': '+(v.hu||v.tuv||'-')+' · '+mt('spCheck')+': '+(v.sp||'-')+' · '+mt('tachoCheck')+': '+(v.tacho||'-')+'</p><h3>'+mt('allDamagesList')+'</h3>'+(damages.map(function(d){return '<p>⚠ '+(d.position||'')+' · '+(d.description||'')+' · '+(d.created||'')+'</p>'}).join("")||'<p class="muted">'+t('noReports')+'</p>')+'<h3>'+mt('workOrders')+'</h3>'+(orders.map(function(o){return '<p>🔧 '+o.title+' · '+mt('status')+': '+mt('status'+o.status.charAt(0).toUpperCase()+o.status.slice(1))+'</p>'}).join("")||'<p class="muted">'+mt('noOrders')+'</p>')+'<h3>'+t('maintenancePlanner')+'</h3>'+(maint.map(function(m){return '<p>🛠 '+(m.type||'')+' · '+(m.date||'')+'</p>'}).join("")||'<p class="muted">-</p>')+'</section>');
}
function openVehicleFilePdf(id){
 var v=(S.vehicles||[]).find(function(x){return Number(x.id)===Number(id)})||{};
 var html='<html><head><title>'+mt('completeVehicleFile')+'</title><style>body{font-family:Arial;padding:24px}li{margin:6px 0}</style></head><body><h1>'+mt('completeVehicleFile')+'</h1><h2>'+((v.name||"")+' '+(v.plate||""))+'</h2><p>'+mt('huTuv')+': '+(v.hu||v.tuv||'-')+' · '+mt('spCheck')+': '+(v.sp||'-')+' · '+mt('tachoCheck')+': '+(v.tacho||'-')+'</p><h2>'+mt('allDamagesList')+'</h2><ul>'+((S.damages||[]).map(function(d){return '<li>'+d.vehicle+' · '+(d.position||'')+' · '+(d.description||'')+'</li>'}).join("")||'<li>-</li>')+'</ul><h2>'+mt('workOrders')+'</h2><ul>'+((S.workOrders||[]).filter(function(o){return Number(o.vehicleId)===Number(id)}).map(function(o){return '<li>'+o.title+' · '+o.status+'</li>'}).join("")||'<li>-</li>')+'</ul></body></html>';
 var w=window.open("", "_blank"); if(w&&w.document){w.document.write(html);w.document.close();}
}

function workshopCostsPage(){
 workshopDataInit();
 var cost=(S.workOrders||[]).reduce(function(a,o){return a+Number(o.estimateCost||0)},0)+(S.partsInventory||[]).reduce(function(a,p){return a+Number(p.price||0)*Number(p.stock||0)},0);
 var done=(S.workOrders||[]).filter(function(o){return o.status==="done"||o.status==="approved"}).length;
 var out=(S.vehicles||[]).filter(function(v){return (S.workOrders||[]).some(function(o){return Number(o.vehicleId)===Number(v.id)&&o.status!=="done"&&o.status!=="approved"})}).length;
 var missing=(S.partsInventory||[]).filter(function(p){return Number(p.stock)<=Number(p.min)}).length;
 return shell('<h1 class="sectionTitle">'+mt('workshopCosts')+'</h1><div class="dashKpis"><div class="dashKpi"><span>'+mt('monthlyCosts')+'</span><div><i>💶</i><b>'+cost.toFixed(0)+' €</b></div></div><div class="dashKpi"><span>'+mt('avgRepairTime')+'</span><div><i>⏱</i><b>'+(done?Math.round((S.workOrders||[]).length/done*2):0)+' h</b></div></div><div class="dashKpi"><span>'+mt('workshopUtilization')+'</span><div><i>📊</i><b>'+Math.min(100,(S.workOrders||[]).length*15)+'%</b></div></div><div class="dashKpi"><span>'+mt('outOfService')+'</span><div><i>🚫</i><b>'+out+'</b></div></div></div><section class="card"><h2>'+mt('notificationsWorkshop')+'</h2><div class="row"><span>'+mt('missingParts')+'</span><b>'+missing+'</b></div><div class="row"><span>'+mt('recurringDamage')+'</span><b>'+(S.damages||[]).length+'</b></div><div class="row"><span>'+mt('offlineReady')+'</span><b>✓</b></div></section>');
}

function workshopHome(){
 workshopDataInit();
 var open=(S.workOrders||[]).filter(function(o){return o.status!=="done"&&o.status!=="approved"}).length;
 return shell('<section class="rolePhone"><div class="phoneGreeting"><span>'+t('hello')+',</span><h1>'+t('workshop')+' 🔧</h1></div><h3>'+mt('workshopSuite')+' <span class="pill">'+open+' '+mt('statusOpen')+'</span></h3><div class="todayList"><div onclick="go(\'workOrders\')">🔧 '+mt('workOrders')+'<span>›</span></div><div onclick="go(\'parts\')">📦 '+mt('partsInventory')+'<span>›</span></div><div onclick="go(\'workCalendar\')">📅 '+mt('workshopCalendar')+'<span>›</span></div><div onclick="go(\'vehicleHistory\')">📁 '+mt('vehicleHistory')+'<span>›</span></div><div onclick="go(\'workCosts\')">💶 '+mt('workshopCosts')+'<span>›</span></div><div onclick="go(\'report\')">⚠ '+t('report')+'<span>›</span></div></div></section>');
}

function shell(content){
 var nav;
 if(dev())nav=[["home","⌂",t("home")],["fleetlive","▦",t("system")],["notifications","◷",t("notifications")],["more","☰",t("more")]];
 else if(S.user&&S.user.role==="workshop")nav=[["home","⌂",t("home")],["workOrders","🔧",mt("workOrders")],["parts","📦",mt("partsInventory")],["more","☰",t("more")]];
 else if(isDashboardRole())nav=[["home","⌂",t("home")],["check","☑",t("departureCheck")],["report","⚠",t("report")],["more","☰",t("more")]];
 else nav=[["home","⌂",t("home")],["check","☑",t("departureCheck")],["report","⚠",t("report")],["more","☰",t("more")]];
 return topbar()+'<main class="app ziel-app">'+(S.tab!=="home"?'<button class="secondary backBtn" onclick="back()">← '+t("back")+'</button>':'')+content+'</main><nav class="nav ziel-nav" style="grid-template-columns:repeat('+nav.length+',1fr)">'+nav.map(function(n){return '<button class="'+(S.tab===n[0]?'active':'')+'" onclick="go(\''+n[0]+'\')"><span class="navIcon">'+n[1]+'</span>'+n[2]+'</button>'}).join("")+'</nav>';
}

function more(){
 var buttons='';
 buttons+='<button onclick="go(\'license\')">🪪 '+t("licenseCheck")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'documents\')">📂 '+t("documentFolder")+' <span>›</span></button>';
 if(admin()||work())buttons+='<button onclick="go(\'maintenance\')">🛠 '+t("maintenancePlanner")+' <span>›</span></button>';
 if(work()||admin())buttons+='<button onclick="go(\'workOrders\')">🔧 '+mt("workOrders")+' <span>›</span></button><button onclick="go(\'parts\')">📦 '+mt("partsInventory")+' <span>›</span></button><button onclick="go(\'workCalendar\')">📅 '+mt("workshopCalendar")+' <span>›</span></button><button onclick="go(\'vehicleHistory\')">📁 '+mt("vehicleHistory")+' <span>›</span></button><button onclick="go(\'workCosts\')">💶 '+mt("workshopCosts")+' <span>›</span></button>';
 if(admin())buttons+='<button onclick="go(\'costs\')">💶 '+mt("costAnalysis")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'aiDamage\')">🤖 '+t("aiDamageCheck")+' <span>›</span></button>';
 if(admin()||dev())buttons+='<button onclick="go(\'aiTraining\')">🧠 '+t("aiTraining")+' <span>›</span></button>';
 if(isDeputyRole())buttons+='<button onclick="go(\'pdfArchive\')">📄 '+mt("pdfArchive")+' <span>›</span></button>';
 return shell('<section class="rolePhone settingsPanel"><div class="phoneGreeting"><span>'+t("settings")+'</span></div><h2>'+t("settings")+'</h2><label>'+t("language")+'<select onchange="setLang(this.value)">'+LANG.map(function(l){return '<option value="'+l[0]+'" '+(S.lang===l[0]?"selected":"")+'>'+l[1]+'</option>'}).join("")+'</select></label><label>'+t("mode")+'<select onchange="setTheme(this.value)"><option value="light" '+(S.theme==="light"?"selected":"")+'>'+t("light")+'</option><option value="dark" '+(S.theme==="dark"?"selected":"")+'>'+t("dark")+'</option></select></label><div class="settingsList">'+buttons+'</div><button class="logoutAction" onclick="logout()">↩ '+t("logout")+'</button></section>');
}

function render(){
 restoreSession();
 masterNormalizeUsers();
 workshopDataInit();
 document.body.classList.toggle("dark",S.theme==="dark");
 var routes={home:home,vehicles:vehicles,check:check,report:report,more:more,status:statusPage,points:pointsPage,safety:safetyPage,notifications:notificationsPage,license:licensePage,fleetlive:fleetLivePage,maintenance:maintenancePage,costs:costsPage,documents:documentsPage,ranking:rankingPage,damageSummary:damageSummaryPage,damageBonus:damageBonusPage,aiDamage:aiDamagePage,aiTraining:aiTrainingPage,pdfArchive:deputyPdfArchivePage,settings:more,workOrders:workOrdersPage,parts:partsPage,workCalendar:workshopCalendarPage,vehicleHistory:vehicleHistoryPage,workCosts:workshopCostsPage};
 var root=document.getElementById("root");
 if(!S.user){root.innerHTML=loginView();return}
 root.innerHTML=(routes[S.tab]||home)();
 setTimeout(function(){if(S.tab==="check")initSig()},50);
}
workshopDataInit();


/* === V18.8 WERKSTATT EINSICHT MANAGEMENT === */

(function(){
 if(typeof MASTER_I18N==="undefined")window.MASTER_I18N={};
 var w={
  de:{workshopInsight:"Werkstattübersicht",openWorkshopOrders:"Offene Werkstattaufträge",vehiclesInRepair:"Fahrzeuge in Reparatur",workshopMonthCosts:"Werkstattkosten Monat",missingParts:"Fehlende Ersatzteile",workshopApproval:"Werkstatt-Freigabe",approveWorkshopOrder:"Auftrag freigeben",approvedByManagement:"Durch Management freigegeben",managementComment:"Management-Kommentar",costApproval:"Kosten genehmigen",lockOrder:"Auftrag sperren",unlockOrder:"Auftrag entsperren",managementView:"Management-Einsicht",workshopReports:"Werkstattberichte",repairProof:"Reparaturnachweis",invoice:"Rechnung",linkedChain:"Fahrzeug → Schaden → Arbeitsauftrag → Reparatur → Kosten → PDF → Historie"},
  en:{workshopInsight:"Workshop overview",openWorkshopOrders:"Open workshop orders",vehiclesInRepair:"Vehicles in repair",workshopMonthCosts:"Workshop costs month",missingParts:"Missing parts",workshopApproval:"Workshop approval",approveWorkshopOrder:"Approve order",approvedByManagement:"Approved by management",managementComment:"Management comment",costApproval:"Approve costs",lockOrder:"Lock order",unlockOrder:"Unlock order",managementView:"Management view",workshopReports:"Workshop reports",repairProof:"Repair proof",invoice:"Invoice",linkedChain:"Vehicle → Damage → Work order → Repair → Costs → PDF → History"},
  tr:{workshopInsight:"Atölye özeti",openWorkshopOrders:"Açık atölye işleri",vehiclesInRepair:"Onarımdaki araçlar",workshopMonthCosts:"Aylık atölye maliyeti",missingParts:"Eksik parçalar",workshopApproval:"Atölye onayı",approveWorkshopOrder:"İşi onayla",approvedByManagement:"Yönetim tarafından onaylandı",managementComment:"Yönetim yorumu",costApproval:"Maliyet onayı",lockOrder:"İşi kilitle",unlockOrder:"Kilidi aç",managementView:"Yönetim görünümü",workshopReports:"Atölye raporları",repairProof:"Onarım kanıtı",invoice:"Fatura",linkedChain:"Araç → Hasar → İş emri → Onarım → Maliyet → PDF → Geçmiş"},
  pl:{workshopInsight:"Przegląd warsztatu",openWorkshopOrders:"Otwarte zlecenia warsztatu",vehiclesInRepair:"Pojazdy w naprawie",workshopMonthCosts:"Koszty warsztatu miesiąc",missingParts:"Brakujące części",workshopApproval:"Zatwierdzenie warsztatu",approveWorkshopOrder:"Zatwierdź zlecenie",approvedByManagement:"Zatwierdzone przez kierownictwo",managementComment:"Komentarz kierownictwa",costApproval:"Zatwierdź koszty",lockOrder:"Zablokuj zlecenie",unlockOrder:"Odblokuj zlecenie",managementView:"Widok kierownictwa",workshopReports:"Raporty warsztatu",repairProof:"Potwierdzenie naprawy",invoice:"Faktura",linkedChain:"Pojazd → Szkoda → Zlecenie → Naprawa → Koszty → PDF → Historia"},
  ro:{workshopInsight:"Prezentare atelier",openWorkshopOrders:"Ordine atelier deschise",vehiclesInRepair:"Vehicule în reparație",workshopMonthCosts:"Costuri atelier lună",missingParts:"Piese lipsă",workshopApproval:"Aprobare atelier",approveWorkshopOrder:"Aprobă ordinul",approvedByManagement:"Aprobat de management",managementComment:"Comentariu management",costApproval:"Aprobă costuri",lockOrder:"Blochează ordin",unlockOrder:"Deblochează ordin",managementView:"Vizualizare management",workshopReports:"Rapoarte atelier",repairProof:"Dovadă reparație",invoice:"Factură",linkedChain:"Vehicul → Daună → Ordin → Reparație → Costuri → PDF → Istoric"}
 };
 Object.keys(w).forEach(function(l){MASTER_I18N[l]=Object.assign(MASTER_I18N[l]||{},w[l])});
})();

function canSeeWorkshopInsight(){
 return !!(work()||admin()||isDashboardRole()||isDeputyRole());
}
function canManageWorkshopInsight(){
 return !!(admin()||isDashboardRole()||isDeputyRole());
}
function workshopInsightStats(){
 workshopDataInit();
 var orders=S.workOrders||[];
 var open=orders.filter(function(o){return o.status!=="done"&&o.status!=="approved"}).length;
 var repairVehicles={};
 orders.forEach(function(o){if(o.status!=="done"&&o.status!=="approved"&&o.vehicleId)repairVehicles[o.vehicleId]=true});
 var costs=orders.reduce(function(a,o){return a+Number(o.estimateCost||0)},0);
 var missing=(S.partsInventory||[]).filter(function(p){return Number(p.stock)<=Number(p.min)}).length;
 return {open:open,vehicles:Object.keys(repairVehicles).length,costs:costs,missing:missing};
}
function approveWorkshopOrder(id){
 if(!canManageWorkshopInsight()){alert(mt("notAllowed"));return}
 workshopDataInit();
 var o=(S.workOrders||[]).find(function(x){return Number(x.id)===Number(id)});
 if(!o)return;
 o.status="approved";
 o.approvedBy=S.user?S.user.name:"";
 o.approvedAt=new Date().toLocaleString();
 o.managementApproved=true;
 workshopSave();render();
}
function lockWorkshopOrder(id){
 if(!canManageWorkshopInsight()){alert(mt("notAllowed"));return}
 var o=(S.workOrders||[]).find(function(x){return Number(x.id)===Number(id)});
 if(!o)return;
 o.locked=!o.locked;
 o.lockedBy=o.locked?(S.user?S.user.name:""):"";
 workshopSave();render();
}
function addManagementComment(id){
 if(!canManageWorkshopInsight()){alert(mt("notAllowed"));return}
 var el=document.getElementById("mgmtComment"+id);
 var o=(S.workOrders||[]).find(function(x){return Number(x.id)===Number(id)});
 if(o&&el&&el.value.trim()){
   o.managementComments=o.managementComments||[];
   o.managementComments.unshift({by:S.user?S.user.name:"",text:el.value.trim(),date:new Date().toLocaleString()});
   workshopSave();render();
 }
}
function managementWorkshopInsightPage(){
 if(!canSeeWorkshopInsight())return shell('<section class="card"><h2>'+mt("notAllowed")+'</h2></section>');
 workshopDataInit();
 var s=workshopInsightStats();
 var orders=(S.workOrders||[]).map(function(o){
   var comments=(o.managementComments||[]).map(function(c){return '<small>💬 '+c.date+' · '+c.by+': '+c.text+'</small>'}).join("");
   var controls=canManageWorkshopInsight()?'<div class="workControls"><button onclick="approveWorkshopOrder('+o.id+')">✅ '+mt("approveWorkshopOrder")+'</button><button class="secondary" onclick="lockWorkshopOrder('+o.id+')">'+(o.locked?'🔓 '+mt("unlockOrder"):'🔒 '+mt("lockOrder"))+'</button><input id="mgmtComment'+o.id+'" placeholder="'+mt("managementComment")+'"><button class="secondary" onclick="addManagementComment('+o.id+')">💬</button></div>':'';
   return '<div class="workItem"><div><b>'+o.title+'</b><small>'+((o.vehicle)||'')+' · '+mt('status')+': '+(o.managementApproved?mt("approvedByManagement"):mt('status'+String(o.status||"open").charAt(0).toUpperCase()+String(o.status||"open").slice(1)))+' · '+mt('mechanic')+': '+(o.mechanic||'-')+'</small><small>🤖 '+mt('estimatedCost')+': '+(o.estimateCost||0)+' € · '+mt('estimatedDuration')+': '+(o.estimateDuration||'-')+' · '+mt('suggestedParts')+': '+(o.parts||'-')+'</small><small>🔗 '+mt("linkedChain")+'</small>'+comments+'</div><div>'+controls+'<button class="secondary" onclick="archiveWorkOrderPdf('+o.id+')">PDF</button></div></div>';
 }).join("");
 var parts=(S.partsInventory||[]).filter(function(p){return Number(p.stock)<=Number(p.min)}).map(function(p){return '<div class="row"><span><b>'+p.name+'</b><br><small class="muted">'+mt('stock')+': '+p.stock+' · '+mt('minStock')+': '+p.min+' · '+mt('supplier')+': '+(p.supplier||'-')+'</small></span><span class="red">⚠ '+mt('reorderWarning')+'</span></div>'}).join("");
 return shell('<h1 class="sectionTitle">'+mt("workshopInsight")+'</h1><div class="dashKpis"><div class="dashKpi"><span>'+mt("openWorkshopOrders")+'</span><div><i>🔧</i><b>'+s.open+'</b></div></div><div class="dashKpi"><span>'+mt("vehiclesInRepair")+'</span><div><i>🚛</i><b>'+s.vehicles+'</b></div></div><div class="dashKpi"><span>'+mt("workshopMonthCosts")+'</span><div><i>💶</i><b>'+s.costs.toFixed(0)+' €</b></div></div><div class="dashKpi"><span>'+mt("missingParts")+'</span><div><i>📦</i><b>'+s.missing+'</b></div></div></div><section class="card"><h2>'+mt("managementView")+' · '+mt("workOrders")+'</h2>'+(orders||'<p class="muted">'+mt("noOrders")+'</p>')+'</section><section class="card"><h2>'+mt("missingParts")+'</h2>'+(parts||'<p class="muted">'+mt("noParts")+'</p>')+'</section>');
}

/* Dashboard: Chef/Stellvertretung/Fuhrpark sehen Werkstatt-KPI zusätzlich */
function exactManagementDashboard(){
 var drivers=allDrivers(),vehicles=S.vehicles||[],open=(S.damages||[]).filter(function(d){return d.status!=="done"}).length;
 var ws=workshopInsightStats();
 var avg=drivers.length?Math.round(drivers.reduce(function(a,d){return a+Number(pointTotal(d.id)||d.points||0)},0)/drivers.length):0;
 var name=(S.user&&S.user.name?S.user.name.split(" ")[0]:"");
 var current=getCurrentDateTime();
 var rows=drivers.slice(0,5).map(function(d){return '<div class="dashListRow"><span class="dashAvatar">👤</span><span><b>'+d.name+'</b></span>'+dashStatus(d)+'<span class="dashPoint">'+(pointTotal(d.id)||d.points||0)+'</span></div>'}).join("");
 return shell('<section class="exactDash"><div class="dashHero"><div><h1>'+mt('goodMorning')+'<br>'+name+'!</h1><p>'+mt('fleetOverview')+'</p></div><div class="dashClock"><small>'+current.date+'</small><b>'+current.time+' Uhr</b></div></div><div class="dashKpis"><div class="dashKpi"><span>'+mt('driversTotal')+'</span><div><i>👥</i><b>'+drivers.length+'</b></div><small class="green">'+mt('active')+': '+drivers.length+'</small></div><div class="dashKpi"><span>'+mt('vehiclesTotal')+'</span><div><i>🚚</i><b>'+vehicles.length+'</b></div><small class="blue">'+mt('inUse')+': '+Math.max(vehicles.length-1,0)+'</small></div><div class="dashKpi"><span>'+mt('openDamages')+'</span><div><i>⚠</i><b>'+open+'</b></div><small class="red">'+mt('urgent')+': '+Math.min(open,2)+'</small></div><div class="dashKpi"><span>'+mt("openWorkshopOrders")+'</span><div><i>🔧</i><b>'+ws.open+'</b></div><small class="orange">'+mt("vehiclesInRepair")+': '+ws.vehicles+'</small></div></div><div class="dashGridTwo"><section class="dashPanel"><h2>'+mt('driverStatus')+' <button onclick="go(\'vehicles\')">'+mt('showAll')+' →</button></h2>'+rows+'<button class="dashLink" onclick="go(\'vehicles\')">'+mt('showAllDrivers')+' →</button></section><section class="dashPanel"><h2>'+mt("workshopInsight")+' <button onclick="go(\'workshopInsight\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span>🔧</span><span>'+mt("openWorkshopOrders")+'</span><b>'+ws.open+'</b></div><div class="dashMetricLine"><span>🚛</span><span>'+mt("vehiclesInRepair")+'</span><b>'+ws.vehicles+'</b></div><div class="dashMetricLine"><span>💶</span><span>'+mt("workshopMonthCosts")+'</span><b>'+ws.costs.toFixed(0)+' €</b></div><div class="dashMetricLine"><span>📦</span><span>'+mt("missingParts")+'</span><b>'+ws.missing+'</b></div></section></div><div class="dashGridThree"><section class="dashPanel"><h2>'+mt('openDamages')+' <button onclick="go(\'report\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="red">⚠</span><span>'+mt('urgent')+'</span><b>'+Math.min(open,2)+'</b></div><div class="dashMetricLine"><span class="orange">⚠</span><span>'+mt('high')+'</span><b>'+Math.max(open-2,0)+'</b></div><div class="dashMetricLine"><span class="yellow">⚠</span><span>'+mt('medium')+'</span><b>0</b></div></section><section class="dashPanel"><h2>'+mt('dueChecks')+' <button onclick="go(\'maintenance\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('thisWeek')+'</span><b>'+vehicles.length+'</b></div><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('nextWeek')+'</span><b>3</b></div><div class="dashMetricLine"><span class="blue">▣</span><span>'+mt('in30Days')+'</span><b>4</b></div></section><section class="dashPanel"><h2>'+mt('pointsOverview')+'</h2><div class="dashDonut"><div><b>'+avg+'</b><small>'+mt('average')+'</small></div></div><div class="dashLegend"><span class="green">● '+mt('good')+'</span><span class="yellow">● '+mt('medium')+'</span><span class="red">● '+mt('critical')+'</span></div><button class="dashLink" onclick="go(\'points\')">'+mt('openPoints')+' →</button></section></div></section>');
}

function shell(content){
 var nav;
 if(dev())nav=[["home","⌂",t("home")],["fleetlive","▦",t("system")],["notifications","◷",t("notifications")],["more","☰",t("more")]];
 else if(S.user&&S.user.role==="workshop")nav=[["home","⌂",t("home")],["workOrders","🔧",mt("workOrders")],["parts","📦",mt("partsInventory")],["more","☰",t("more")]];
 else if(isDashboardRole())nav=[["home","⌂",t("home")],["workshopInsight","🔧",mt("workshopInsight")],["report","⚠",t("report")],["more","☰",t("more")]];
 else nav=[["home","⌂",t("home")],["check","☑",t("departureCheck")],["report","⚠",t("report")],["more","☰",t("more")]];
 return topbar()+'<main class="app ziel-app">'+(S.tab!=="home"?'<button class="secondary backBtn" onclick="back()">← '+t("back")+'</button>':'')+content+'</main><nav class="nav ziel-nav" style="grid-template-columns:repeat('+nav.length+',1fr)">'+nav.map(function(n){return '<button class="'+(S.tab===n[0]?'active':'')+'" onclick="go(\''+n[0]+'\')"><span class="navIcon">'+n[1]+'</span>'+n[2]+'</button>'}).join("")+'</nav>';
}
function more(){
 var buttons='';
 buttons+='<button onclick="go(\'license\')">🪪 '+t("licenseCheck")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'documents\')">📂 '+t("documentFolder")+' <span>›</span></button>';
 if(canSeeWorkshopInsight())buttons+='<button onclick="go(\'workshopInsight\')">🔧 '+mt("workshopInsight")+' <span>›</span></button>';
 if(admin()||work())buttons+='<button onclick="go(\'maintenance\')">🛠 '+t("maintenancePlanner")+' <span>›</span></button>';
 if(work()||admin())buttons+='<button onclick="go(\'workOrders\')">🔧 '+mt("workOrders")+' <span>›</span></button><button onclick="go(\'parts\')">📦 '+mt("partsInventory")+' <span>›</span></button><button onclick="go(\'workCalendar\')">📅 '+mt("workshopCalendar")+' <span>›</span></button><button onclick="go(\'vehicleHistory\')">📁 '+mt("vehicleHistory")+' <span>›</span></button><button onclick="go(\'workCosts\')">💶 '+mt("workshopCosts")+' <span>›</span></button>';
 if(admin())buttons+='<button onclick="go(\'costs\')">💶 '+mt("costAnalysis")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'aiDamage\')">🤖 '+t("aiDamageCheck")+' <span>›</span></button>';
 if(admin()||dev())buttons+='<button onclick="go(\'aiTraining\')">🧠 '+t("aiTraining")+' <span>›</span></button>';
 if(isDeputyRole()||admin()||work())buttons+='<button onclick="go(\'pdfArchive\')">📄 '+mt("pdfArchiveMain")+' <span>›</span></button>';
 return shell('<section class="rolePhone settingsPanel"><div class="phoneGreeting"><span>'+t("settings")+'</span></div><h2>'+t("settings")+'</h2><label>'+t("language")+'<select onchange="setLang(this.value)">'+LANG.map(function(l){return '<option value="'+l[0]+'" '+(S.lang===l[0]?"selected":"")+'>'+l[1]+'</option>'}).join("")+'</select></label><label>'+t("mode")+'<select onchange="setTheme(this.value)"><option value="light" '+(S.theme==="light"?"selected":"")+'>'+t("light")+'</option><option value="dark" '+(S.theme==="dark"?"selected":"")+'>'+t("dark")+'</option></select></label><div class="settingsList">'+buttons+'</div><button class="logoutAction" onclick="logout()">↩ '+t("logout")+'</button></section>');
}
function render(){
 restoreSession();
 masterNormalizeUsers();
 workshopDataInit();
 document.body.classList.toggle("dark",S.theme==="dark");
 var routes={home:home,vehicles:vehicles,check:check,report:report,more:more,status:statusPage,points:pointsPage,safety:safetyPage,notifications:notificationsPage,license:licensePage,fleetlive:fleetLivePage,maintenance:maintenancePage,costs:costsPage,documents:documentsPage,ranking:rankingPage,damageSummary:damageSummaryPage,damageBonus:damageBonusPage,aiDamage:aiDamagePage,aiTraining:aiTrainingPage,pdfArchive:deputyPdfArchivePage,settings:more,workOrders:workOrdersPage,parts:partsPage,workCalendar:workshopCalendarPage,vehicleHistory:vehicleHistoryPage,workCosts:workshopCostsPage,workshopInsight:managementWorkshopInsightPage};
 var root=document.getElementById("root");
 if(!S.user){root.innerHTML=loginView();return}
 root.innerHTML=(routes[S.tab]||home)();
 setTimeout(function(){if(S.tab==="check")initSig()},50);
}


/* === FINAL MASTER RELEASE V18.9 KONSOLIDIERT OHNE EMAIL === */

/* Erweiterte Übersetzungen für bisher fehlende finale Bereiche */
(function(){
 if(typeof MASTER_I18N==="undefined")window.MASTER_I18N={};
 var pack={
  de:{
   pdfArchiveMain:"PDF-Archiv",departurePdfs:"Abfahrtskontrollen",workshopPdfs:"Werkstatt",archiveCategory:"Kategorie",
   vehicleFileArchived:"Fahrzeugakte wurde im Werkstatt-Archiv hinterlegt",workshopPdfArchive:"Werkstatt PDF-Archiv",
   departurePdfArchive:"Abfahrtskontrollen PDF-Archiv",noWorkshopPdfs:"Noch keine Werkstatt-PDFs vorhanden",
   workOrderPdfArchived:"Arbeitsauftrag wurde im Werkstatt-Archiv hinterlegt",allFormsChecked:"Alle Formulare wurden geprüft",
   invoice:"Rechnung",repairProof:"Reparaturnachweis",workshopReports:"Werkstattberichte",exportPdf:"PDF erzeugen",
   emailPreparedOnly:"E-Mail-Versand ist vorbereitet, aber nicht aktiv. Backend erforderlich.",
   loginFailedInline:"Login fehlgeschlagen. Bitte Benutzername und Passwort prüfen.",
   save:"Speichern",required:"Bitte alle Pflichtfelder ausfüllen.",notAllowed:"Keine Berechtigung",
   completeTranslationNote:"Alle neu eingebauten Bereiche sind übersetzbar."
  },
  en:{
   pdfArchiveMain:"PDF archive",departurePdfs:"Departure checks",workshopPdfs:"Workshop",archiveCategory:"Category",
   vehicleFileArchived:"Vehicle file has been stored in the workshop archive",workshopPdfArchive:"Workshop PDF archive",
   departurePdfArchive:"Departure checks PDF archive",noWorkshopPdfs:"No workshop PDFs yet",
   workOrderPdfArchived:"Work order has been stored in the workshop archive",allFormsChecked:"All forms have been checked",
   invoice:"Invoice",repairProof:"Repair proof",workshopReports:"Workshop reports",exportPdf:"Create PDF",
   emailPreparedOnly:"E-mail sending is prepared but not active. Backend required.",
   loginFailedInline:"Login failed. Please check username and password.",
   save:"Save",required:"Please complete all required fields.",notAllowed:"Not authorized",
   completeTranslationNote:"All newly added areas are translatable."
  },
  tr:{
   pdfArchiveMain:"PDF arşivi",departurePdfs:"Çıkış kontrolleri",workshopPdfs:"Atölye",archiveCategory:"Kategori",
   vehicleFileArchived:"Araç dosyası atölye arşivine kaydedildi",workshopPdfArchive:"Atölye PDF arşivi",
   departurePdfArchive:"Çıkış kontrolleri PDF arşivi",noWorkshopPdfs:"Henüz atölye PDF'i yok",
   workOrderPdfArchived:"İş emri atölye arşivine kaydedildi",allFormsChecked:"Tüm formlar kontrol edildi",
   invoice:"Fatura",repairProof:"Onarım kanıtı",workshopReports:"Atölye raporları",exportPdf:"PDF oluştur",
   emailPreparedOnly:"E-posta gönderimi hazırlandı ama aktif değil. Backend gerekli.",
   loginFailedInline:"Giriş başarısız. Lütfen kullanıcı adı ve şifreyi kontrol edin.",
   save:"Kaydet",required:"Lütfen tüm zorunlu alanları doldurun.",notAllowed:"Yetkiniz yok",
   completeTranslationNote:"Yeni eklenen tüm alanlar çevrilebilir."
  },
  pl:{
   pdfArchiveMain:"Archiwum PDF",departurePdfs:"Kontrole wyjazdowe",workshopPdfs:"Warsztat",archiveCategory:"Kategoria",
   vehicleFileArchived:"Akta pojazdu zapisano w archiwum warsztatu",workshopPdfArchive:"Archiwum PDF warsztatu",
   departurePdfArchive:"Archiwum PDF kontroli wyjazdowych",noWorkshopPdfs:"Brak PDF warsztatu",
   workOrderPdfArchived:"Zlecenie zapisano w archiwum warsztatu",allFormsChecked:"Wszystkie formularze sprawdzone",
   invoice:"Faktura",repairProof:"Potwierdzenie naprawy",workshopReports:"Raporty warsztatu",exportPdf:"Utwórz PDF",
   emailPreparedOnly:"Wysyłka e-mail jest przygotowana, ale nieaktywna. Wymagany backend.",
   loginFailedInline:"Logowanie nieudane. Sprawdź nazwę użytkownika i hasło.",
   save:"Zapisz",required:"Wypełnij wszystkie wymagane pola.",notAllowed:"Brak uprawnień",
   completeTranslationNote:"Wszystkie nowe obszary są tłumaczalne."
  },
  ro:{
   pdfArchiveMain:"Arhivă PDF",departurePdfs:"Controale plecare",workshopPdfs:"Atelier",archiveCategory:"Categorie",
   vehicleFileArchived:"Fișa vehiculului a fost salvată în arhiva atelierului",workshopPdfArchive:"Arhivă PDF atelier",
   departurePdfArchive:"Arhivă PDF controale plecare",noWorkshopPdfs:"Nu există PDF-uri atelier",
   workOrderPdfArchived:"Ordinul a fost salvat în arhiva atelierului",allFormsChecked:"Toate formularele au fost verificate",
   invoice:"Factură",repairProof:"Dovadă reparație",workshopReports:"Rapoarte atelier",exportPdf:"Creează PDF",
   emailPreparedOnly:"Trimiterea e-mail este pregătită, dar nu activă. Backend necesar.",
   loginFailedInline:"Autentificare eșuată. Verificați utilizatorul și parola.",
   save:"Salvează",required:"Completați toate câmpurile obligatorii.",notAllowed:"Fără permisiune",
   completeTranslationNote:"Toate zonele noi sunt traductibile."
  },
  ru:{
   pdfArchiveMain:"PDF-архив",departurePdfs:"Предрейсовые проверки",workshopPdfs:"Мастерская",archiveCategory:"Категория",
   vehicleFileArchived:"Файл ТС сохранен в архиве мастерской",workshopPdfArchive:"PDF-архив мастерской",
   departurePdfArchive:"PDF-архив предрейсовых проверок",noWorkshopPdfs:"PDF мастерской пока нет",
   workOrderPdfArchived:"Заказ сохранен в архиве мастерской",allFormsChecked:"Все формы проверены",
   invoice:"Счет",repairProof:"Подтверждение ремонта",workshopReports:"Отчеты мастерской",exportPdf:"Создать PDF",
   emailPreparedOnly:"Отправка e-mail подготовлена, но не активна. Требуется backend.",
   loginFailedInline:"Ошибка входа. Проверьте имя пользователя и пароль.",
   save:"Сохранить",required:"Заполните все обязательные поля.",notAllowed:"Нет разрешения",
   completeTranslationNote:"Все новые области доступны для перевода."
  },
  uk:{
   pdfArchiveMain:"PDF-архів",departurePdfs:"Передрейсові перевірки",workshopPdfs:"Майстерня",archiveCategory:"Категорія",
   vehicleFileArchived:"Файл авто збережено в архіві майстерні",workshopPdfArchive:"PDF-архів майстерні",
   departurePdfArchive:"PDF-архів передрейсових перевірок",noWorkshopPdfs:"PDF майстерні ще немає",
   workOrderPdfArchived:"Робочий наказ збережено в архіві майстерні",allFormsChecked:"Усі форми перевірено",
   invoice:"Рахунок",repairProof:"Підтвердження ремонту",workshopReports:"Звіти майстерні",exportPdf:"Створити PDF",
   emailPreparedOnly:"Надсилання e-mail підготовлено, але не активне. Потрібен backend.",
   loginFailedInline:"Помилка входу. Перевірте ім’я користувача та пароль.",
   save:"Зберегти",required:"Заповніть усі обов’язкові поля.",notAllowed:"Немає дозволу",
   completeTranslationNote:"Усі нові розділи перекладаються."
  },
  ar:{
   pdfArchiveMain:"أرشيف PDF",departurePdfs:"فحوصات الانطلاق",workshopPdfs:"الورشة",archiveCategory:"الفئة",
   vehicleFileArchived:"تم حفظ ملف المركبة في أرشيف الورشة",workshopPdfArchive:"أرشيف PDF الورشة",
   departurePdfArchive:"أرشيف PDF لفحوصات الانطلاق",noWorkshopPdfs:"لا توجد ملفات PDF للورشة بعد",
   workOrderPdfArchived:"تم حفظ أمر العمل في أرشيف الورشة",allFormsChecked:"تم فحص جميع النماذج",
   invoice:"فاتورة",repairProof:"إثبات الإصلاح",workshopReports:"تقارير الورشة",exportPdf:"إنشاء PDF",
   emailPreparedOnly:"إرسال البريد الإلكتروني مُجهّز لكنه غير فعال. يلزم Backend.",
   loginFailedInline:"فشل تسجيل الدخول. يرجى التحقق من اسم المستخدم وكلمة المرور.",
   save:"حفظ",required:"يرجى ملء جميع الحقول المطلوبة.",notAllowed:"غير مصرح",
   completeTranslationNote:"كل الأقسام الجديدة قابلة للترجمة."
  }
 };
 Object.keys(pack).forEach(function(l){MASTER_I18N[l]=Object.assign(MASTER_I18N[l]||{},pack[l])});
})();

/* Persistenz und Sitzungsstatus: angemeldet bleiben + aktuelle Seite behalten */
function saveAll(){
 localStorage.setItem("fc_v17_users",JSON.stringify(S.users||[]));
 localStorage.setItem("fc_v17_vehicles",JSON.stringify(S.vehicles||[]));
 localStorage.setItem("fc_v17_points",JSON.stringify(S.points||[]));
 localStorage.setItem("fc_v17_damages",JSON.stringify(S.damages||[]));
 localStorage.setItem("fc_v17_inspections",JSON.stringify(S.inspections||[]));
 localStorage.setItem("fc_v17_docs",JSON.stringify(S.docs||[]));
 localStorage.setItem("fc_v17_costs",JSON.stringify(S.costs||[]));
 localStorage.setItem("fc_v17_maintenance",JSON.stringify(S.maintenance||[]));
 localStorage.setItem("fc_v17_licenses",JSON.stringify(S.licenses||[]));
 localStorage.setItem("fc_v17_ai_training",JSON.stringify(S.aiTraining||[]));
 localStorage.setItem("fc_v17_mail_queue",JSON.stringify(S.mailQueue||[]));
 localStorage.setItem("fc_v17_pdf_archive",JSON.stringify(S.pdfArchive||[]));
 localStorage.setItem("fc_v18_workshop_pdf_archive",JSON.stringify(S.workshopPdfArchive||[]));
 localStorage.setItem("fc_v18_work_orders",JSON.stringify(S.workOrders||[]));
 localStorage.setItem("fc_v18_parts_inventory",JSON.stringify(S.partsInventory||[]));
 localStorage.setItem("fc_v18_workshop_calendar",JSON.stringify(S.workshopAppointments||[]));
 localStorage.setItem("fc_v18_workshop_notes",JSON.stringify(S.workshopNotes||[]));
 localStorage.setItem("fc_v17_lang",JSON.stringify(S.lang||"de"));
 localStorage.setItem("fc_v17_theme",JSON.stringify(S.theme||"dark"));
 if(S.user)localStorage.setItem("fc_v17_session_user",JSON.stringify({id:S.user.id,login:S.user.login}));
 if(S.tab)localStorage.setItem("fc_v17_session_tab",JSON.stringify(S.tab));
}
var FC_SESSION_RESTORED=false;
function restoreSession(){
 masterNormalizeUsers();
 var sess=mLoad("fc_v17_session_user",null);
 if(sess&&sess.login&&!S.user){
  var u=(S.users||[]).find(function(x){return String(x.login||"").toLowerCase()===String(sess.login||"").toLowerCase()||Number(x.id)===Number(sess.id)});
  if(u)S.user=Object.assign({},u);
 }
 if(!FC_SESSION_RESTORED){S.tab=mLoad("fc_v17_session_tab",S.tab||"home");FC_SESSION_RESTORED=true;}
 S.lang=mLoad("fc_v17_lang",S.lang||"de");
 S.theme=mLoad("fc_v17_theme",S.theme||"dark");
}
function logout(){localStorage.removeItem("fc_v17_session_user");localStorage.removeItem("fc_v17_session_tab");mSave("fc_v17_lang",S.lang||"de");S.user=null;S.tab="home";render()}
function go(tab){S.tab=tab;FC_SESSION_RESTORED=true;localStorage.setItem("fc_v17_session_tab",JSON.stringify(tab));render()}

/* Roter Loginfehler unter dem Button */
function loginView(){
 var logo=(window.FC_LOGO?'<img src="'+window.FC_LOGO+'" alt="Fleet Control">':'<div class="brandIcon">🛡</div>');
 return '<div class="loginPage"><section class="loginCard"><div class="brand">'+logo+'<div><h1>Fleet Control</h1><p>Einfach. Sicher. Zuverlässig.</p></div></div><h2>'+t("welcomeBack")+'</h2><p class="muted">'+t("loginHint")+'</p><form onsubmit="login(event)"><div class="inputIcon">👤<input id="loginName" placeholder="'+t("username")+'" autocomplete="username"></div><div class="inputIcon">🔒<input id="loginPass" type="password" placeholder="'+t("password")+'" autocomplete="current-password"><button type="button" class="eyeBtn" onclick="togglePassword()">👁</button></div><button class="loginBtn" type="submit">↪ '+t("login")+'</button><div id="loginError" class="loginError" style="display:none"></div></form><div class="roleTiles"><div>👤<b>'+t("driver")+'</b><small>Abfahrt & Kontrolle</small></div><div>🔧<b>'+t("workshop")+'</b><small>Reparatur & Wartung</small></div><div>🚚<b>'+t("fleet")+'</b><small>Fahrzeuge & Status</small></div><div>📊<b>'+t("boss")+'</b><small>Kennzahlen & Boni</small></div><div>⌘<b>'+t("developer")+'</b><small>System & Daten</small></div></div><p class="muted foot">🌐 '+(S.lang||"DE").toUpperCase()+' · Datenschutz · Hilfe</p></section><aside class="loginInfo"><h2>Ihre Flotte. Ihre Kontrolle.</h2><p>Behalte Fahrzeuge, Fahrer, Wartungen, Schäden und Kennzahlen im Blick.</p><div class="chips"><span>♡ Sicher</span><span>☁ Cloud-ready</span><span>▣ Mobil</span><span>⚡ Schnell</span></div><small>Version 18.9 · Final Master</small></aside></div>';
}
function login(e){
 if(e&&e.preventDefault)e.preventDefault();
 masterNormalizeUsers();
 var err=document.getElementById("loginError");if(err){err.style.display="none";err.textContent=""}
 var n=(document.getElementById("loginName")&&document.getElementById("loginName").value||"").trim().toLowerCase();
 var p=(document.getElementById("loginPass")&&document.getElementById("loginPass").value||"").trim();
 if(n==="hopper.m")n="hoppe.m";
 var u=(S.users||[]).find(function(x){return String(x.login||x.user||"").trim().toLowerCase()===n&&String(x.password||x.pass||"").trim()===p});
 if(!u){if(err){err.textContent=mt("loginFailedInline");err.style.display="block"}return}
 S.user=Object.assign({},u);S.lang=mLoad("fc_v17_lang",u.language||"de");S.tab=mLoad("fc_v17_session_tab","home");
 var av=(S.vehicles||[]).filter(function(v){return Number(v.assigned)===Number(S.user.id)});if(av[0])S.activeVehicle=av[0].id;
 saveAll();render();
}

/* Reine Fahrer sauber begrenzen */
function isPureDriver(){return !!(S.user&&S.user.role==="driver"&&(!S.user.extraRoles||S.user.extraRoles.length===0))}
function canAwardPoints(){return !!(S.user&&!isPureDriver()&&(S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||S.user.role==="admin"||mExtra("boss")||mExtra("fleet")||mExtra("deputy")||mExtra("admin")))}
function canApproveAiDamage(){return canAwardPoints()}
function isChefFullAccess(){return !!(S.user&&!isPureDriver()&&(S.user.role==="boss"||S.user.role==="admin"||mExtra("boss")||mExtra("admin")))}
function isDashboardRole(){return !!(S.user&&!isPureDriver()&&(S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||mExtra("boss")||mExtra("fleet")||mExtra("deputy")))}
function admin(){return !!(S.user&&!isPureDriver()&&(S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="developer"||S.user.role==="admin"||mExtra("boss")||mExtra("fleet")||mExtra("developer")||mExtra("admin")))}
function work(){return !!(S.user&&!isPureDriver()&&(S.user.role==="workshop"||mExtra("workshop")||isChefFullAccess()))}

/* PDF-Archiv Kategorien */
function ensurePdfArchive(){
 S.pdfArchive=S.pdfArchive||mLoad("fc_v17_pdf_archive",[]);
 S.workshopPdfArchive=S.workshopPdfArchive||mLoad("fc_v18_workshop_pdf_archive",[]);
 return S.pdfArchive;
}
function savePdfArchives(){localStorage.setItem("fc_v17_pdf_archive",JSON.stringify(S.pdfArchive||[]));localStorage.setItem("fc_v18_workshop_pdf_archive",JSON.stringify(S.workshopPdfArchive||[]))}
function archiveInspectionPdf(record){
 ensurePdfArchive();
 S.pdfArchive.unshift({id:Date.now(),category:"departure",inspectionId:record.id,driver:record.driver,driverName:record.driverName,vehicle:record.vehicle,date:record.date,title:mt("departurePdfs")+" · "+record.driverName+" · "+record.vehicle,pdfHtml:inspectionPdfHtml(record),created:new Date().toLocaleString(),visibleFor:"management"});
 savePdfArchives();
}
function archiveWorkshopPdf(item){
 ensurePdfArchive();
 S.workshopPdfArchive.unshift({id:Date.now(),category:"workshop",vehicleId:item.vehicleId||null,vehicle:item.vehicle||"",title:item.title||mt("completeVehicleFile"),date:item.date||new Date().toLocaleString(),type:item.type||"vehicle_file",pdfHtml:item.pdfHtml||"",created:new Date().toLocaleString(),visibleFor:"management"});
 savePdfArchives();
}
function inspectionPdfHtml(record){
 var rows=(record.checks||[]).map(function(c){return '<tr><td>'+c.label+'</td><td>'+(c.checked?'✓':'—')+'</td><td>'+(c.comment||'')+'</td></tr>'}).join("");
 var imgs=(record.photos||[]).length?record.photos.map(function(p){return '<li>'+p+'</li>'}).join(""):'<li>'+mt('noImages')+'</li>';
 var damages=(S.damages||[]).filter(function(d){return Number(d.driver)===Number(record.driver)||String(d.vehicle||"")===String(record.vehicle||"")});
 var dmg=damages.length?damages.map(function(d){return '<li><b>'+(d.position||'')+'</b> – '+(d.description||'')+' '+(d.photo?'('+d.photo+')':'')+'</li>'}).join(""):'<li>'+mt('noOpenDamages')+'</li>';
 return '<html><head><title>'+mt('detailedDeparturePdf')+'</title><style>body{font-family:Arial;padding:24px;color:#111}table{width:100%;border-collapse:collapse;margin-top:12px}td,th{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f3f3f3}.muted{color:#666}</style></head><body><h1>'+mt('detailedDeparturePdf')+'</h1><p class="muted">'+mt('reportContains')+'</p><p><b>'+mt('driver')+':</b> '+record.driverName+'</p><p><b>'+t('vehicle')+':</b> '+record.vehicle+'</p><p><b>Datum:</b> '+record.date+'</p><h2>'+mt('checkItems')+'</h2><table><thead><tr><th>Prüfpunkt</th><th>Status</th><th>'+mt('comments')+'</th></tr></thead><tbody>'+rows+'</tbody></table><h2>'+mt('damageImages')+'</h2><ul>'+imgs+'</ul><h2>'+mt('allDamagesList')+'</h2><ul>'+dmg+'</ul><h2>'+t('signature')+'</h2><p>'+(record.signature?mt('signaturePresent'):mt('signatureMissing'))+'</p></body></html>';
}
function queueInspectionMail(record){
 S.mailQueue=S.mailQueue||[];
 S.mailQueue.unshift({id:Date.now(),to:MAIL_TO,subject:"Abfahrtskontrolle "+(record.vehicle||"")+" "+(record.date||""),type:"inspection_pdf",inspectionId:record.id,status:"prepared_backend_required",pdfHtml:inspectionPdfHtml(record),note:mt("emailPreparedOnly"),created:new Date().toLocaleString()});
 archiveInspectionPdf(record);
 saveAll();
}

/* Fahrzeug-/Werkstatt-PDF automatisch in Werkstatt-Archiv */
function vehicleFilePdfHtml(id){
 var v=(S.vehicles||[]).find(function(x){return Number(x.id)===Number(id)})||{};
 var damages=(S.damages||[]).filter(function(d){return (d.vehicle||"").indexOf(v.plate)>=0||(d.vehicle||"").indexOf(v.name)>=0});
 var orders=(S.workOrders||[]).filter(function(o){return Number(o.vehicleId)===Number(id)||(o.vehicle||"").indexOf(v.plate)>=0});
 return '<html><head><title>'+mt('completeVehicleFile')+'</title><style>body{font-family:Arial;padding:24px;color:#111}table{width:100%;border-collapse:collapse;margin-top:12px}td,th{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f3f3f3}</style></head><body><h1>'+mt('completeVehicleFile')+'</h1><h2>'+((v.name||"")+' '+(v.plate||""))+'</h2><p>'+mt('huTuv')+': '+(v.hu||v.tuv||'-')+' · '+mt('spCheck')+': '+(v.sp||'-')+' · '+mt('tachoCheck')+': '+(v.tacho||'-')+'</p><h2>'+mt('allDamagesList')+'</h2><table><tr><th>'+mt('damagePhoto')+'</th><th>'+t('description')+'</th><th>'+mt('status')+'</th></tr>'+((damages||[]).map(function(d){return '<tr><td>'+(d.photo||'-')+'</td><td>'+(d.position||'')+' · '+(d.description||'')+'</td><td>'+statusText(d.status)+'</td></tr>'}).join("")||'<tr><td colspan="3">-</td></tr>')+'</table><h2>'+mt('workOrders')+'</h2><table><tr><th>'+mt('orderTitle')+'</th><th>'+mt('mechanic')+'</th><th>'+mt('parts')+'</th><th>'+mt('estimatedCost')+'</th><th>'+mt('status')+'</th></tr>'+((orders||[]).map(function(o){return '<tr><td>'+o.title+'</td><td>'+(o.mechanic||'-')+'</td><td>'+(o.parts||'-')+'</td><td>'+(o.estimateCost||0)+' €</td><td>'+(o.status||'-')+'</td></tr>'}).join("")||'<tr><td colspan="5">-</td></tr>')+'</table></body></html>';
}
function openVehicleFilePdf(id){
 var html=vehicleFilePdfHtml(id);
 var v=(S.vehicles||[]).find(function(x){return Number(x.id)===Number(id)})||{};
 archiveWorkshopPdf({vehicleId:id,vehicle:(v.name||"")+" "+(v.plate||""),title:mt("completeVehicleFile")+" · "+((v.name||"")+" "+(v.plate||"")),type:"vehicle_file",pdfHtml:html});
 alert(mt("vehicleFileArchived"));
 var w=window.open("", "_blank");if(w&&w.document){w.document.write(html);w.document.close();}
}
function archiveWorkOrderPdf(id){
 workshopDataInit();
 var o=(S.workOrders||[]).find(function(x){return Number(x.id)===Number(id)});
 if(!o)return;
 var html='<html><head><title>'+mt('workOrders')+'</title><style>body{font-family:Arial;padding:24px;color:#111}table{width:100%;border-collapse:collapse}td,th{border:1px solid #ddd;padding:8px}</style></head><body><h1>'+mt('workOrders')+'</h1><h2>'+o.title+'</h2><p><b>'+t('vehicle')+':</b> '+(o.vehicle||'-')+'</p><p><b>'+mt('mechanic')+':</b> '+(o.mechanic||'-')+'</p><p><b>'+mt('status')+':</b> '+(o.status||'-')+'</p><p><b>'+mt('parts')+':</b> '+(o.parts||'-')+'</p><p><b>'+mt('laborHours')+':</b> '+(o.laborHours||'-')+'</p><p><b>'+mt('estimatedCost')+':</b> '+(o.estimateCost||0)+' €</p><p><b>'+mt('estimatedDuration')+':</b> '+(o.estimateDuration||'-')+'</p><p><b>'+mt('beforePhoto')+':</b> '+(o.beforePhoto||'-')+'</p><p><b>'+mt('afterPhoto')+':</b> '+(o.afterPhoto||'-')+'</p></body></html>';
 archiveWorkshopPdf({vehicleId:o.vehicleId,vehicle:o.vehicle,title:mt('workOrders')+' · '+o.title,type:'work_order',pdfHtml:html});
 alert(mt("workOrderPdfArchived"));
}

/* Archivansicht mit zwei Kategorien */
function deputyPdfArchivePage(){
 if(!isDeputyRole()&&!admin()&&!work()&&!isDashboardRole())return shell('<section class="card"><h2>'+mt('notAllowed')+'</h2></section>');
 ensurePdfArchive();
 var dep=S.pdfArchive||[];
 var ws=S.workshopPdfArchive||[];
 return shell('<h1 class="sectionTitle">'+mt('pdfArchiveMain')+'</h1><section class="card"><h2>'+mt('departurePdfArchive')+'</h2>'+(dep.map(function(p){return '<div class="row"><span><b>'+(p.title||p.driverName)+'</b><br><small class="muted">'+(p.vehicle||'')+' · '+(p.date||p.created)+' · '+mt('archiveCategory')+': '+mt('departurePdfs')+'</small></span><button onclick="openArchivedPdf('+p.id+')">'+mt('viewPdf')+'</button></div>'}).join("")||'<p class="muted">'+mt('noPdfReports')+'</p>')+'</section><section class="card"><h2>'+mt('workshopPdfArchive')+'</h2>'+(ws.map(function(p){return '<div class="row"><span><b>'+p.title+'</b><br><small class="muted">'+(p.vehicle||'')+' · '+(p.date||p.created)+' · '+mt('archiveCategory')+': '+mt('workshopPdfs')+'</small></span><button onclick="openWorkshopArchivedPdf('+p.id+')">'+mt('viewPdf')+'</button></div>'}).join("")||'<p class="muted">'+mt('noWorkshopPdfs')+'</p>')+'</section>');
}
function openArchivedPdf(id){ensurePdfArchive();var p=(S.pdfArchive||[]).find(function(x){return Number(x.id)===Number(id)});if(!p)return;var w=window.open("", "_blank");if(w&&w.document){w.document.write(p.pdfHtml||"");w.document.close();}}
function openWorkshopArchivedPdf(id){ensurePdfArchive();var p=(S.workshopPdfArchive||[]).find(function(x){return Number(x.id)===Number(id)});if(!p)return;var w=window.open("", "_blank");if(w&&w.document){w.document.write(p.pdfHtml||"");w.document.close();}}

/* Werkstatt-Einsicht für Chef/Fuhrpark/Stellvertretung */
function canSeeWorkshopInsight(){return !!(work()||admin()||isDashboardRole()||isDeputyRole())}
function canManageWorkshopInsight(){return !!(admin()||isDashboardRole()||isDeputyRole())}
function workshopInsightStats(){
 workshopDataInit();
 var orders=S.workOrders||[];
 var open=orders.filter(function(o){return o.status!=="done"&&o.status!=="approved"}).length;
 var repairVehicles={};orders.forEach(function(o){if(o.status!=="done"&&o.status!=="approved"&&o.vehicleId)repairVehicles[o.vehicleId]=true});
 var costs=orders.reduce(function(a,o){return a+Number(o.estimateCost||0)},0);
 var missing=(S.partsInventory||[]).filter(function(p){return Number(p.stock)<=Number(p.min)}).length;
 return {open:open,vehicles:Object.keys(repairVehicles).length,costs:costs,missing:missing};
}
function approveWorkshopOrder(id){if(!canManageWorkshopInsight()){alert(mt("notAllowed"));return}var o=(S.workOrders||[]).find(function(x){return Number(x.id)===Number(id)});if(o){o.status="approved";o.managementApproved=true;o.approvedBy=S.user?S.user.name:"";o.approvedAt=new Date().toLocaleString();workshopSave();render();}}
function lockWorkshopOrder(id){if(!canManageWorkshopInsight()){alert(mt("notAllowed"));return}var o=(S.workOrders||[]).find(function(x){return Number(x.id)===Number(id)});if(o){o.locked=!o.locked;o.lockedBy=o.locked?(S.user?S.user.name:""):"";workshopSave();render();}}
function addManagementComment(id){if(!canManageWorkshopInsight()){alert(mt("notAllowed"));return}var el=document.getElementById("mgmtComment"+id);var o=(S.workOrders||[]).find(function(x){return Number(x.id)===Number(id)});if(o&&el&&el.value.trim()){o.managementComments=o.managementComments||[];o.managementComments.unshift({by:S.user?S.user.name:"",text:el.value.trim(),date:new Date().toLocaleString()});workshopSave();render();}}
function managementWorkshopInsightPage(){
 if(!canSeeWorkshopInsight())return shell('<section class="card"><h2>'+mt("notAllowed")+'</h2></section>');
 workshopDataInit();
 var s=workshopInsightStats();
 var orders=(S.workOrders||[]).map(function(o){var comments=(o.managementComments||[]).map(function(c){return '<small>💬 '+c.date+' · '+c.by+': '+c.text+'</small>'}).join("");var controls=canManageWorkshopInsight()?'<div class="workControls"><button onclick="approveWorkshopOrder('+o.id+')">✅ '+mt("approveWorkshopOrder")+'</button><button class="secondary" onclick="lockWorkshopOrder('+o.id+')">'+(o.locked?'🔓 '+mt("unlockOrder"):'🔒 '+mt("lockOrder"))+'</button><input id="mgmtComment'+o.id+'" placeholder="'+mt("managementComment")+'"><button class="secondary" onclick="addManagementComment('+o.id+')">💬</button></div>':'';return '<div class="workItem"><div><b>'+o.title+'</b><small>'+((o.vehicle)||'')+' · '+mt('status')+': '+(o.managementApproved?mt("approvedByManagement"):mt('status'+String(o.status||"open").charAt(0).toUpperCase()+String(o.status||"open").slice(1)))+' · '+mt('mechanic')+': '+(o.mechanic||'-')+'</small><small>🤖 '+mt('estimatedCost')+': '+(o.estimateCost||0)+' € · '+mt('estimatedDuration')+': '+(o.estimateDuration||'-')+' · '+mt('suggestedParts')+': '+(o.parts||'-')+'</small><small>🔗 '+mt("linkedChain")+'</small>'+comments+'</div><div>'+controls+'<button class="secondary" onclick="archiveWorkOrderPdf('+o.id+')">'+mt("exportPdf")+'</button></div></div>'}).join("");
 var parts=(S.partsInventory||[]).filter(function(p){return Number(p.stock)<=Number(p.min)}).map(function(p){return '<div class="row"><span><b>'+p.name+'</b><br><small class="muted">'+mt('stock')+': '+p.stock+' · '+mt('minStock')+': '+p.min+' · '+mt('supplier')+': '+(p.supplier||'-')+'</small></span><span class="red">⚠ '+mt('reorderWarning')+'</span></div>'}).join("");
 return shell('<h1 class="sectionTitle">'+mt("workshopInsight")+'</h1><div class="dashKpis"><div class="dashKpi"><span>'+mt("openWorkshopOrders")+'</span><div><i>🔧</i><b>'+s.open+'</b></div></div><div class="dashKpi"><span>'+mt("vehiclesInRepair")+'</span><div><i>🚛</i><b>'+s.vehicles+'</b></div></div><div class="dashKpi"><span>'+mt("workshopMonthCosts")+'</span><div><i>💶</i><b>'+s.costs.toFixed(0)+' €</b></div></div><div class="dashKpi"><span>'+mt("missingParts")+'</span><div><i>📦</i><b>'+s.missing+'</b></div></div></div><section class="card"><h2>'+mt("managementView")+' · '+mt("workOrders")+'</h2>'+(orders||'<p class="muted">'+mt("noOrders")+'</p>')+'</section><section class="card"><h2>'+mt("missingParts")+'</h2>'+(parts||'<p class="muted">'+mt("noParts")+'</p>')+'</section>');
}

/* Fahrzeugformular robust */
function vehicleForm(){if(!admin())return "";var drivers=allDrivers();return '<section class="card"><h2>'+mt('vehicleEntry')+'</h2><input id="vName" placeholder="'+mt('vehicleName')+'"><input id="vPlate" placeholder="'+mt('plate')+'"><select id="vType"><option value="vehicle">Fahrzeug</option><option value="trailer">Anhänger</option><option value="combo">Kombination</option></select><select id="vAssigned"><option value="">'+mt('notAssigned')+'</option>'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select><label>'+mt('huTuv')+' <input id="vHu" type="date"></label><label>'+mt('spCheck')+' <input id="vSp" type="date"></label><label>'+mt('tachoCheck')+' <input id="vTacho" type="date"></label><button onclick="addVehicle()">'+mt('saveVehicle')+'</button></section>'}
function addVehicle(){if(!admin()){alert(mt("notAllowed"));return}var name=(document.getElementById("vName")&&document.getElementById("vName").value||"").trim();var plate=(document.getElementById("vPlate")&&document.getElementById("vPlate").value||"").trim();var type=(document.getElementById("vType")&&document.getElementById("vType").value)||"vehicle";var assignedRaw=(document.getElementById("vAssigned")&&document.getElementById("vAssigned").value)||"";var hu=(document.getElementById("vHu")&&document.getElementById("vHu").value)||"";var sp=(document.getElementById("vSp")&&document.getElementById("vSp").value)||"";var tacho=(document.getElementById("vTacho")&&document.getElementById("vTacho").value)||"";if(!name||!plate){alert(mt("required"));return}S.vehicles=S.vehicles||[];S.vehicles.unshift({id:Date.now(),name:name,plate:plate,type:type,assigned:assignedRaw?Number(assignedRaw):null,hu:hu,tuv:hu,sp:sp,tacho:tacho,created:new Date().toLocaleString()});saveAll();render()}
function vehicles(){var list=(S.vehicles||[]).filter(function(v){return admin()||work()||isDashboardRole()||!v.assigned||(S.user&&Number(v.assigned)===Number(S.user.id))});return shell('<h1 class="sectionTitle">'+t("vehicles")+'</h1>'+vehicleForm()+'<section class="card"><h2>'+mt('vehiclesPilot')+'</h2>'+(list.map(function(v){var u=(S.users||[]).find(function(x){return Number(x.id)===Number(v.assigned)});return '<div class="row"><span><b>'+v.name+' · '+v.plate+'</b><br><small class="muted">'+mt('type')+': '+(v.type||"Fahrzeug")+' · '+mt('driver')+': '+(u?u.name:mt('notAssigned'))+'<br>'+mt('huTuv')+': '+(v.hu||v.tuv||"-")+' · '+mt('spCheck')+': '+(v.sp||"-")+' · '+mt('tachoCheck')+': '+(v.tacho||"-")+'</small></span><span>'+deadlineBadge(v.hu||v.tuv)+' '+deadlineBadge(v.sp)+' '+deadlineBadge(v.tacho)+'</span></div>'}).join("")||'<p class="muted">'+t("noData")+'</p>')+'</section>')}

/* Dashboard mit Werkstatt-KPI, ohne Strich */
function exactManagementDashboard(){
 var drivers=allDrivers(),vehicles=S.vehicles||[],open=(S.damages||[]).filter(function(d){return d.status!=="done"}).length;
 var ws=workshopInsightStats();
 var avg=drivers.length?Math.round(drivers.reduce(function(a,d){return a+Number(pointTotal(d.id)||d.points||0)},0)/drivers.length):0;
 var name=(S.user&&S.user.name?S.user.name.split(" ")[0]:"");
 var current=getCurrentDateTime();
 var rows=drivers.slice(0,5).map(function(d){return '<div class="dashListRow"><span class="dashAvatar">👤</span><span><b>'+d.name+'</b></span>'+dashStatus(d)+'<span class="dashPoint">'+(pointTotal(d.id)||d.points||0)+'</span></div>'}).join("");
 return shell('<section class="exactDash"><div class="dashHero"><div><h1>'+mt('goodMorning')+'<br>'+name+'!</h1><p>'+mt('fleetOverview')+'</p></div><div class="dashClock"><small>'+current.date+'</small><b>'+current.time+' Uhr</b></div></div><div class="dashKpis"><div class="dashKpi"><span>'+mt('driversTotal')+'</span><div><i>👥</i><b>'+drivers.length+'</b></div><small class="green">'+mt('active')+': '+drivers.length+'</small></div><div class="dashKpi"><span>'+mt('vehiclesTotal')+'</span><div><i>🚚</i><b>'+vehicles.length+'</b></div><small class="blue">'+mt('inUse')+': '+Math.max(vehicles.length-1,0)+'</small></div><div class="dashKpi"><span>'+mt('openDamages')+'</span><div><i>⚠</i><b>'+open+'</b></div><small class="red">'+mt('urgent')+': '+Math.min(open,2)+'</small></div><div class="dashKpi"><span>'+mt("openWorkshopOrders")+'</span><div><i>🔧</i><b>'+ws.open+'</b></div><small class="orange">'+mt("vehiclesInRepair")+': '+ws.vehicles+'</small></div></div><div class="dashGridTwo"><section class="dashPanel"><h2>'+mt('driverStatus')+' <button onclick="go(\'vehicles\')">'+mt('showAll')+' →</button></h2>'+rows+'<button class="dashLink" onclick="go(\'vehicles\')">'+mt('showAllDrivers')+' →</button></section><section class="dashPanel"><h2>'+mt("workshopInsight")+' <button onclick="go(\'workshopInsight\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span>🔧</span><span>'+mt("openWorkshopOrders")+'</span><b>'+ws.open+'</b></div><div class="dashMetricLine"><span>🚛</span><span>'+mt("vehiclesInRepair")+'</span><b>'+ws.vehicles+'</b></div><div class="dashMetricLine"><span>💶</span><span>'+mt("workshopMonthCosts")+'</span><b>'+ws.costs.toFixed(0)+' €</b></div><div class="dashMetricLine"><span>📦</span><span>'+mt("missingParts")+'</span><b>'+ws.missing+'</b></div></section></div><div class="dashGridThree"><section class="dashPanel"><h2>'+mt('openDamages')+' <button onclick="go(\'report\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="red">⚠</span><span>'+mt('urgent')+'</span><b>'+Math.min(open,2)+'</b></div><div class="dashMetricLine"><span class="orange">⚠</span><span>'+mt('high')+'</span><b>'+Math.max(open-2,0)+'</b></div><div class="dashMetricLine"><span class="yellow">⚠</span><span>'+mt('medium')+'</span><b>0</b></div></section><section class="dashPanel"><h2>'+mt('dueChecks')+' <button onclick="go(\'maintenance\')">'+mt('showAll')+' →</button></h2><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('thisWeek')+'</span><b>'+vehicles.length+'</b></div><div class="dashMetricLine"><span class="orange">▣</span><span>'+mt('nextWeek')+'</span><b>3</b></div><div class="dashMetricLine"><span class="blue">▣</span><span>'+mt('in30Days')+'</span><b>4</b></div></section><section class="dashPanel"><h2>'+mt('pointsOverview')+'</h2><div class="dashDonut"><div><b>'+avg+'</b><small>'+mt('average')+'</small></div></div><div class="dashLegend"><span class="green">● '+mt('good')+'</span><span class="yellow">● '+mt('medium')+'</span><span class="red">● '+mt('critical')+'</span></div><button class="dashLink" onclick="go(\'points\')">'+mt('openPoints')+' →</button></section></div></section>');
}

/* Menüs und Routen */
function shell(content){
 var nav;
 if(dev())nav=[["home","⌂",t("home")],["fleetlive","▦",t("system")],["notifications","◷",t("notifications")],["more","☰",t("more")]];
 else if(S.user&&S.user.role==="workshop")nav=[["home","⌂",t("home")],["workOrders","🔧",mt("workOrders")],["parts","📦",mt("partsInventory")],["more","☰",t("more")]];
 else if(isDashboardRole())nav=[["home","⌂",t("home")],["workshopInsight","🔧",mt("workshopInsight")],["report","⚠",t("report")],["more","☰",t("more")]];
 else nav=[["home","⌂",t("home")],["check","☑",t("departureCheck")],["report","⚠",t("report")],["more","☰",t("more")]];
 return topbar()+'<main class="app ziel-app">'+(S.tab!=="home"?'<button class="secondary backBtn" onclick="back()">← '+t("back")+'</button>':'')+content+'</main><nav class="nav ziel-nav" style="grid-template-columns:repeat('+nav.length+',1fr)">'+nav.map(function(n){return '<button class="'+(S.tab===n[0]?'active':'')+'" onclick="go(\''+n[0]+'\')"><span class="navIcon">'+n[1]+'</span>'+n[2]+'</button>'}).join("")+'</nav>';
}
function more(){
 var buttons='';
 buttons+='<button onclick="go(\'license\')">🪪 '+t("licenseCheck")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'documents\')">📂 '+t("documentFolder")+' <span>›</span></button>';
 if(canSeeWorkshopInsight())buttons+='<button onclick="go(\'workshopInsight\')">🔧 '+mt("workshopInsight")+' <span>›</span></button>';
 if(admin()||work())buttons+='<button onclick="go(\'maintenance\')">🛠 '+t("maintenancePlanner")+' <span>›</span></button>';
 if(work()||admin())buttons+='<button onclick="go(\'workOrders\')">🔧 '+mt("workOrders")+' <span>›</span></button><button onclick="go(\'parts\')">📦 '+mt("partsInventory")+' <span>›</span></button><button onclick="go(\'workCalendar\')">📅 '+mt("workshopCalendar")+' <span>›</span></button><button onclick="go(\'vehicleHistory\')">📁 '+mt("vehicleHistory")+' <span>›</span></button><button onclick="go(\'workCosts\')">💶 '+mt("workshopCosts")+' <span>›</span></button>';
 if(admin())buttons+='<button onclick="go(\'costs\')">💶 '+mt("costAnalysis")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'aiDamage\')">🤖 '+t("aiDamageCheck")+' <span>›</span></button>';
 if(admin()||dev())buttons+='<button onclick="go(\'aiTraining\')">🧠 '+t("aiTraining")+' <span>›</span></button>';
 if(isDeputyRole()||admin()||work()||isDashboardRole())buttons+='<button onclick="go(\'pdfArchive\')">📄 '+mt("pdfArchiveMain")+' <span>›</span></button>';
 return shell('<section class="rolePhone settingsPanel"><div class="phoneGreeting"><span>'+t("settings")+'</span></div><h2>'+t("settings")+'</h2><label>'+t("language")+'<select onchange="setLang(this.value)">'+LANG.map(function(l){return '<option value="'+l[0]+'" '+(S.lang===l[0]?"selected":"")+'>'+l[1]+'</option>'}).join("")+'</select></label><label>'+t("mode")+'<select onchange="setTheme(this.value)"><option value="light" '+(S.theme==="light"?"selected":"")+'>'+t("light")+'</option><option value="dark" '+(S.theme==="dark"?"selected":"")+'>'+t("dark")+'</option></select></label><div class="settingsList">'+buttons+'</div><button class="logoutAction" onclick="logout()">↩ '+t("logout")+'</button></section>');
}
function render(){
 restoreSession();
 masterNormalizeUsers();
 workshopDataInit();
 ensurePdfArchive();
 document.body.classList.toggle("dark",S.theme==="dark");
 var routes={home:home,vehicles:vehicles,check:check,report:report,more:more,status:statusPage,points:pointsPage,safety:safetyPage,notifications:notificationsPage,license:licensePage,fleetlive:fleetLivePage,maintenance:maintenancePage,costs:costsPage,documents:documentsPage,ranking:rankingPage,damageSummary:damageSummaryPage,damageBonus:damageBonusPage,aiDamage:aiDamagePage,aiTraining:aiTrainingPage,pdfArchive:deputyPdfArchivePage,settings:more,workOrders:workOrdersPage,parts:partsPage,workCalendar:workshopCalendarPage,vehicleHistory:vehicleHistoryPage,workCosts:workshopCostsPage,workshopInsight:managementWorkshopInsightPage};
 var root=document.getElementById("root");
 if(!S.user){root.innerHTML=loginView();return}
 root.innerHTML=(routes[S.tab]||home)();
 setTimeout(function(){if(S.tab==="check")initSig()},50);
}
ensurePdfArchive();
