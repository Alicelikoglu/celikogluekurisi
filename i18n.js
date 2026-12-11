/* Çelikoğlu Ekürisi – İngilizce ve Rusça çeviri katmanı.
   Sayfanın kaynağı Türkçedir. Bu dosya Türkçe metni (sabit veya JS ile üretilmiş) bulup seçilen dile çevirir.
   Türkçede bir metin değişirse aşağıdaki sözlüğe (D) ya da kurallara (R) İngilizce ve Rusça karşılığı eklenmelidir;
   karşılığı olmayan metin Türkçe kalır. Masraflar sayfası yabancı dillerde gösterilmez. */
(()=>{
const LANGS=['tr','en','ru'];
const E=n=>n&&(n.nodeType===3?n.parentElement:n);
const foalCtx=n=>!!E(n)?.closest('#p-taylar,#p-tay');
const cntCtx=n=>{const e=E(n);if(!e)return false;if(e.closest('.ytab'))return true;const t=e.closest('table');return !!(t&&t.querySelector('#ar-t'))};
const male=n=>!!E(n)?.closest('#stallions,#training');
const pl=(n,a,b,c)=>{n=Math.abs(n)%100;const m=n%10;return n>10&&n<20?c:m>1&&m<5?b:m===1?a:c};
const en=(n,a,b)=>+n===1?a:b;

/* ---------- sözlük: [Türkçe, İngilizce, Rusça] (değer fonksiyon olabilir: düğüme göre bağlam) ---------- */
const D=[
// menü ve genel
['Ana sayfa','Home','Главная'],
['Hipodrom','Racing','Скачки'],
['İstatistik','Statistics','Статистика'],
['Saha','Field work','Работы на ферме'],
['Sahada yaptığımız çalışmalar.','Our work in the field.','Наши работы на ферме.'],
['Yetiştiricilik','Breeding','Разведение'],
['Hara','Stud Farm','Конный завод'],
['Kısrak Kadromuz','Broodmares','Наши кобылы'],
['Taylarımız','Our Foals','Наши жеребята'],
['Aygırlar','Stallions','Жеребцы'],
['Ana menü','Main menu','Главное меню'],
['Dil','Language','Язык'],
// ana sayfa
['Pistten haraya, aygırdan taya: atlarımızın bütün hikâyesi.','From the track to the stud, from stallion to foal: the whole story of our horses.','От ипподрома до конного завода, от жеребца до жеребёнка: вся история наших лошадей.'],
['Bu sayfadaki at adları, sonuçlar ve rakamlar örnek içeriktir; gerçek bilgilerle değiştirilecektir.','Horse names, results and figures on this page are sample content and will be replaced with real information.','Клички лошадей, результаты и цифры на этой странице приведены для примера и будут заменены реальными данными.'],
['Çelikoğlu formalı jokeyle at çim pistte rakibinin önünde','A horse ridden by a jockey in Çelikoğlu silks, ahead of a rival on the turf','Лошадь с жокеем в цветах Çelikoğlu впереди соперника на травяной дорожке'],
['Yaklaşan koşular, son sonuçlar ve antrenmandaki atlarımız.','Upcoming races, latest results and our horses in training.','Предстоящие скачки, последние результаты и наши лошади в тренинге.'],
['Padokta koşan genç taylar','Young horses galloping in the paddock','Молодые лошади скачут по леваде'],
['Aşımdan ilk koşuya, yetiştirdiğimiz atlar.','From covering to first start: the horses we breed.','От случки до первого старта: лошади, которых мы выращиваем.'],
['Çelikoğlu Ekürisi logosu ve Kısrak Kadromuz yazısı','Çelikoğlu Ekürisi logo with the word Broodmares','Логотип Çelikoğlu Ekürisi и надпись «Наши кобылы»'],
['Damızlık kısraklarımız, gebelikleri ve bilgi formları.','Our broodmares, their pregnancies and profiles.','Наши племенные кобылы, их жерёбость и карточки.'],
['Aygırlarımız: Broome, Deo Volente ve Ten Sovereigns','Our stallions: Broome, Deo Volente and Ten Sovereigns','Наши жеребцы: Broome, Deo Volente и Ten Sovereigns'],
['Damızlık aygırlarımız, pedigrileri ve aşım ücretleri.','Our stallions, their pedigrees and stud fees.','Наши племенные жеребцы, их родословные и стоимость случки.'],
['antrenmanda at','horses in training','лошадей в тренинге'],
['damızlık kısrak','broodmares','племенных кобыл'],
['aygır','stallions','жеребцов'],
['2026 tayı','2026 foals','жеребят 2026 года'],
['2026 birinciliği','wins in 2026','побед в 2026 году'],
// hipodrom
['Çelikoğlu Ekürisi formalı iki at çim pistte bitişe koşuyor','Two horses in Çelikoğlu Ekürisi silks racing to the finish on turf','Две лошади в цветах Çelikoğlu Ekürisi идут к финишу на травяной дорожке'],
['Sahip istatistikleri','Owner statistics','Статистика владельца'],
['Yıl seçin','Select a year','Выберите год'],
['Yıl','Year','Год'],
['At',n=>cntCtx(n)?'Horses':'Horse',n=>cntCtx(n)?'Лошади':'Лошадь'],
['Koşu',n=>cntCtx(n)?'Starts':'Race',n=>cntCtx(n)?'Старты':'Скачка'],
['Kazanma','Win %','Победы, %'],
['Tabela','Placed %','В призах, %'],
['İkramiye','Prize money','Призовые'],
['Toplam','Total','Итого'],
['Tüm yıllar','All years','Все годы'],
['Sahip: Ali Rıza Çelikoğlu. Kaynak: hipodromx.com sahip istatistikleri (TJK yarış verileri), 8 Aralık 2026 itibarıyla. Tabela: ilk beşe girilen koşuların oranı.','Owner: Ali Rıza Çelikoğlu. Source: hipodromx.com owner statistics (Jockey Club of Türkiye race data), as of 8 December 2026. Placed: share of starts finishing in the first five.','Владелец: Ali Rıza Çelikoğlu. Источник: статистика владельцев hipodromx.com (данные Жокей-клуба Турции) на 8 декабря 2026 года. В призах: доля стартов с попаданием в первую пятёрку.'],
['Ekürimizin önceki yıllarda Tevfik Çelikoğlu adına koşan atlarının sonuçları.','Results of our horses that raced in the name of Tevfik Çelikoğlu in earlier years.','Результаты наших лошадей, выступавших в прежние годы под именем Tevfik Çelikoğlu.'],
['Sahip: Tevfik Çelikoğlu. Kaynak: hipodromx.com sahip istatistikleri (TJK yarış verileri), 8 Aralık 2026 itibarıyla. İkramiyeler kaynakta gösterildiği gibi, o yılın parasıyladır; bu yüzden toplamı verilmedi.','Owner: Tevfik Çelikoğlu. Source: hipodromx.com owner statistics (Jockey Club of Türkiye race data), as of 8 December 2026. Prize money is shown in that year’s currency, as in the source, so no total is given.','Владелец: Tevfik Çelikoğlu. Источник: статистика владельцев hipodromx.com (данные Жокей-клуба Турции) на 8 декабря 2026 года. Призовые указаны, как в источнике, в деньгах соответствующего года, поэтому итог не приводится.'],
['Yaklaşan koşular','Upcoming races','Предстоящие скачки'],
['Son sonuçlar','Latest results','Последние результаты'],
['Tarih','Date','Дата'],
['Yorum','Note','Комментарий'],
['Derece','Place','Место'],
['Jokey','Jockey','Жокей'],
['Atlarımızın kesinleşmiş yaklaşan koşusu yok.','None of our horses has a confirmed upcoming race.','У наших лошадей нет подтверждённых предстоящих стартов.'],
['Antrenmandaki atlar','Horses in training','Лошади в тренинге'],
['Irk / Yaş','Breed / Age','Порода / возраст'],
['Don','Colour','Масть'],
['Baba','Sire','Отец'],
['Anne','Dam','Мать'],
['Antrenör','Trainer','Тренер'],
['Koşu / 1.lik','Starts / Wins','Старты / победы'],
['koşu','starts','стартов'],
['birincilik','wins','побед'],
['ikincilik','seconds','вторых мест'],
['üçüncülük','thirds','третьих мест'],
['kazanma oranı','win rate','доля побед'],
['tabela oranı','placed rate','доля призовых мест'],
['ikramiye','prize money','призовые'],
['Pazartesi','Monday','Понедельник'],['Salı','Tuesday','Вторник'],['Çarşamba','Wednesday','Среда'],['Perşembe','Thursday','Четверг'],['Cuma','Friday','Пятница'],['Cumartesi','Saturday','Суббота'],['Pazar','Sunday','Воскресенье'],
// yetiştiricilik
['Haranın havadan görüntüsü: padokta koşan atlar','Aerial view of the stud farm: horses running in the paddock','Вид конного завода с воздуха: лошади бегут по леваде'],
['Yetiştiricilik programımız','Our breeding programme','Наша программа разведения'],
['Çelikoğlu Ekürisi olarak yetiştiriciliği yarışçılığın temeli olarak görüyoruz. Pistte başarılı olacak bir atın hikâyesi, doğru kısrağa doğru aygırın seçilmesiyle başlar.','At Çelikoğlu Ekürisi we see breeding as the foundation of racing. The story of a horse that will succeed on the track begins with choosing the right stallion for the right mare.','В Çelikoğlu Ekürisi мы считаем разведение основой скачек. История лошади, которая добьётся успеха на ипподроме, начинается с выбора правильного жеребца для правильной кобылы.'],
['Bu yüzden damızlık kadromuzu uluslararası arenada kendini kanıtlamış aygırlarla güçlendirdik. July Cup ve Middle Park Stakes galibi Ten Sovereigns, Grand Prix de Saint-Cloud galibi Broome ve Blue Point oğlu Deo Volente, İzmit ve Silivri aşım istasyonlarında hizmet veriyor.','That is why we have strengthened our breeding stock with stallions proven on the international stage. July Cup and Middle Park Stakes winner Ten Sovereigns, Grand Prix de Saint-Cloud winner Broome and Deo Volente, a son of Blue Point, stand at our İzmit and Silivri breeding stations.','Поэтому мы усилили наше племенное поголовье жеребцами, проявившими себя на международной арене. Победитель July Cup и Middle Park Stakes Ten Sovereigns, победитель Grand Prix de Saint-Cloud Broome и сын Blue Point Deo Volente стоят на наших случных пунктах в Измите и Силиври.'],
['Her kısrağımız için aşım planını pedigri, yarış performansı ve yapı uyumuna bakarak hazırlıyoruz. Taylarımız doğduğu günden pistle tanışana kadar aynı özenle büyütülüyor. Hedefimiz, Türk yarışçılığına sağlam, hızlı ve dayanıklı atlar kazandırmak.','We plan each mare’s mating by looking at pedigree, race record and conformation. Our foals are raised with the same care from the day they are born until they meet the track. Our aim is to give Turkish racing sound, fast and durable horses.','Для каждой кобылы мы составляем план случки с учётом родословной, скаковых результатов и экстерьера. Наши жеребята растут с одинаковой заботой со дня рождения до первого выхода на дорожку. Наша цель — дать турецким скачкам крепких, быстрых и выносливых лошадей.'],
['Yetiştirici istatistikleri','Breeder statistics','Статистика заводчика'],
['1994–2026 toplamı','1994–2026 total','итого за 1994–2026'],
['koşan yıl','seasons raced','сезонов'],
['koşan at','horses raced','лошадей выступало'],
['ikincilik / üçüncülük','seconds / thirds','вторых / третьих мест'],
['Kaynak: hipodromx yetiştirici kartları (A.R.Çelikoğlu, T.Çelikoğlu), 09.12.2026. Yıllar, atların koştuğu sezonu gösterir. İkramiyeler o yılın TL tutarlarıyla toplanmıştır.','Source: hipodromx breeder records (A.R.Çelikoğlu, T.Çelikoğlu), 09.12.2026. Years show the season in which the horses raced. Prize money is added up in each year’s Turkish lira amounts.','Источник: карточки заводчиков hipodromx (A.R.Çelikoğlu, T.Çelikoğlu), 09.12.2026. Годы обозначают сезон, в котором выступали лошади. Призовые суммированы в турецких лирах соответствующего года.'],
['Aşımdan ilk koşuya','From covering to first start','От случки до первого старта'],
['Aşım','Covering','Случка'],
['Şubat – Haziran','February – June','Февраль – июнь'],
['Her kısrak için seçilen aygırla aşım yapılır.','Each mare is covered by the stallion chosen for her.','Каждую кобылу покрывает выбранный для неё жеребец.'],
['Gebelik','Pregnancy','Жерёбость'],
['Yaklaşık 11 ay','About 11 months','Около 11 месяцев'],
['Kısrak veteriner kontrolünde, sakin padoklarda bakılır.','The mare is cared for in quiet paddocks under veterinary supervision.','Кобыла содержится в спокойных левадах под контролем ветеринара.'],
['Doğum',n=>E(n)?.closest('table')?'Born':'Foaling',n=>E(n)?.closest('table')?'Год рожд.':'Выжеребка'],
['Ocak – Mayıs','January – May','Январь – май'],
['Doğumlar gece gündüz gözetim altında gerçekleşir.','Foalings are watched over day and night.','Выжеребка проходит под круглосуточным наблюдением.'],
['Sütten kesme','Weaning','Отъём'],
['5–6 aylık','5–6 months old','В 5–6 месяцев'],
['Tay annesinden ayrılır, akranlarıyla padoğa çıkar.','The foal is separated from its dam and goes out to the paddock with its peers.','Жеребёнка отлучают от матери, и он выходит в леваду со сверстниками.'],
['Taylık','Yearling','Годовик'],
['1 yaş','1 year old','1 год'],
['Yuları, el ile yürüme ve ilk alışma çalışmaları.','Halter, walking in hand and first handling.','Недоуздок, проводка в руках и первые занятия по приучению.'],
['İlk koşu','First start','Первый старт'],
['2 yaş','2 years old','2 года'],
['Antrenörüne teslim edilir, hipodrom kariyeri başlar.','Handed over to the trainer; the racing career begins.','Лошадь передают тренеру, начинается скаковая карьера.'],
['Yetiştirdiğimiz atlar','Horses we have bred','Выращенные нами лошади'],
['Durum','Status','Статус'],
['Örnek içerik.','Sample content.','Пример содержания.'],
['Antrenmanda','In training','В тренинге'],
['Harada','At the stud','На заводе'],
// hara
['Haranın havadan görüntüsü: beyaz çitli padoklar, ahırlar ve hara binaları','Aerial view of the stud farm: white-fenced paddocks, stables and farm buildings','Вид конного завода с воздуха: левады с белыми оградами, конюшни и постройки'],
['Haramız','Our Stud Farm','Наш конный завод'],
['Çelikoğlu Ekürisi, 1991 yılında Tevfik Çelikoğlu tarafından kuruldu. İlk çiftliğimiz Çatalca’daydı; atlarımız uzun yıllar orada doğdu ve büyüdü. Kurucumuzun yetiştirdiği My Billionaire 85 koşuluk kariyerinde 21 birincilik ve grup dereceleri kazanarak ekürimizin adını pistlerde duyurdu; Juno ve El Maestro da aynı emeğin ürünleriydi.','Çelikoğlu Ekürisi was founded in 1991 by Tevfik Çelikoğlu. Our first farm was in Çatalca, where our horses were born and raised for many years. My Billionaire, bred by our founder, made the stable’s name known on the track with 21 wins and group placings in an 85-start career; Juno and El Maestro were products of the same hard work.','Çelikoğlu Ekürisi была основана в 1991 году Tevfik Çelikoğlu. Наша первая ферма находилась в Чаталдже, и многие годы наши лошади рождались и росли там. Выращенный основателем My Billionaire прославил имя конюшни на ипподромах: 21 победа и призовые места в групповых скачках за карьеру из 85 стартов. Juno и El Maestro тоже стали плодом этого труда.'],
['Büyüyen kadromuz ve atlarımıza daha geniş bir yaşam alanı sunma isteğimizle bugün Silivri Seymen’deki haramıza taşındık. Haramız 297 dönümlük bir arazi üzerinde kurulu. Arazinin büyüklüğüne göre at sayımızı bilinçli olarak az tutuyoruz; böylece her at kendine yetecek kadar otlak ve padok alanına sahip oluyor, bakıcılarımız da her biriyle tek tek ilgilenebiliyor. Haranın her köşesi düzenli olarak bakılır, padoklar dinlendirilerek kullanılır.','As our stock grew, and wanting to give our horses more room to live, we moved to our present stud farm in Seymen, Silivri. The farm stands on 29.7 hectares (297 dönüm) of land. We deliberately keep the number of horses low for the size of the land, so every horse has enough pasture and paddock space and our grooms can look after each one individually. Every corner of the farm is regularly maintained, and the paddocks are rested in rotation.','С ростом поголовья и желанием дать лошадям больше простора мы переехали на нынешний конный завод в Сеймене (Силиври). Завод расположен на участке площадью 29,7 гектара (297 дёнюмов). Для такой площади мы сознательно держим немного лошадей: у каждой достаточно пастбищ и левад, а конюхи могут уделять внимание каждой из них. За каждым уголком завода регулярно ухаживают, а левады используют поочерёдно, давая им отдыхать.'],
['At, doğası gereği hareket etmek için yaratılmış bir canlıdır. Geniş alanlarda serbestçe koşan, otlayan ve sürüsüyle birlikte vakit geçiren taylar güçlü kemik ve kas yapısı, sağlıklı bir solunum sistemi ve sakin bir mizaç kazanır. Tevfik Çelikoğlu’nun yetiştirdiği Masterpiece’in 13 birinciliği ve Prince Of Darkness’ın 58 koşuluk uzun kariyerinde kazandığı 12 birincilik, bu sağlam temelin pistteki karşılığıdır.','The horse is by nature made to move. Foals that run, graze and spend time with their herd freely on wide open land develop strong bones and muscles, healthy lungs and a calm temperament. The 13 wins of Masterpiece and the 12 wins of Prince Of Darkness over a long 58-start career, both bred by Tevfik Çelikoğlu, show what this sound foundation means on the track.','Лошадь по своей природе создана для движения. Жеребята, которые свободно бегают, пасутся и проводят время с табуном на просторе, развивают крепкие кости и мышцы, здоровую дыхательную систему и спокойный нрав. 13 побед Masterpiece и 12 побед Prince Of Darkness за долгую карьеру из 58 стартов — обе лошади выращены Tevfik Çelikoğlu — показывают, чего стоит этот прочный фундамент на ипподроме.'],
['Tevfik Çelikoğlu’nun 2021 yılında vefatının ardından ekürimiz Ali Rıza Çelikoğlu’nun yönetimine geçti; kurucumuzun bıraktığı emaneti aynı özen ve tutkuyla sürdürüyoruz. Bu dönemde yetiştirdiğimiz atlar grup koşularında da başarıyı getirdi: G2 ve G3 birincisi, G1 ikincisi Grace Of God; G3 birincisi, G1 ikincisi Deo Volente ve G2 birincisi Pyrohan.','After Tevfik Çelikoğlu passed away in 2021, the stable came under the management of Ali Rıza Çelikoğlu; we carry on our founder’s legacy with the same care and passion. Horses we have bred in this period have also succeeded in group races: Grace Of God, winner of a G2 and a G3 and second in a G1; Deo Volente, G3 winner and second in a G1; and G2 winner Pyrohan.','После кончины Tevfik Çelikoğlu в 2021 году конюшню возглавил Ali Rıza Çelikoğlu; мы продолжаем дело основателя с той же заботой и страстью. Выращенные нами в эти годы лошади добились успеха и в групповых скачках: Grace Of God — победительница G2 и G3, вторая в G1; Deo Volente — победитель G3, второй в G1; и победитель G2 Pyrohan.'],
['Kısraklarımız gebelik boyunca sakin padoklarda, düzenli veteriner kontrolüyle bakılır; doğum mevsiminde ekibimiz gece gündüz nöbettedir. Blaze Thunder, Playmaker, Make Me Fly ve Aint Nobody gibi yetiştirdiğimiz atlar, burada kazandıkları sağlam temelle bugün pistte koşuyor.','Throughout pregnancy our mares are kept in quiet paddocks with regular veterinary checks; during foaling season our team is on watch day and night. Horses we have bred, such as Blaze Thunder, Playmaker, Make Me Fly and Aint Nobody, race today on the sound foundation they gained here.','Во время жерёбости наши кобылы содержатся в спокойных левадах под регулярным ветеринарным контролем; в сезон выжеребки наша команда дежурит днём и ночью. Выращенные нами лошади, такие как Blaze Thunder, Playmaker, Make Me Fly и Aint Nobody, сегодня выступают на ипподромах благодаря прочной основе, полученной здесь.'],
['Ziyaret','Visits','Посещения'],
['Hara ziyaretleri randevu ile, hafta içi 10.00–16.00 saatleri arasında yapılır. Doğum mevsiminde (ocak–mayıs) ziyaretler sınırlıdır.','Visits to the stud farm are by appointment, on weekdays between 10:00 and 16:00. Visits are limited during foaling season (January–May).','Посещение завода — по предварительной договорённости, в будни с 10:00 до 16:00. В сезон выжеребки (январь–май) посещения ограничены.'],
['Telefonla arayın:','Call us:','Позвоните нам:'],
['Gün ve saati birlikte belirleyelim.','We will agree on a day and time together.','Вместе согласуем день и время.'],
['Hara girişinde bakıcılarımız sizi karşılasın.','Our grooms will welcome you at the farm entrance.','Наши конюхи встретят вас у входа на завод.'],
['İletişim','Contact','Контакты'],
['Telefon:','Phone:','Телефон:'],
['E-posta:','Email:','Эл. почта:'],
['Yol tarifi:','Directions:','Как добраться:'],
['Konum:','Location:','Местоположение:'],
['Apple Haritalar','Apple Maps','Apple Карты'],
['Google Haritalar','Google Maps','Google Карты'],
['Hara arazisi','The farm grounds','Территория завода'],
['297 dönüm','29.7 ha','29,7 га'],
['Çevrili padok ve otlak alanı','Fenced paddocks and pasture','Огороженные левады и пастбища'],
['54 boks','54 boxes','54 денника'],
['Havalandırmalı ahırlar, tay ve aygır bölümleri','Ventilated stables with foal and stallion sections','Вентилируемые конюшни с отделениями для жеребят и жеребцов'],
['7 padok','7 paddocks','7 левад'],
['Kısrak-tay ve genç at padokları ayrı','Separate paddocks for mares with foals and for young horses','Отдельные левады для кобыл с жеребятами и для молодняка'],
['Doğum gözetimi ve veteriner desteği','Foaling watch and veterinary support','Наблюдение за выжеребкой и ветеринарная поддержка'],
['Haranın kuşbakışı görünümü: padoklar ve ahır binaları','Bird’s-eye view of the farm: paddocks and stable buildings','Вид завода с высоты птичьего полёта: левады и конюшни'],
['Silivri, Seymen','Seymen, Silivri','Сеймен, Силиври'],
// kısraklar
['Kısrak kadromuz: kısraklarımızın adları ve babaları','Broodmares: our mares’ names and their sires','Наши кобылы: клички кобыл и их отцов'],
['Kısrak kadromuz','Broodmares','Наши кобылы'],
['← Kısrak kadromuz','← Broodmares','← Наши кобылы'],
['Damızlık kısraklarımızın gebelik, sağlık ve bakım bilgileri, pedigrileri, yarış kariyerleri ve yavruları. Her kısrağın bilgi formunu açmak için kartına dokunun.','Pregnancy, health and care details, pedigrees, racing careers and offspring of our broodmares. Tap a mare’s card to open her profile.','Жерёбость, здоровье и уход, родословные, скаковая карьера и потомство наших племенных кобыл. Нажмите на карточку кобылы, чтобы открыть её профиль.'],
['Kısrakları süzün','Filter mares','Фильтр кобыл'],
['Gebelik, tartım ve nalbant bilgileri hara kayıtlarından alınmıştır (son tartım 15.11.2026, son nalbant 31.10.2026). Bir kısrağın bilgi formunu açmak için kartına dokunun.','Pregnancy, weighing and farrier details come from the stud’s records (last weighing 15.11.2026, last farrier visit 31.10.2026). Tap a mare’s card to open her profile.','Сведения о жерёбости, взвешивании и расчистке копыт взяты из записей завода (последнее взвешивание 15.11.2026, последний визит кузнеца 31.10.2026). Нажмите на карточку кобылы, чтобы открыть её профиль.'],
['Tümü','All','Все'],
['Gebe','In foal','Жерёбая'],
['Boş','Not in foal','Холостая'],
['gebe','in foal','жерёбых'],
['boş','not in foal','холостых'],
['İthalat aşamasında','Being imported','В процессе импорта'],
['Fotoğraf yakında','Photo coming soon','Фото скоро появится'],
['Gebelik yok','Not in foal','Не жерёбая'],
['beklenen doğum yok','no foaling expected','ожидаемых выжеребок нет'],
['Bu kısrak bulunamadı.','This mare could not be found.','Кобыла не найдена.'],
['Kimlik','Identity','Данные'],
['Adı','Name','Кличка'],
['Doğum yılı','Year of birth','Год рождения'],
['2027 tercihi','2027 preference','Предпочтение на 2027'],
['Tercihsiz','No preference','Без предпочтения'],
['Pedigri','Pedigree','Родословная'],
['Pedigri bilgisi eklenecek.','Pedigree details will be added.','Родословная будет добавлена.'],
['Yarış kariyeri','Racing career','Скаковая карьера'],
['Yarışmadı.','Unraced.','Не выступала.'],
['Yarıştığı yıllar','Years raced','Годы выступлений'],
['Ülke','Country','Страна'],
['Kazanç','Earnings','Заработок'],
['En iyi dereceleri','Best results','Лучшие результаты'],
['Yarış kaydı bulunamadı.','No race record found.','Скаковые записи не найдены.'],
['Gebelik durumu','Pregnancy status','Статус жерёбости'],
['Aşım aygırı','Covering stallion','Жеребец-производитель'],
['Aşım tarihi','Covering date','Дата случки'],
['Tahmini doğum','Expected foaling','Ожидаемая выжеребка'],
['doğum zamanı geldi','foaling is due','срок выжеребки наступил'],
['Sağlık ve bakım','Health and care','Здоровье и уход'],
['Son kilo','Latest weight','Последний вес'],
['Tartım yok','No weighing','Взвешиваний нет'],
['Son tartım tarihi','Last weighed','Дата последнего взвешивания'],
['Son nalbant','Last farrier visit','Последний визит кузнеца'],
['Son nalbant tarihi','Last farrier visit','Последний визит кузнеца'],
['Nalbant yorumu','Farrier’s note','Комментарий кузнеца'],
['Son kurt ilacı','Last deworming','Последняя дегельминтизация'],
['Son hastalık / sakatlık','Latest illness / injury','Последняя болезнь / травма'],
['Kilo geçmişi','Weight history','История веса'],
['Yorumu okumak için tarihe dokunun.','Tap a date to read the farrier’s note.','Нажмите на дату, чтобы прочитать комментарий кузнеца.'],
/* nalbant yorumları */
["02.04.2026 doğumlu, düzelmesi için ara törpü de yapılacak.","Born 02.04.2026; an interim rasp will also be done to correct it.","Родилась 02.04.2026; для исправления будет сделана и промежуточная подпилка."],
["Arka sol bilekten hafif iç. İçten törpülendi.","Left hind slightly in at the fetlock. Rasped on the inside.","Левая задняя слегка внутрь от путового сустава. Подпилено изнутри."],
["Arka sol iç (molet). Ara törpü için gelecek tay.","Left hind in (fetlock). Foal to be seen again for an interim rasp.","Левая задняя внутрь (путовый сустав). Жеребёнка покажут повторно для промежуточной подпилки."],
["Arka sol moletten hafif içten törpülendi. Önleri içten törpülendi. Takip.","Left hind rasped slightly on the inside at the fetlock. Fronts rasped on the inside. To be monitored.","Левая задняя слегка подпилена изнутри у путового сустава. Передние подпилены изнутри. Под наблюдением."],
["Arka sol moletten iç basıyor. İçten törpülendi. Takibe devam.","Left hind lands to the inside from the fetlock. Rasped on the inside. Monitoring continues.","Левая задняя ступает внутрь от путового сустава. Подпилено изнутри. Наблюдение продолжается."],
["Arka solu içten, arka sağı dıştan, ön sağı içten törpülendi. Yapıldıktan sonra önleri normal. Arkaları takibe devam edilecek.","Left hind rasped on the inside, right hind on the outside, right fore on the inside. Fronts normal after trimming. Hinds will continue to be monitored.","Левая задняя подпилена изнутри, правая задняя снаружи, правая передняя изнутри. После расчистки передние в норме. Наблюдение за задними продолжится."],
["Arka solu önceki aylara göre çok iyi. Önleri normal.","Left hind much better than in previous months. Fronts normal.","Левая задняя намного лучше, чем в предыдущие месяцы. Передние в норме."],
["Arka solun iç basışı düzelmiş. Ön sağını içten çok az da olsa törpüsünü yaptım. Güzel tay.","Left hind no longer lands to the inside. I rasped the right fore very slightly on the inside. Nice foal.","Левая задняя больше не ступает внутрь. Правую переднюю я совсем немного подпилил изнутри. Хороший жеребёнок."],
["Arkaların basışları normale dönmeye başlamış. Ön solu içten törpülendi.","Hind footfall is starting to return to normal. Left fore rasped on the inside.","Постановка задних ног начинает приходить в норму. Левая передняя подпилена изнутри."],
["Düzgün güzel tay. Önleri normal. Arka sağı çok az dıştan törpülendi.","Correct, nice foal. Fronts normal. Right hind rasped very slightly on the outside.","Правильный, красивый жеребёнок. Передние в норме. Правая задняя совсем немного подпилена снаружи."],
["Düzgün, güzel tay. Önleri normal. Arka sağı çok az dıştan törpülendi.","Correct, nice foal. Fronts normal. Right hind rasped very slightly on the outside.","Правильный, красивый жеребёнок. Передние в норме. Правая задняя совсем немного подпилена снаружи."],
["Düzgün, iyi tay.","Correct, good foal.","Правильный, хороший жеребёнок."],
["Kalın, yapılı, iri tay. Önleri hafif savurarak açık atıyor. Kötü değil. Arkaları da sağı normal, solu hafif dıştan törpülendi.","Thick-set, well-built, big foal. Paddles slightly and moves wide in front. Not bad. Behind, the right is normal; the left was rasped slightly on the outside.","Плотный, хорошо сложенный, крупный жеребёнок. Передними слегка загребает и ставит их широко. Неплохо. Сзади правая в норме, левая слегка подпилена снаружи."],
["Normal.","Normal.","Норма."],
["Normal. Arka moletten düzgün.","Normal. Hinds straight from the fetlock.","Норма. Задние ровные от путового сустава."],
["Normal. Arka sağ dışa dönük.","Normal. Right hind toes out.","Норма. Правая задняя развёрнута наружу."],
["Normal. Arka sağı dıştan törpülendi.","Normal. Right hind rasped on the outside.","Норма. Правая задняя подпилена снаружи."],
["Normal. Arka sağın sonundaki uzamda taş çamur girmeye bağlı kırılma açılması.","Normal. On the right hind, the overgrown end has chipped open where stones and mud got in.","Норма. На правой задней отросший край откололся из-за попавших камней и грязи."],
["Normal. Arkalar beyaz çatlak kırılmalar daha iyi.","Normal. White hooves behind; cracks and chips are better.","Норма. Сзади белые копыта; трещины и сколы стали лучше."],
["Normal. Arkaları beyaz tırnak çatlak. Gelişimini tamamlayana kadar süreç devam eder.","Normal. White hooves behind, cracked. This will continue until the foal finishes growing.","Норма. Сзади белые копыта, трещины. Это продлится, пока жеребёнок не закончит расти."],
["Normal. Arkaları beyaz tırnak, çatlak ve kırılmalar oluyor.","Normal. White hooves behind; cracks and chips occur.","Норма. Сзади белые копыта, бывают трещины и сколы."],
["Normal. Arkaları geçen aya göre daha sağlam. Kesmek yapısına sahip, taş çamuru, tahribatı iyi.","Normal. Hinds sounder than last month. Hoof structure prone to chipping; stones and mud, damage looks fine.","Норма. Задние крепче, чем в прошлом месяце. Структура копыта склонна к сколам; камни и грязь, повреждения в порядке."],
["Normal. Düzgün tay.","Normal. Correct foal.","Норма. Правильный жеребёнок."],
["Normal. Düzgün, bacaklı, yapılı iyi tay.","Normal. Correct, leggy, well-built good foal.","Норма. Правильный, длинноногий, хорошо сложенный жеребёнок."],
["Normal. Düzgün, iyi tay.","Normal. Correct, good foal.","Норма. Правильный, хороший жеребёнок."],
["Normal. Düzgün.","Normal. Correct.","Норма. Правильно."],
["Normal. Farklı tay, düzgün.","Normal. A standout foal, correct.","Норма. Выдающийся жеребёнок, правильный."],
["Normal. Güzel tay.","Normal. Nice foal.","Норма. Красивый жеребёнок."],
["Normal. Güzel, iyi tay. Tırnakları oturmaya başladı. Sünbüller kısaldı.","Normal. Nice, good foal. Hooves are starting to settle. Fetlock hair has got shorter.","Норма. Красивый, хороший жеребёнок. Копыта начинают формироваться. Щётки укоротились."],
["Normal. Sert tay.","Normal. Tough foal.","Норма. Крепкий жеребёнок."],
["Normal. Tayın topuğu normal.","Normal. Heels normal.","Норма. Пятки в норме."],
["Normal. Çok güzel tay.","Normal. Very nice foal.","Норма. Очень красивый жеребёнок."],
["Normal. Çok güzel, maşallah.","Normal. Very nice, mashallah.","Норма. Очень красивый, машаллах."],
["Normal. Çok kuvvetli tay.","Normal. Very strong foal.","Норма. Очень сильный жеребёнок."],
["Normal. İyi tay.","Normal. Good foal.","Норма. Хороший жеребёнок."],
["Tay güzel gelişim göstermiş. (Geçen ayki nota oku.)","The foal has developed well. (See last month's note.)","Жеребёнок хорошо развился. (См. заметку за прошлый месяц.)"],
["Tırnaklar aşırı uzamış. Genel sağlıklı, iyi tay.","Hooves badly overgrown. Healthy overall, good foal.","Копыта сильно отросли. В целом здоровый, хороший жеребёнок."],
["Ön sağ ve arka sağa dikkat! İçe dönme ihtimali, kontrol dikkat.","Watch the right fore and right hind! Risk of turning in; check carefully.","Внимание к правой передней и правой задней! Возможен разворот внутрь, тщательно контролировать."],
["Ön sağı düze biraz daha kuvvetlenmiş. Fetlocktan dışa dönüklüğü geçen sefere göre daha iyi. Takibe devam.","Right fore has straightened up a little more. Toeing out from the fetlock is better than last time. Monitoring continues.","Правая передняя ещё немного выпрямилась. Разворот наружу от путового сустава лучше, чем в прошлый раз. Наблюдение продолжается."],
["Ön sağı dışa dönük. Gelişim var. Sabır + zaman. Gösteri devam.","Right fore toes out. Improving. Patience + time. Monitoring continues.","Правая передняя развёрнута наружу. Есть улучшение. Терпение + время. Наблюдение продолжается."],
["Ön sağı dıştan, arka sağı içten törpülendi.","Right fore rasped on the outside, right hind on the inside.","Правая передняя подпилена снаружи, правая задняя изнутри."],
["Ön sağı fakat 2’den dışa dönük. Arka solunda içten törpülendi. Ara törpüye devam edilecek.","Right fore, however, toes out from “2”. Left hind rasped on the inside. Interim rasping will continue.","Правая передняя, однако, развёрнута наружу от «2». Левая задняя подпилена изнутри. Промежуточная подпилка продолжится."],
["Ön sağı fetlocktan dışa dönüklüğünden topuk eklenmiş, içe yatırıyor.","Right fore: heel added because it toes out from the fetlock; it is tilting it inward.","Правая передняя: из-за разворота наружу от путового сустава наращена пятка, выводит внутрь."],
["Ön sağı hafif dış.","Right fore slightly out.","Правая передняя слегка наружу."],
["Ön sağı hafif dıştan törpülendi.","Right fore rasped slightly on the outside.","Правая передняя слегка подпилена снаружи."],
["Ön sağı içten törpülendi. Çok kötü büyük sorun yok. Arka sağı dıştan törpülendi. İç açısında geriye çekildi. Takip.","Right fore rasped on the inside. No serious problem. Right hind rasped on the outside; the inside angle was brought back. To be monitored.","Правая передняя подпилена изнутри. Серьёзных проблем нет. Правая задняя подпилена снаружи; внутренний угол отведён назад. Под наблюдением."],
["Ön sağı içten, arka sağı dıştan, arka solu dıştan törpülendi.","Right fore rasped on the inside, right hind and left hind on the outside.","Правая передняя подпилена изнутри, правая и левая задние снаружи."],
["Ön sağı moletten içe zorluyor. Şu an topuk sonrası iyi. Arka solu içten törpülendi. İyi görünmüyor. Arka sağı da hafif dıştan törpülendi. Takip edilecek!!!","Right fore is forcing inward from the fetlock. Good for now after the heel work. Left hind rasped on the inside; it doesn't look good. Right hind also rasped slightly on the outside. To be monitored!!!","Правая передняя заваливается внутрь от путового сустава. После работы с пяткой сейчас в порядке. Левая задняя подпилена изнутри, выглядит неважно. Правая задняя тоже слегка подпилена снаружи. Наблюдать!!!"],
["Ön sağı ve arka sağı çok hafif dıştan törpülendi.","Right fore and right hind rasped very slightly on the outside.","Правая передняя и правая задняя очень слегка подпилены снаружи."],
["Ön sağı çok hafif dıştan törpülendi. Normal. Sıkıntı yok.","Right fore rasped very slightly on the outside. Normal. No problems.","Правая передняя очень слегка подпилена снаружи. Норма. Проблем нет."],
["Ön sağı çok hızlı gelişim, düzelme göstermese de yine de sabırla törpülenmeye devam etmekte fayda. Takip! Arka solunda içten törpülendi.","Although the right fore isn't improving or straightening very quickly, it is worth continuing to rasp it patiently. Monitor! Left hind rasped on the inside.","Хотя правая передняя выправляется не очень быстро, стоит терпеливо продолжать подпиливать. Наблюдать! Левая задняя подпилена изнутри."],
["Ön sol çok hafif dıştan törpülendi. Tayın genel durumu iyi.","Left fore rasped very slightly on the outside. The foal is in good overall condition.","Левая передняя очень слегка подпилена снаружи. Общее состояние жеребёнка хорошее."],
["Ön solu içten törpülendi. Arka sağı içten törpülendi. Genel olarak iyi, düzgün tay.","Left fore rasped on the inside. Right hind rasped on the inside. Overall a good, correct foal.","Левая передняя подпилена изнутри. Правая задняя подпилена изнутри. В целом хороший, правильный жеребёнок."],
["Ön solu içten törpülendi. Çok şiddetli sorunlu bir dönüklük yok. Yapıldıktan sonra iyi durumda. Güzel tay olacak.","Left fore rasped on the inside. No serious problematic turning. In good shape after trimming. Will make a nice horse.","Левая передняя подпилена изнутри. Серьёзного проблемного разворота нет. После расчистки в хорошем состоянии. Будет красивая лошадь."],
["Önler normal. Arkaları arka sağı dıştan törpülendi. Güzel tay.","Fronts normal. Hinds: the right hind was rasped on the outside. Nice foal.","Передние в норме. Сзади правая задняя подпилена снаружи. Красивый жеребёнок."],
["Önleri normal. Arka sağının dışa basışı da büyük oranda düzelmiş.","Fronts normal. The right hind landing to the outside has also largely corrected.","Передние в норме. Постановка правой задней наружу тоже в основном исправилась."],
["Önleri normal. Arkaları beyaz tırnak. Çatlak ve kırılmalar oluyor.","Fronts normal. White hooves behind. Cracks and chips occur.","Передние в норме. Сзади белые копыта. Бывают трещины и сколы."],
["Önleri normal. Düzgün. Arka sağı dıştan törpülendi.","Fronts normal. Correct. Right hind rasped on the outside.","Передние в норме. Правильно. Правая задняя подпилена снаружи."],
["Önlerin ikisinde içten çok hafif törpülendi. Arka sağ içe çevirmiyor, içten törpülendi. Önlerde dikkat! İçe meyilli.","Both fronts rasped very slightly on the inside. Right hind does not turn in; rasped on the inside. Watch the fronts! Tendency to turn in.","Обе передние очень слегка подпилены изнутри. Правая задняя внутрь не разворачивается, подпилена изнутри. Внимание к передним! Склонность внутрь."],
["Önlerin özellikle ön solu güzel gelişim gösterdi. Hafif ökçesinden de törpülendi.","The fronts, especially the left fore, have developed well. Also rasped slightly at the heel.","Передние, особенно левая, хорошо развились. Также слегка подпилено у пятки."],
["Özellikle ön sağı doğumsal düzden dışa dönük. Örnek, dik ve hayali hat açısından hızlı ilerleme, iyileşme olmuş. Önümüzdeki aylar tırnakların içe dönmemesi için takip edilecek. Bacaklı, güzel tay.","The right fore in particular has toed out since birth. Fast progress and improvement in terms of alignment and the imaginary line. Hooves will be monitored over the coming months so they don't turn in. Leggy, nice foal.","Особенно правая передняя с рождения развёрнута наружу. Быстрый прогресс и улучшение по постановке и воображаемой линии. В ближайшие месяцы будем следить, чтобы копыта не развернулись внутрь. Длинноногий, красивый жеребёнок."],
["Özellikle ön sağın ve arka sağın içinden törpülendi. Ön solda önlem amaçlı içten törpülendi. Dikkat!","Rasped on the inside, especially the right fore and right hind. Left fore rasped on the inside as a precaution. Watch!","Подпилено изнутри, особенно правая передняя и правая задняя. Левая передняя подпилена изнутри для профилактики. Внимание!"],
['Önceki ziyaretler','Earlier visits','Предыдущие визиты'],
['Nalbant geçmişi','Farrier history','История визитов кузнеца'],
['Yorum bekleniyor','Note to follow','Комментарий ожидается'],
['Henüz nalbant kaydı yok.','No farrier visits recorded yet.','Визитов кузнеца пока нет.'],
['Önceki ziyaretten','Since previous visit','С прошлого визита'],
['Kurt ilacı geçmişi','Deworming history','История дегельминтизации'],
['Hastalık, sakatlık ve tedavi','Illness, injury and treatment','Болезни, травмы и лечение'],
['Yavruları','Offspring','Потомство'],
['Cinsiyet','Sex','Пол'],
['Yarış','Racing','Выступления'],
['Kayıtlı yavrusu bulunamadı.','No recorded offspring.','Потомство не зарегистрировано.'],
['Bilgi girilmedi','Not entered','Нет данных'],
['Henüz tartım kaydı yok. Tartımlar eklendikçe burada tarih sırasıyla listelenecek.','No weighings recorded yet. They will be listed here by date as they are added.','Взвешиваний пока нет. По мере добавления они появятся здесь по датам.'],
['Kilo','Weight','Вес'],
['Değişim','Change','Изменение'],
['Günlük artış','Daily gain','Суточный прирост'],
['en yenisi üstte','newest first','новые сверху'],
['Henüz kurt ilacı kaydı yok. Uygulamalar eklendikçe burada tarih sırasıyla listelenecek.','No deworming recorded yet. Treatments will be listed here by date as they are added.','Дегельминтизаций пока нет. По мере добавления они появятся здесь по датам.'],
['Marka','Brand','Препарат'],
['Önceki uygulamadan','Since previous dose','С прошлой обработки'],
['Kayıtlı hastalık veya sakatlık yok.','No illness or injury recorded.','Болезней и травм не зарегистрировано.'],
['Hastalık / sakatlık','Illness / injury','Болезнь / травма'],
['Tedavi','Treatment','Лечение'],
['Girilmedi','Not entered','Не указано'],
// kısrak verisi
['Dişi',n=>foalCtx(n)?'Filly':'Female',n=>foalCtx(n)?'Кобылка':'Кобыла'],
['Erkek',n=>foalCtx(n)?'Colt':'Male',n=>foalCtx(n)?'Жеребчик':'Жеребец'],
['İğdiş','Gelding','Мерин'],
['dişi','fillies','кобылок'],
['erkek','colts','жеребчиков'],
['Doru','Bay',n=>male(n)?'Гнедой':'Гнедая'],
['Al','Chestnut',n=>male(n)?'Рыжий':'Рыжая'],
['Kır','Grey',n=>male(n)?'Серый':'Серая'],
['Yağız','Black',n=>male(n)?'Вороной':'Вороная'],
['Türkiye','Türkiye','Турция'],
['Fransa','France','Франция'],
['Fransa, ABD','France, USA','Франция, США'],
['İsimsiz','Unnamed','Без клички'],
['Koşu kaydı yok','No race record','Нет выступлений'],
['Koşmadı','Unraced','Не выступал'],
['Satış kataloğuna göre bu aygırdan gebeydi; doğum kaydı bulunamadı','In foal to this stallion according to the sale catalogue; no birth record found','Согласно аукционному каталогу, была жерёбой от этого жеребца; запись о рождении не найдена'],
// taylar
['Haramızda doğan taylar. Her tayın doğum, aşım, tartım ve nalbant bilgileri kendi formunda tutulur.','Foals born at our stud farm. Each foal’s birth, covering, weighing and farrier details are kept in its own profile.','Жеребята, родившиеся на нашем заводе. Сведения о рождении, случке, взвешивании и визитах кузнеца хранятся в карточке каждого жеребёнка.'],
['2026 doğumlu taylar','2026 foals','Жеребята 2026 года рождения'],
['2025 doğumlu taylar (1 yaş)','2025 foals (yearlings)','Жеребята 2025 года рождения (годовики)'],
['TJK at kayıtlarında Ali Rıza Çelikoğlu adına kayıtlı 1 yaşındaki taylar, 09.12.2026. Şahsenem 2025 tayı Abdül Işıldak ile yarı yarıya ortaktır.','Yearlings registered to Ali Rıza Çelikoğlu in the Jockey Club of Türkiye horse records, 09.12.2026. The 2025 foal of Şahsenem is owned half-and-half with Abdül Işıldak.','Годовики, зарегистрированные на Ali Rıza Çelikoğlu в базе Жокей-клуба Турции, 09.12.2026. Жеребёнок Şahsenem 2025 года принадлежит в равных долях с Abdül Işıldak.'],
['Henüz koşmadı','Not yet raced','Ещё не выступал'],
['Sahiplik','Ownership','Владение'],
['%50 ortak','50% co-owned','50% в совладении'],
['Tayları süzün','Filter foals','Фильтр жеребят'],
['Doğum ve aşım tarihleri hara kayıtlarından alınmıştır. Bir tayın bilgi formunu açmak için kartına dokunun.','Birth and covering dates come from the stud’s records. Tap a foal’s card to open its profile.','Даты рождения и случки взяты из записей завода. Нажмите на карточку жеребёнка, чтобы открыть его профиль.'],
['← Taylarımız','← Our foals','← Наши жеребята'],
['farklı aygır','different sires','разных жеребцов'],
['Bu tay bulunamadı.','This foal could not be found.','Жеребёнок не найден.'],
['Doğum tarihi','Date of birth','Дата рождения'],
['Yaşı','Age','Возраст'],
['Annenin doğum yılı','Dam’s year of birth','Год рождения матери'],
['Aşım ve doğum','Covering and foaling','Случка и выжеребка'],
['Son aşım tarihi','Last covering date','Дата последней случки'],
['Gebelik süresi','Gestation length','Срок жерёбости'],
// aygırlar
['Çelikoğlu Ekürisi aygırları: Broome, Deo Volente ve Ten Sovereigns','Çelikoğlu Ekürisi stallions: Broome, Deo Volente and Ten Sovereigns','Жеребцы Çelikoğlu Ekürisi: Broome, Deo Volente и Ten Sovereigns'],
['Damızlık aygırlarımız','Our stallions','Наши племенные жеребцы'],
['Ten Sovereigns ve Broome’un pedigri ve yarış bilgileri Wikipedia’daki at sayfalarından alınmıştır. Aşım ücretleri 2027 sezonu içindir.','Pedigree and racing details for Ten Sovereigns and Broome come from their Wikipedia pages. Stud fees are for the 2027 season.','Родословные и скаковые данные Ten Sovereigns и Broome взяты из их статей в Википедии. Стоимость случки указана на сезон 2027 года.'],
['2027 aşım sezonu','2027 breeding season','Случной сезон 2027 года'],
['Aygırlarımız İzmit ve Silivri aşım istasyonlarında hizmet veriyor. Müracaatlar sezon boyunca alınır; aşım ücretleri ve koşullar için bizi arayın.','Our stallions stand at the İzmit and Silivri breeding stations. Applications are accepted throughout the season; call us for stud fees and terms.','Наши жеребцы стоят на случных пунктах в Измите и Силиври. Заявки принимаются в течение всего сезона; о стоимости и условиях случки узнавайте по телефону.'],
['Rezervasyon','Booking','Бронирование'],
['Kısrağınızın adı ve pedigrisi ile bize ulaşın.','Contact us with your mare’s name and pedigree.','Свяжитесь с нами, указав кличку и родословную вашей кобылы.'],
['Uygun aygır ve tarih için birlikte plan yapalım.','Let’s plan the right stallion and date together.','Вместе подберём подходящего жеребца и дату.'],
['Sözleşme imzalanır, aşım günü kesinleşir.','The contract is signed and the covering date is confirmed.','Подписывается договор, и дата случки утверждается.'],
['İzmit Aşım İstasyonu','İzmit Breeding Station','Случной пункт в Измите'],
['Silivri Aşım İstasyonu','Silivri Breeding Station','Случной пункт в Силиври'],
['2027 aşım ücreti','2027 stud fee','Стоимость случки в 2027 году'],
['Müracaat adedi','Applications','Заявок'],
['Yapılan aşım adedi','Coverings done','Проведено случек'],
['Fotoğraf eklenecek','Photo to be added','Фото будет добавлено'],
['Pedigri bilgisi yakında eklenecek.','Pedigree details coming soon.','Родословная скоро появится.'],
['pedigreequery.com’da tam pedigri','Full pedigree on pedigreequery.com','Полная родословная на pedigreequery.com'],
['TrueNicks’te nick analizi','Nick analysis on TrueNicks','Ник-анализ на TrueNicks'],
// alt bilgi
['Yarış atı yetiştiriciliği ve sahipliği.','Racehorse breeding and ownership.','Разведение скаковых лошадей и владение ими.'],
['Sayfalar','Pages','Страницы'],
['Eküri forması','Racing silks','Цвета конюшни'],
['Kırmızı V göğüs, yeşil kenarlı; siyah yanlar ve kollar; kırmızı-siyah kep','Red chevron on the chest with green trim; black sides and sleeves; red and black cap','Красный V-образный шеврон на груди с зелёной окантовкой; чёрные бока и рукава; красно-чёрный картуз'],
];

/* ---------- kurallar: değişken içeren metinler ---------- */
const MON={Oca:['Jan','янв'],Şub:['Feb','фев'],Mar:['Mar','мар'],Nis:['Apr','апр'],May:['May','мая'],Haz:['Jun','июн'],Tem:['Jul','июл'],Ağu:['Aug','авг'],Eyl:['Sep','сен'],Eki:['Oct','окт'],Kas:['Nov','ноя'],Ara:['Dec','дек']};
const CTRY={'Fransa':['France','Франция'],'ABD':['USA','США'],'İtalya':['Italy','Италия'],'Avustralya':['Australia','Австралия'],'Türkiye':['Türkiye','Турция'],'İrlanda':['Ireland','Ирландия'],'İngiltere':['England','Англия']};
const R=[
[/^(\d+) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara)$/,m=>m[1]+' '+MON[m[2]][0],m=>m[1]+' '+MON[m[2]][1]],
[/^(.+) (\d{4}) tayı$/,m=>`Foal of ${m[1]} (${m[2]})`,m=>`Жеребёнок ${m[1]} (${m[2]})`],
[/^(\d+) yaş$/,m=>`${m[1]} ${en(m[1],'year','years')} old`,m=>`${m[1]} ${pl(+m[1],'год','года','лет')}`],
[/^(.+) tayı$/,m=>'Foal of '+m[1],m=>'Жеребёнок '+m[1]],
[/^Tahmini doğum (\S+)$/,m=>'Expected foaling '+m[1],m=>'Ожидаемая выжеребка '+m[1]],
[/^(\d+) gün kaldı$/,m=>`${m[1]} ${en(m[1],'day','days')} to go`,m=>`осталось ${m[1]} ${pl(+m[1],'день','дня','дней')}`],
[/^(\d+)\. gün$/,m=>'Day '+m[1],m=>m[1]+'-й день'],
[/^(\d+) gün$/,m=>`${m[1]} ${en(m[1],'day','days')}`,m=>`${m[1]} ${pl(+m[1],'день','дня','дней')}`],
[/^(\d+) günlük$/,m=>`${m[1]} ${en(m[1],'day','days')} old`,m=>`${m[1]} ${pl(+m[1],'день','дня','дней')}`],
[/^(\d+) aylık$/,m=>`${m[1]} ${en(m[1],'month','months')} old`,m=>`${m[1]} ${pl(+m[1],'месяц','месяца','месяцев')}`],
[/^Doğum (\d\d\.\d\d\.\d{4})$/,m=>'Born '+m[1],m=>'Дата рождения '+m[1]],
[/^\((\d+) yaşında\)$/,m=>`(${m[1]} ${en(m[1],'year','years')} old)`,m=>`(${m[1]} ${pl(+m[1],'год','года','лет')})`],
[/^(\d+) koşu$/,m=>`${m[1]} ${en(m[1],'start','starts')}`,m=>`${m[1]} ${pl(+m[1],'старт','старта','стартов')}`],
[/^(\d+) birincilik$/,m=>`${m[1]} ${en(m[1],'win','wins')}`,m=>`${m[1]} ${pl(+m[1],'победа','победы','побед')}`],
[/^(\d+) ikincilik$/,m=>`${m[1]} ${en(m[1],'second','seconds')}`,m=>`${m[1]} ${pl(+m[1],'второе место','вторых места','вторых мест')}`],
[/^(\d+) yıl$/,m=>`${m[1]} ${en(m[1],'year','years')}`,m=>`${m[1]} ${pl(+m[1],'год','года','лет')}`],
[/^(\d+) tartım kaydı$/,m=>`${m[1]} ${en(m[1],'weighing','weighings')}`,m=>`${m[1]} ${pl(+m[1],'взвешивание','взвешивания','взвешиваний')}`],
[/^(\d+) ziyaret$/,m=>`${m[1]} ${en(m[1],'visit','visits')}`,m=>`${m[1]} ${pl(+m[1],'визит','визита','визитов')}`],
[/^(\d+) uygulama$/,m=>`${m[1]} ${en(m[1],'treatment','treatments')}`,m=>`${m[1]} ${pl(+m[1],'обработка','обработки','обработок')}`],
[/^(\d+) kayıt$/,m=>`${m[1]} ${en(m[1],'record','records')}`,m=>`${m[1]} ${pl(+m[1],'запись','записи','записей')}`],
[/^ilk doğum: (.+)$/,m=>'first foaling: '+m[1],m=>'первая выжеребка: '+m[1]],
[/^Gebeliğin yüzde (\d+) tamamlandı$/,m=>`Pregnancy ${m[1]}% complete`,m=>`Жерёбость пройдена на ${m[1]} %`],
[/^(\d{4}) doğumlu$/,m=>'born '+m[1],m=>m[1]+' г. р.'],
[/^([£$€]?[\d.,]+(?: ₺)?) ikramiye$/,m=>m[1]+' prize money',m=>m[1]+' призовых'],
[/^(G\d) birinciliği, (.+)$/,m=>`${m[1]} win, ${m[2]}`,m=>`Победа в ${m[1]}, ${m[2]}`],
[/^(G\d) ikinciliği, (.+)$/,m=>`${m[1]} second place, ${m[2]}`,m=>`2-е место в ${m[1]}, ${m[2]}`],
[/^(İngiliz|Arap) · (\d+) y\. (erkek|dişi)$/,m=>`${m[1]==='Arap'?'Arabian':'Thoroughbred'} · ${m[2]} y.o. ${m[3]==='erkek'?'male':'female'}`,m=>`${m[1]==='Arap'?'Арабская':'Чистокровная верховая'} · ${m[2]} ${pl(+m[2],'год','года','лет')} · ${m[3]==='erkek'?'жеребец':'кобыла'}`],
[/^İngiliz · tay · (dişi|erkek)$/,m=>`Thoroughbred · foal · ${m[1]==='dişi'?'filly':'colt'}`,m=>`Чистокровная верховая · жеребёнок · ${m[1]==='dişi'?'кобылка':'жеребчик'}`],
[/^(\d+) birincilik, (\d+) tabela \((.+)\)$/,m=>`${m[1]} ${en(m[1],'win','wins')}, ${m[2]} ${en(m[2],'place','places')} (${(CTRY[m[3]]||[m[3]])[0]})`,m=>`${m[1]} ${pl(+m[1],'победа','победы','побед')}, ${m[2]} ${pl(+m[2],'призовое место','призовых места','призовых мест')} (${(CTRY[m[3]]||[,m[3]])[1]})`],
[/^(\d+) birincilik \((.+)\)$/,m=>`${m[1]} ${en(m[1],'win','wins')} (${(CTRY[m[2]]||[m[2]])[0]})`,m=>`${m[1]} ${pl(+m[1],'победа','победы','побед')} (${(CTRY[m[2]]||[,m[2]])[1]})`],
[/^Adres: (.+)$/,m=>'Address: '+m[1],m=>'Адрес: '+m[1]],
[/^En çok birincilik (\d+) sezonunda geldi \((\d+)\); en çok atla koşulan sezon (\d+) \((\d+) at\)\. Tevfik Çelikoğlu’nun yetiştirdiği atlar bugün de koşmaya devam ediyor\.$/,
 m=>`Most wins came in the ${m[1]} season (${m[2]}); the season with the most horses racing was ${m[3]} (${m[4]} horses). Horses bred by Tevfik Çelikoğlu are still racing today.`,
 m=>`Больше всего побед пришлось на сезон ${m[1]} (${m[2]}); больше всего лошадей выступало в сезоне ${m[3]} (${m[4]}). Лошади, выращенные Tevfik Çelikoğlu, выступают и сегодня.`],
[/^([\d.,]+) mn ₺$/,m=>m[1]+'M ₺',m=>m[1]+' млн ₺'],
[/^([−+-]?[\d.,]+) kg\/gün$/,m=>m[1]+' kg/day',m=>m[1]+' кг/сут'],
[/^Jokey (.+)$/,m=>'Jockey '+m[1],m=>'Жокей '+m[1]],
];
const W=w=>new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`,'gu');
/* metin içindeki kelimeler (yarış türleri, ülke parantezleri) */
const P=[
[/\((Fransa|ABD|İtalya|Avustralya|Türkiye|İrlanda|İngiltere)\)/g,(s,c)=>`(${CTRY[c][0]})`,(s,c)=>`(${CTRY[c][1]})`],
[/İst (\d)/g,'Istanbul $1','Стамбул $1'],
[W('İstanbul'),'Istanbul','Стамбул'],
[W('Handikap'),'Handicap','Гандикап'],
[W('Şartlı'),'Conditions','Условная'],
[W('Maiden'),'Maiden','Мейден'],
[W('Çim'),'Turf','трава'],
[W('Kum'),'Dirt','песок'],
[W('Sentetik'),'Synthetic','синтетика'],
[W('Satış'),'Claiming','Клейминг'],
[/(\d) kg(?!\p{L})/gu,'$1 kg','$1 кг'],
];
const MAP={en:new Map(),ru:new Map()};
const norm=s=>s.replace(/\s+/g,' ').trim();
for(const [t,e,r] of D){MAP.en.set(norm(t),e);MAP.ru.set(norm(t),r)}
const IMG={'img/kisrak-banner.jpg':1,'img/kisrak-kart.jpg':1};

let lang='tr';
const look=(s,n)=>{const v=MAP[lang].get(s);return v===undefined?null:typeof v==='function'?v(n):v};
const core=(s,n,deep)=>{
  let v=look(s,n);if(v!=null)return v;
  const li=lang==='en'?1:2;
  for(const r of R){const m=s.match(r[0]);if(m)return r[li](m,n)}
  const pm=s.match(/^(.*\S) \((\d+)\)$/);
  if(pm){const iv=look(pm[1],n);if(iv!=null)return iv+' ('+pm[2]+')'}
  if(!deep&&s.includes(' · ')){const parts=s.split(' · ');const out=parts.map(p=>core(p,n,1)??p);if(out.some((x,i)=>x!==parts[i]))return out.join(' · ')}
  return null;
};
const phrase=s=>{const li=lang==='en'?1:2;for(const p of P)s=s.replace(p[0],p[li]);return s};
const nums=s=>s.replace(/\d[\d.,]*\d/g,t=>{
  if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)){const [i,d]=t.split(',');const ii=lang==='en'?i.replace(/\./g,','):i.replace(/\./g,' ');return d?ii+(lang==='en'?'.':',')+d:ii}
  if(/^\d+,\d+$/.test(t))return lang==='en'?t.replace(',','.'):t;
  return t}).replace(/%(\d[\d.,]*)/g,(a,x)=>lang==='en'?x+'%':x+' %');
const tx=(orig,n)=>{
  const m=orig.match(/^(\s*)([\s\S]*?)(\s*)$/);const c=norm(m[2]);if(!c)return orig;
  let v=core(c,n);v=v==null?c:v;v=phrase(v);v=nums(v);
  return v===c?orig:m[1]+v+m[3];
};

/* ---------- DOM ---------- */
const OT=new WeakMap(),OA=new WeakMap();
const ATTRS=['alt','aria-label','placeholder','title','data-l'];
const skip=n=>{const e=E(n);return !e||!!e.closest('script,style,#p-masraflar,.lang')};
const doText=n=>{if(skip(n))return;if(!OT.has(n))OT.set(n,n.data);const o=OT.get(n);const v=lang==='tr'?o:tx(o,n);if(n.data!==v)n.data=v};
const doEl=e=>{if(skip(e))return;let o=OA.get(e);if(!o){o={};OA.set(e,o)}
  for(const a of ATTRS){if(!e.hasAttribute(a))continue;if(!(a in o))o[a]=e.getAttribute(a);const v=lang==='tr'?o[a]:tx(o[a],e);if(e.getAttribute(a)!==v)e.setAttribute(a,v)}
  if(e.tagName==='IMG'){if(!('src' in o))o.src=e.getAttribute('src');if(IMG[o.src]){const v=lang==='tr'?o.src:o.src.replace('.jpg','-'+lang+'.jpg');if(e.getAttribute('src')!==v)e.setAttribute('src',v)}}};
const walk=root=>{
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1)return;
  doEl(root);root.querySelectorAll('*').forEach(doEl);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())doText(n);
};
const relabel=()=>document.querySelectorAll('.stack td').forEach(c=>{let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const h=c.closest('table').rows[0].cells[i];if(h){const o=OA.get(c)||{};o['data-l']=OT.get(h.firstChild)??h.textContent;OA.set(c,o)}});

/* masraflar yabancı dillerde yok */
const guard=()=>{if(lang!=='tr'&&location.hash.replace('#','').startsWith('masraflar'))location.hash=''};

/* dil seçici */
const css=document.createElement('style');
css.textContent=`.nav .brand{margin-right:0}.lang{margin-right:auto;display:flex;gap:2px;border:1px solid var(--line);border-radius:8px;padding:2px}
.lang button{font:inherit;font-weight:700;font-size:13px;border:0;background:none;color:var(--ink);padding:4px 7px;border-radius:6px;min-height:34px;min-width:34px;cursor:pointer}
.lang button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
@media(min-width:1000px){.nav nav a{padding:10px 10px}.nav{gap:8px 14px}html[lang=ru] .nav nav a{padding:10px 8px}}
html:not([lang=tr]) a[href="#masraflar"],html:not([lang=tr]) footer p:has(> a[href="#masraflar"]){display:none}`;
document.head.appendChild(css);
const sw=document.createElement('div');sw.className='lang';sw.setAttribute('role','group');sw.setAttribute('aria-label','Dil / Language / Язык');
sw.innerHTML=LANGS.map(l=>`<button type="button" data-lang="${l}" lang="${l}">${l.toUpperCase()}</button>`).join('');
{const br=document.querySelector('.nav .brand');br?br.after(sw):document.querySelector('.nav')?.appendChild(sw)}

const setLang=l=>{
  if(!LANGS.includes(l))l='tr';lang=l;
  document.documentElement.lang=l;
  try{localStorage.setItem('ce-lang',l)}catch(e){}
  sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));
  relabel();walk(document.body);guard();
};
sw.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setLang(b.dataset.lang)});
new MutationObserver(ms=>{if(lang==='tr')return;for(const m of ms)m.addedNodes.forEach(walk)}).observe(document.body,{childList:true,subtree:true});
addEventListener('hashchange',guard);
let saved=null;try{saved=localStorage.getItem('ce-lang')}catch(e){}
const q=new URLSearchParams(location.search).get('lang');
setLang(q||saved||'tr');
window.ceLang={set:setLang,get:()=>lang,tx:(s)=>tx(s,null)};
})();
