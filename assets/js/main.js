(() => {
  'use strict';

  const MAX_SHAKES = 3;
  const STORAGE_KEY = 'snow-globe-2027-v1';
  const ORDINALS = ['первое', 'второе', 'третье'];

  const PREDICTIONS = [
    { id: 'p01', tag: 'о себе', text: 'В 2027 году у вас появится привычка, которая тихо сделает жизнь легче. Не обесценивайте её – через пару месяцев она станет вашей опорой.' },
    { id: 'p02', tag: 'о друзьях', text: 'Однажды вы поймаете себя на том, что смеётесь от души в компании, где не нужно никем казаться. Пусть таких вечеров будет больше, чем планов.' },
    { id: 'p03', tag: 'о дороге', text: 'Дорога в 2027-м подарит не только новое место, но и новое чувство себя. Возможно, путешествие будет совсем небольшим – главное, что вы решитесь.' },
    { id: 'p04', tag: 'о доме', text: 'Дом в этом году станет теплее не от ремонта, а от людей, которые в нём соберутся. Найдите вечер для большого чая и долгих разговоров.' },
    { id: 'p05', tag: 'о смелости', text: 'Вам предстоит шаг, который сейчас кажется чуть больше ваших возможностей. Сделайте его медленно – и удивитесь, как много людей захочет вас поддержать.' },
    { id: 'p06', tag: 'о деле', text: 'Деньги в 2027-м будут приходить за смелость назвать свою работу вслух. Не прячьте то, что умеете, за скромностью.' },
    { id: 'p07', tag: 'о любви', text: 'Вас ждёт разговор, после которого станет легче дышать. Вы давно его откладывали – выберите спокойный вечер и начните с первой фразы.' },
    { id: 'p08', tag: 'о спокойствии', text: 'В этом году вам особенно идут небольшие ритуалы: утренний свет, любимая чашка, десять минут тишины. Они не отнимут время, а вернут его вам.' },
    { id: 'p09', tag: 'о друзьях', text: 'Кто-то из вашего прошлого напишет или позвонит в самый обычный день. Не удивляйтесь, если разговор станет добрым продолжением, а не возвращением назад.' },
    { id: 'p10', tag: 'о деле', text: 'В 2027-м у вас появится дело, ради которого захочется вставать чуть раньше. Пусть поначалу оно будет маленьким – дайте ему место в расписании.' },
    { id: 'p11', tag: 'о творчестве', text: 'Ваша идея стоит того, чтобы увидеть её не только в голове, но и на бумаге. В этом году первый набросок важнее идеального результата.' },
    { id: 'p12', tag: 'о любви', text: 'Вас ждёт встреча с человеком, рядом с которым не нужно придумывать историй. Будьте внимательны к тем, кто умеет слушать.' },
    { id: 'p13', tag: 'о смелости', text: 'Одно смелое «да» в 2027-м откроет дверь, которую вы давно рассматривали издалека. Соглашайтесь, если от этой мысли становится теплее, а не тяжелее.' },
    { id: 'p14', tag: 'о доме', text: 'Ваш дом в этом году пополнится чем-то новым: растением, светом, картиной или традицией. Пусть это будет вещь, на которую приятно смотреть по утрам.' },
    { id: 'p15', tag: 'о себе', text: 'Вам представится шанс навести порядок в одном важном деле. Не пытайтесь разобрать всё сразу – начните с одного письма, одной полки, одного звонка.' },
    { id: 'p16', tag: 'о дороге', text: 'В 2027-м вам чаще будет везти на хороших попутчиков. Не бойтесь заговаривать первым: короткий разговор может стать началом большой дружбы.' },
    { id: 'p17', tag: 'о деле', text: 'Ваш талант в этом году заметят быстрее, чем вы ожидаете. Продолжайте делать своё дело хорошо и не забывайте показывать его людям.' },
    { id: 'p18', tag: 'о спокойствии', text: 'Вас ждёт тихая радость, которую не нужно никому объяснять: утро без спешки, любимая музыка, снег за окном. Заметьте её и оставьте себе.' },
    { id: 'p19', tag: 'о тепле', text: 'Одно из самых добрых событий года случится без громких поводов. Это будет обычный день, который вы проведёте с нужными людьми.' },
    { id: 'p20', tag: 'о себе', text: 'В 2027-м вы наконец позволите себе то, что давно откладывали «на потом». Не ждите идеального момента – он уже почти наступил.' },
    { id: 'p21', tag: 'о любви', text: 'Ваша забота о близких вернётся к вам тёплым кругом. В этом году особенно важно не забывать говорить «спасибо» тем, кто рядом.' },
    { id: 'p22', tag: 'о деле', text: 'В работе или учёбе вам покорится то, что раньше казалось скучным. Однажды вы поймёте, что стали в этом по-настоящему хороши.' },
    { id: 'p23', tag: 'о творчестве', text: 'В этом году вам стоит чаще выбирать дорогу без навигатора: недолгая прогулка подарит идею, которую вы искали дома.' },
    { id: 'p24', tag: 'о доме', text: 'В 2027-м в вашей жизни станет больше света – и в прямом смысле тоже. Не откладывайте то, что делает ваш день уютнее.' },
    { id: 'p25', tag: 'о друзьях', text: 'Вас ждёт приятная новость от человека, о котором вы часто думаете. А пока – напишите ему сами, не дожидаясь повода.' },
    { id: 'p26', tag: 'о спокойствии', text: 'В этом году вы научитесь спокойнее относиться к чужим ожиданиям. Ваш темп уже достаточный. Сверяйтесь с собой, а не с шумом вокруг.' },
    { id: 'p27', tag: 'о дороге', text: 'Одно небольшое приключение в 2027-м запомнится на годы. Скажите «да» приглашению, которое сначала покажется не вовремя.' },
    { id: 'p28', tag: 'о деле', text: 'В 2027-м вам улыбнётся удача в деле, к которому вы давно готовились. Когда появится шанс – не спорьте с ним долго.' },
    { id: 'p29', tag: 'о себе', text: 'В этом году у вас появится повод гордиться собой. Не сравнивайте свой путь с чужим: ваша победа будет выглядеть именно так, как нужно вам.' },
    { id: 'p30', tag: 'о тепле', text: 'Пусть в 2027-м у вас всегда будет человек, которому можно позвонить в любой час, и тот, кому вы сами сможете стать опорой. Это и есть настоящее богатство.' },
    { id: 'p31', tag: 'о тепле', text: 'В этом году вам особенно удадутся подарки, выбранные от сердца. Один из них запомнят навсегда.' },
    { id: 'p32', tag: 'о смелости', text: 'Ваша смелость проявится не в громких поступках, а в одном честном разговоре. После него вы почувствуете, что стали ближе к себе.' },
    { id: 'p33', tag: 'о тепле', text: 'В 2027-м вам откроется красота простых вещей: запах мандаринов, тёплый свитер, чужой добрый взгляд. Собирайте такие минуты, как сокровища.' },
    { id: 'p34', tag: 'о творчестве', text: 'В этом году одно ваше увлечение может превратиться во что-то большее. Не бойтесь относиться к нему серьёзно.' },
    { id: 'p35', tag: 'о себе', text: 'В 2027-м у вас будет достаточно сил, чтобы выбрать себя – без чувства вины. Отдых, о котором вы мечтаете, окупится сторицей.' },
    { id: 'p36', tag: 'о доме', text: 'Вас ждёт тёплый приём там, где вы давно не были. Возвращение окажется приятнее, чем ожидания.' },
    { id: 'p37', tag: 'о себе', text: 'В 2027 году вы перестанете извиняться за своё «нет». Отказ, сказанный спокойно и вовремя, освободит место для того, что вам действительно по душе.' },
    { id: 'p38', tag: 'о себе', text: 'Однажды в этом году вы посмотрите на себя со стороны и поймёте: вы справляетесь лучше, чем думаете. Разрешите себе признать это вслух.' },
    { id: 'p39', tag: 'о себе', text: 'В 2027-м у вас появится любимое занятие, о котором вы пока даже не подозреваете. Дайте шанс одному незнакомому делу, не требуя от себя результата с первого раза.' },
    { id: 'p40', tag: 'о себе', text: 'Ваш тихий талант в этом году – умение замедляться. Там, где другие спешат, вы заметите деталь, которая всё изменит к лучшему.' },
    { id: 'p41', tag: 'о себе', text: 'В 2027-м вы научитесь принимать комплименты без смущения. «Спасибо» вместо «да что вы» – и хорошее слово останется с вами дольше.' },
    { id: 'p42', tag: 'о себе', text: 'У вас появится новая привычка заботиться о себе – не по расписанию, а по любви. Начните с чего-то совсем маленького, что радует уже сегодня.' },
    { id: 'p43', tag: 'о себе', text: 'В этом году вы наконец услышите собственное желание, которое так долго заглушали чужими советами. Оно окажется простым и очень вашим.' },
    { id: 'p44', tag: 'о себе', text: 'В 2027-м вы будете чаще выбирать то, что подходит именно вам, даже если со стороны это выглядит необычно. Ваша жизнь станет уютнее от этой честности.' },
    { id: 'p45', tag: 'о тепле', text: 'В этом году вы получите тёплое сообщение именно в тот день, когда оно будет особенно нужно. Не спешите отвечать – сначала улыбнитесь.' },
    { id: 'p46', tag: 'о тепле', text: 'В 2027-м ваша поддержка кого-то из близких окажется важнее, чем вы думаете. Человек запомнит её на годы и будет рядом в трудную минуту.' },
    { id: 'p47', tag: 'о тепле', text: 'В 2027-м у вас будет особое место, куда хочется возвращаться после долгого дня. Пусть там пахнет чем-то вкусным и звучит тихая музыка.' },
    { id: 'p48', tag: 'о тепле', text: 'В этом году вам предстоит совершить маленькое чудо для кого-то другого. Это может быть простое «я рядом» или чашка чая, налитая без просьбы.' },
    { id: 'p49', tag: 'о тепле', text: 'В 2027-м вам запомнится не подарок, а то, как его выбирали. Будьте внимательны к близким – их радость вернётся к вам теплом.' },
    { id: 'p50', tag: 'о тепле', text: 'Пусть в этом году у вас будет больше поводов сказать «садитесь, я налью чаю». Уют начинается с таких простых приглашений.' },
    { id: 'p51', tag: 'о тепле', text: 'В 2027-м вас неожиданно согреет воспоминание, которое вы считали давно остывшим. Оно окажется добрым светом на вашем пути.' },
    { id: 'p52', tag: 'о тепле', text: 'В этом году обычная забота окажется сильнее красивых слов. Кто-то приготовит вам любимое блюдо или просто вовремя позвонит – и мир станет добрее.' },
    { id: 'p53', tag: 'о друзьях', text: 'В 2027-м у вас появится друг, с которым можно молчать и не чувствовать неловкости. Такая дружба стоит дороже сотен знакомств.' },
    { id: 'p54', tag: 'о друзьях', text: 'Кто-то из друзей предложит вам вместе освоить новое дело – от кулинарии до фотографии. Соглашайтесь: общий интерес сближает лучше долгих разговоров.' },
    { id: 'p55', tag: 'о друзьях', text: 'В 2027-м у вас будет повод собрать друзей за одним столом. Пусть вечер получится шумным, вкусным и слишком коротким – ради этого и стоит затевать.' },
    { id: 'p56', tag: 'о друзьях', text: 'В этом году вы лучше узнаете человека, с которым раньше только здоровались. Одна совместная поездка или прогулка откроет в нём доброго друга.' },
    { id: 'p57', tag: 'о друзьях', text: 'Ваши друзья в 2027-м станут опорой в том, что вы задумали. Не стесняйтесь говорить о своих планах – помощь придёт оттуда, откуда вы её не ждёте.' },
    { id: 'p58', tag: 'о друзьях', text: 'В этом году вам предстоит нарушить долгую паузу и написать другу. Разговор выйдет тёплым – попробуйте.' },
    { id: 'p59', tag: 'о друзьях', text: 'В 2027-м кто-то из ваших друзей удивит вас своей смелостью. И это станет для вас добрым примером, когда придёт ваш черёд решиться.' },
    { id: 'p60', tag: 'о доме', text: 'В этом году вам захочется обустроить в доме уголок только для себя. Кресло, лампа или уютный плед – там будет рождаться ваше спокойствие.' },
    { id: 'p61', tag: 'о доме', text: 'В 2027-м ваш дом наполнится новыми звуками: смехом гостей, любимой музыкой или мурлыканьем питомца. Пусть каждый из них будет вам дорог.' },
    { id: 'p62', tag: 'о доме', text: 'Одна комната или даже полка в 2027-м станет вашим любимым местом. Не жалейте времени на маленькие уютные перемены.' },
    { id: 'p63', tag: 'о доме', text: 'В этом году на вашем столе чаще будут появляться цветы и свежая выпечка. Дом – это не стены, а ощущение, которое вы создаёте сами.' },
    { id: 'p64', tag: 'о доме', text: 'В 2027-м к вам заглянут гости, ради которых захочется накрыть стол. Не беспокойтесь об идеальном порядке – главное, чтобы было по-домашнему.' },
    { id: 'p65', tag: 'о доме', text: 'Ваш дом в этом году станет местом силы для кого-то из близких. Одна чашка чая и доброе слово помогут человеку отдохнуть душой.' },
    { id: 'p66', tag: 'о доме', text: 'В 2027-м вы найдёте идеальный рецепт домашнего ужина и будете готовить его чаще. Такие вечера запоминаются лучше шумных застолий.' },
    { id: 'p67', tag: 'о деле', text: 'В этом году вам предложат задачу, которая сначала покажется сложной. Возьмитесь за неё – и уже через месяц удивитесь своей уверенности.' },
    { id: 'p68', tag: 'о деле', text: 'В 2027-м вас заметит человек, чьё мнение для вас важно. Это будет честная похвала за труд, который вы так долго делали тихо.' },
    { id: 'p69', tag: 'о деле', text: 'Одно ваше умение в этом году станет для кого-то настоящей находкой. Не скрывайте его – поделитесь им с теми, кому оно нужно.' },
    { id: 'p70', tag: 'о деле', text: 'В 2027-м будет день, когда работа перестанет казаться работой. Вы поймаете себя на том, что увлечены и не следите за часами.' },
    { id: 'p71', tag: 'о деле', text: 'В этом году вам стоит записать идею, которую вы всё откладывали. Начните с первого шага – и к концу года удивитесь, как далеко зашли.' },
    { id: 'p72', tag: 'о деле', text: 'В 2027-м у вас появится наставник или человек, который подскажет верное направление. Будьте открыты к советам – один из них изменит ваш взгляд на дело.' },
    { id: 'p73', tag: 'о деле', text: 'Ваш проект в этом году получит продолжение, о котором вы не смели мечтать. Просто не бросайте начатое на полпути – результат окажется весомее, чем кажется сейчас.' },
    { id: 'p74', tag: 'о дороге', text: 'В 2027-м вам предстоит поездка, к которой вы не будете готовиться слишком тщательно. Именно она подарит самый яркий сюжет для рассказов.' },
    { id: 'p75', tag: 'о дороге', text: 'В этом году дорога сведёт вас с попутчиком, с которым будет легко и тепло. Не бойтесь менять маршрут, если рядом становится интереснее.' },
    { id: 'p76', tag: 'о дороге', text: 'В 2027-м вы откроете для себя место, до которого можно дойти пешком. Иногда самое интересное прячется в двух шагах.' },
    { id: 'p77', tag: 'о дороге', text: 'Ваша дорога в этом году будет не только далью, но и возвращением. Вы поймёте, что некоторые места любят вас такими, какие вы есть.' },
    { id: 'p78', tag: 'о дороге', text: 'В 2027-м вы попробуете новый вид транспорта или новый маршрут. Обычная дорога на работу однажды превратится в маленькое приключение.' },
    { id: 'p79', tag: 'о дороге', text: 'В этом году вам встретится город, в который захочется возвращаться снова и снова. Возможно, вы попадёте туда случайно.' },
    { id: 'p80', tag: 'о дороге', text: 'Одна из ваших поездок в 2027-м окажется лучше любого плана. Отпустите ожидания – и дорога сама приведёт к хорошему.' },
    { id: 'p81', tag: 'о любви', text: 'В 2027-м вы услышите слова, которых давно ждали, – и поймёте, что они стоили ожидания. Цените тех, кто умеет говорить о чувствах просто.' },
    { id: 'p82', tag: 'о любви', text: 'В этом году вас чаще будут окружать нежные мелочи: записки, объятия, тёплые взгляды. Замечайте их – именно из них складывается счастье.' },
    { id: 'p83', tag: 'о любви', text: 'В 2027-м вам предстоит научиться любить открыто, не боясь чужих взглядов. Искренность – самый привлекательный талант.' },
    { id: 'p84', tag: 'о любви', text: 'Одна встреча в этом году окажется важной, даже если сначала вы не придадите ей значения. Будьте открыты – и незнакомый человек однажды станет близким.' },
    { id: 'p85', tag: 'о любви', text: 'В 2027-м у вас будет человек, который заметит вашу усталость раньше, чем вы сами. Берегите такую внимательность.' },
    { id: 'p86', tag: 'о любви', text: 'В этом году вам представится шанс порадовать любимого человека неожиданным сюрпризом. Радость от такой улыбки вы запомните надолго.' },
    { id: 'p87', tag: 'о любви', text: 'В 2027-м вы научитесь говорить близкому человеку о том, что вам важно, не откладывая на потом. Простые и честные слова сделают ваши отношения крепче.' },
    { id: 'p88', tag: 'о смелости', text: 'В 2027-м вы решитесь на то, чего обычно избегали из-за неловкости. Уже после первого раза поймёте: зря откладывали.' },
    { id: 'p89', tag: 'о смелости', text: 'В этом году вам предстоит попросить о помощи, хотя вы привыкли справляться в одиночку. Окажется, что рядом есть те, кто рад помочь.' },
    { id: 'p90', tag: 'о смелости', text: 'В 2027-м вам предстоит примерить на себя роль, которая кажется непривычной. Один вечер смелости – и вы откроете в себе новую грань.' },
    { id: 'p91', tag: 'о смелости', text: 'В этом году вы запишетесь туда, куда давно собирались, но всё откладывали. Первое занятие покажется волнительным – зато вы будете гордиться собой.' },
    { id: 'p92', tag: 'о смелости', text: 'В 2027-м вы наконец отпустите занятие, которое давно перестало радовать. Освободившееся время удивительным образом заполнится хорошим.' },
    { id: 'p93', tag: 'о смелости', text: 'В этом году вам предстоит выбрать между привычным и интересным. Выберите интересное – оно окажется не таким рискованным, как кажется.' },
    { id: 'p94', tag: 'о смелости', text: 'Ваша смелость в 2027-м будет тихой: вы просто сделаете шаг, когда всё внутри просит остаться на месте. Именно такие шаги меняют жизнь.' },
    { id: 'p95', tag: 'о спокойствии', text: 'В 2027-м у вас появится своё место для тишины – скамейка в парке, подоконник с видом на закат или любимый уголок. Там мысли станут яснее.' },
    { id: 'p96', tag: 'о спокойствии', text: 'В этом году вы научитесь отдыхать без чувства, что нужно что-то успеть. Начните с одного вечера в неделю, свободного от дел.' },
    { id: 'p97', tag: 'о спокойствии', text: 'В 2027-м вам удастся выспаться вдоволь и проснуться без будильника. Этот простой день станет неожиданным подарком.' },
    { id: 'p98', tag: 'о спокойствии', text: 'Если в этом году день пойдёт не по плану, вы не будете расстраиваться. Однажды вы поймёте, что спокойствие важнее идеального расписания.' },
    { id: 'p99', tag: 'о спокойствии', text: 'В 2027-м вы перестанете читать плохие новости перед сном. Вместо этого появится что-то доброе: книга, музыка или разговор с близким.' },
    { id: 'p100', tag: 'о спокойствии', text: 'В этом году вам особенно поможет привычка выходить на короткую прогулку без телефона. Пять минут наедине с собой вернут ясность и настроение.' },
    { id: 'p101', tag: 'о спокойствии', text: 'В 2027-м вы научитесь замечать момент, когда пора остановиться и выдохнуть. Мир не рухнет, пока вы отдыхаете, – проверено.' },
    { id: 'p102', tag: 'о творчестве', text: 'В 2027-м вы создадите что-то своими руками: открытку, фотографию, пирог или короткий рассказ. Не сравнивайте результат с чужими – он ваш.' },
    { id: 'p103', tag: 'о творчестве', text: 'В этом году в вашей голове появится история, которой захочется поделиться. Запишите её, пока не забыли.' },
    { id: 'p104', tag: 'о творчестве', text: 'В 2027-м вам особенно будет удаваться то, что вы делаете с удовольствием. Уделяйте своим увлечениям хотя бы полчаса в день.' },
    { id: 'p105', tag: 'о творчестве', text: 'Одна ваша творческая идея в этом году вызовет улыбку у незнакомого человека. Вот увидите – ваше творчество найдёт своих людей.' },
    { id: 'p106', tag: 'о творчестве', text: 'В 2027-м вы возьмёте в руки то, что давно хотели освоить: краски, глину, гитару или камеру. Начните без ожиданий – и сами не заметите, как втянетесь.' },
    { id: 'p107', tag: 'о творчестве', text: 'В этом году вы будете замечать красивое чаще обычного. Заведите альбом или заметки для этих маленьких открытий.' },
    { id: 'p108', tag: 'о творчестве', text: 'В 2027-м ваше хобби принесёт вам неожиданное знакомство с человеком, который разделит ваши увлечения. Творчество умеет соединять людей.' }
  ];

  const byId = new Map(PREDICTIONS.map((item) => [item.id, item]));
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Метрика: события игры ---------- */

  function trackGoal(name, params) {
    try {
      if (typeof window.ym === 'function' && window.YM_COUNTER_ID) {
        if (params) window.ym(window.YM_COUNTER_ID, 'reachGoal', name, params);
        else window.ym(window.YM_COUNTER_ID, 'reachGoal', name);
      }
    } catch (error) {
      /* Если счётчик недоступен, игре это не мешает. */
    }
  }

  function trackPrediction(step, pick) {
    try {
      const counterId = window.YM_COUNTER_ID;
      if (typeof window.ym === 'function' && counterId && pick) {
        const params = {};
        params['pred_' + step] = pick.id;
        params['tag_' + step] = pick.tag;
        window.ym(counterId, 'params', params);
      }
    } catch (error) {
      /* Если счётчик недоступен, игре это не мешает. */
    }
  }

  /* ---------- Метрика: разметка источников и пересылок ---------- */

  const TRACK_KEY = 'snow-globe-2027-track-v1';
  const DEFAULT_CAMPAIGN = 'ny2027';
  const TRACK_VALUE_RE = /^[a-zA-Z0-9_.-]{1,48}$/;

  let TRACK = null;

  function cleanTrackValue(value) {
    if (!value) return '';
    const text = String(value).trim().slice(0, 48);
    return TRACK_VALUE_RE.test(text) ? text : '';
  }

  function makeVisitorCode() {
    try {
      const bytes = new Uint8Array(4);
      window.crypto.getRandomValues(bytes);
      return 'u-' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    } catch (error) {
      return 'u-' + Math.random().toString(36).slice(2, 10);
    }
  }

  function detectPlatform() {
    const ua = navigator.userAgent || '';
    if (/Android/i.test(ua)) return 'android';
    if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
    return 'desktop';
  }

  function detectAppHint() {
    const ua = navigator.userAgent || '';
    const checks = [
      [/Telegram/i, 'telegram'],
      [/VKAndroidApp|VKiOS|VKApp/i, 'vk'],
      [/WhatsApp/i, 'whatsapp'],
      [/Instagram/i, 'instagram'],
      [/OKAndroidApp|OdklBot|OKApp/i, 'ok'],
      [/MaxApp|MAX Messenger|max\.ru/i, 'max'],
      [/FBAN|FBAV/i, 'facebook'],
      [/TikTok/i, 'tiktok'],
      [/YaBrowser/i, 'yandex_browser']
    ];
    for (let i = 0; i < checks.length; i += 1) {
      if (checks[i][0].test(ua)) return checks[i][1];
    }
    return 'web';
  }

  function readTrackStore() {
    try {
      const raw = window.localStorage.getItem(TRACK_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function saveTrackStore(store) {
    try {
      window.localStorage.setItem(TRACK_KEY, JSON.stringify(store));
    } catch (error) {
      /* Приватный режим – метки всё равно уйдут в Метрику из текущего визита. */
    }
  }

  function initTracking() {
    try {
      const query = new URLSearchParams(window.location.search);
      const utmSource = cleanTrackValue(query.get('utm_source'));
      const utmMedium = cleanTrackValue(query.get('utm_medium'));
      const utmCampaign = cleanTrackValue(query.get('utm_campaign')) || DEFAULT_CAMPAIGN;
      const utmContent = cleanTrackValue(query.get('utm_content'));
      const rawRef = cleanTrackValue(query.get('ref'));
      const rawTo = cleanTrackValue(query.get('to'));
      const rawGen = parseInt(query.get('g'), 10);
      const stored = readTrackStore();
      const platform = detectPlatform();
      const appHint = detectAppHint();

      let entry = 'direct';
      let channel = 'direct';
      let inviter = '';
      let code = cleanTrackValue(stored.code);
      let gen = Number.isInteger(stored.gen) ? stored.gen : 1;
      const campaign = utmCampaign;

      if (utmSource === 'owner') {
        /* Служебная ссылка «я проверяю сайт». */
        entry = 'owner';
        channel = 'owner';
        code = 'owner';
        gen = 0;
      } else if (rawTo) {
        /* Персональная ссылка из рассылки. */
        entry = 'owner_dm';
        channel = utmSource || 'other';
        code = rawTo;
        inviter = rawRef || 'owner';
        gen = rawGen > 0 ? rawGen : 1;
      } else if (rawRef) {
        /* Переход по кнопке «Отправить ссылку» или «Скопировать ссылку». */
        entry = 'share';
        channel = utmSource || 'share';
        inviter = rawRef;
        if (!code) code = makeVisitorCode();
        gen = rawGen > 0 ? rawGen : (Number.isInteger(stored.gen) ? stored.gen + 1 : 2);
      } else if (utmSource && utmSource !== 'share') {
        /* Публичная ссылка: ВК, Телеграм, канал и т.п. */
        entry = 'public';
        channel = utmSource;
        if (!code) code = makeVisitorCode();
        gen = rawGen > 0 ? rawGen : 1;
      } else {
        /* Прямой заход или возврат по закладке. */
        if (!code) code = makeVisitorCode();
        gen = rawGen > 0 ? rawGen : gen;
      }

      const first = stored.first && typeof stored.first === 'object'
        ? stored.first
        : { channel, inviter, entry, gen, campaign };
      const state = { code, gen, campaign: stored.campaign || campaign, first };
      saveTrackStore(state);

      const counterId = window.YM_COUNTER_ID;
      if (typeof window.ym === 'function' && counterId) {
        const visitParams = {
          code,
          channel,
          entry,
          gen: String(gen),
          campaign,
          platform,
          app: appHint
        };
        if (inviter) visitParams.inviter = inviter;
        if (utmContent) visitParams.placement = utmContent;
        if (utmMedium) visitParams.medium = utmMedium;
        window.ym(counterId, 'params', visitParams);

        const userParams = { first_code: code };
        if (first.channel) userParams.first_channel = first.channel;
        if (first.inviter) userParams.first_inviter = first.inviter;
        if (first.entry) userParams.first_entry = first.entry;
        if (first.campaign) userParams.first_campaign = first.campaign;
        window.ym(counterId, 'userParams', userParams);
      }

      return { code, gen, campaign: state.campaign, entry, channel, inviter };
    } catch (error) {
      return { code: 'u-unknown', gen: 1, campaign: DEFAULT_CAMPAIGN, entry: 'direct', channel: 'direct', inviter: '' };
    }
  }

  function buildShareUrl() {
    const track = TRACK || { code: 'u-unknown', gen: 1, campaign: DEFAULT_CAMPAIGN };
    const query = new URLSearchParams();
    query.set('utm_source', 'share');
    query.set('utm_medium', 'referral');
    query.set('utm_campaign', track.campaign || DEFAULT_CAMPAIGN);
    query.set('utm_content', track.code || 'u-unknown');
    query.set('ref', track.code || 'u-unknown');
    query.set('g', String((Number.isInteger(track.gen) ? track.gen : 1) + 1));
    return SITE_URL + '?' + query.toString();
  }

  const $ = (id) => document.getElementById(id);

  const card = $('fortune');
  const body = $('fortuneBody');
  const labelEl = $('fortuneLabel');
  const tagEl = $('fortuneTag');
  const textEl = $('fortuneText');
  const countEl = $('fortuneCount');
  const button = $('shakeButton');
  const buttonLabel = $('shakeLabel');
  const attemptsText = $('attemptsText');
  const pips = Array.from(document.querySelectorAll('.attempts__pip'));
  const historyEl = $('history');
  const historyTabs = $('historyTabs');
  const stage = $('globeStage');
  const visual = document.querySelector('.hero__visual');
  const parallax = $('globeParallax');
  const copyButton = $('copyButton');
  const copyLabel = $('copyLabel');
  const siteLink = $('siteLink');
  const fortunePaper = $('fortunePaper');
  const sendLink = $('sendLink');
  const sendLinkLabel = $('sendLinkLabel');
  const soundToggle = $('soundToggle');

  const SOUND_KEY = 'snow-globe-2027-sound-v1';
  const SITE_URL = 'https://kberezikov919.github.io/novy-god-2027/';
  const SITE_TITLE = 'Шар добрых предсказаний';
  const SHARE_TEXT = 'Загляните в шар – он выберет для вас добрые предсказания на 2027 год. Только три, и только хорошие.';
  const SHAKE_MS = 1250;
  const SHAKE_PAUSE_MS = 380;

  let drawn = [];
  let active = 0;
  let isBusy = false;
  let cardAnimating = false;
    let drawTimer = 0;
  let animTimer = 0;
  let copyTimer = 0;
  let sendLinkBusy = false;
  let sendLinkTimer = 0;
  let sendLinkShakeTimer = 0;
  let tiltFrame = 0;
  let tiltX = 0;
  let tiltY = 0;

  /* ---------- Состояние и память браузера ---------- */

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { drawn: [], active: 0 };

      const parsed = JSON.parse(raw);
      const rawDrawn = Array.isArray(parsed && parsed.drawn) ? parsed.drawn : [];
      const ids = rawDrawn
        .filter((id, index, list) => typeof id === 'string' && byId.has(id) && list.indexOf(id) === index)
        .slice(0, MAX_SHAKES);

      if (ids.length === 0) return { drawn: [], active: 0 };

      const parsedActive = Number.isInteger(parsed.active) ? parsed.active : ids.length - 1;
      const activeIndex = Math.min(Math.max(parsedActive, 0), ids.length - 1);
      return { drawn: ids, active: activeIndex };
    } catch (error) {
      return { drawn: [], active: 0 };
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ drawn, active }));
    } catch (error) {
      /* Приватный режим или переполненное хранилище – просто живём до перезагрузки. */
    }
  }

  function plural(count, one, few, many) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  /* ---------- Звук: лёгкая озвучка действий (Web Audio, без файлов) ---------- */

  let soundOn = true;
  try {
    soundOn = window.localStorage.getItem(SOUND_KEY) !== '0';
  } catch (error) {
    soundOn = true;
  }

  let audioCtx = null;

  function getAudio() {
    if (!soundOn) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
      } catch (error) {
        audioCtx = null;
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      try {
        audioCtx.resume();
      } catch (error) {
        /* ничего */
      }
    }
    return audioCtx;
  }

  function tone(ctx, type, freq, start, dur, peak, glideTo, dest) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, start + dur);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + Math.min(0.018, dur * 0.22));
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain).connect(dest || ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.04);
  }

  /* Колокольчик музыкальной шкатулки: основной тон, октавный обертон, стеклянный призвук и мягкий низ. */
  function bell(ctx, freq, start, dur, peak, dest) {
    tone(ctx, "sine", freq, start, dur, peak, null, dest);
    tone(ctx, "sine", freq * 2.004, start, dur * 0.55, peak * 0.3, null, dest);
    tone(ctx, "triangle", freq * 3.01, start, dur * 0.26, peak * 0.1, null, dest);
    tone(ctx, "sine", freq * 0.5, start, dur * 1.08, peak * 0.24, null, dest);
  }

  /* Шина с лёгким эхом для мелодий. */
  function echoBus(ctx, delay, feedback, wet) {
    const input = ctx.createGain();
    input.gain.value = 1;
    input.connect(ctx.destination);
    const line = ctx.createDelay(1.2);
    line.delayTime.value = delay;
    const loop = ctx.createGain();
    loop.gain.value = feedback;
    const out = ctx.createGain();
    out.gain.value = wet;
    input.connect(line);
    line.connect(loop);
    loop.connect(line);
    line.connect(out);
    out.connect(ctx.destination);
    return input;
  }

  /* Мелодия: [частота, длительность в долях]; unit — длительность доли в секундах. Возвращает время окончания. */
  function playMelody(ctx, notes, start, unit, peak, dest) {
    let cursor = start;
    notes.forEach(([freq, beats]) => {
      const ring = Math.max(0.42, beats * unit * 2.1);
      bell(ctx, freq, cursor, ring, peak, dest);
      cursor += beats * unit;
    });
    return cursor;
  }

  /* Встряска: мелкие льдинки и снежинки пересыпаются в стеклянном сосуде. */
  function playIce(ctx, start, dur) {
    const scale = [2093, 2349, 2637, 3136, 3520, 4186, 4699, 5274];
    let seed = 20270101;
    const next = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let i = 0; i < 30; i += 1) {
      const k = next();
      const when = start + 0.02 + Math.pow(next(), 0.85) * dur;
      const freq = scale[Math.floor(next() * scale.length)] * (0.95 + next() * 0.1);
      const fade = Math.max(0.35, 1 - 0.55 * ((when - start) / dur));
      const peak = (0.045 + next() * 0.05) * fade;
      const len = 0.07 + next() * 0.2;
      tone(ctx, "sine", freq, when, len, peak);
      tone(ctx, "sine", freq * 2.76, when, len * 0.55, peak * 0.3);
      if (k > 0.72) tone(ctx, "triangle", 260 + next() * 140, when, 0.06, 0.035, 200 + next() * 80);
    }
  }

  /* Ноты (звонко, как у музыкальной шкатулки) */
  const NOTE = {
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, Bb5: 932.33,
    C6: 1046.5, D6: 1174.66, E6: 1318.5, G6: 1568, C7: 2093
  };
  /* Jingle Bells (припев, общественное достояние) – музыкальный проигрыш при появлении предсказания */
  const MELODY_REVEAL = [
    [NOTE.E5, 0.5], [NOTE.E5, 0.5], [NOTE.E5, 1],
    [NOTE.E5, 0.5], [NOTE.E5, 0.5], [NOTE.E5, 1],
    [NOTE.E5, 0.5], [NOTE.G5, 0.5], [NOTE.C5, 0.5], [NOTE.D5, 0.5], [NOTE.E5, 1.75],
    [NOTE.C5, 0.5], [NOTE.E5, 0.5], [NOTE.G5, 0.5], [NOTE.C6, 1.4]
  ];
  /* «В лесу родилась ёлочка» (Л. Бекман, 1905) – для переключения предсказаний 1-2-3 */
  const MELODY_TAB = [
    [NOTE.C5, 0.5], [NOTE.A5, 0.5], [NOTE.A5, 0.5], [NOTE.G5, 0.5], [NOTE.A5, 0.5], [NOTE.F5, 1], [NOTE.C5, 0.5], [NOTE.C5, 0.5],
    [NOTE.C5, 0.5], [NOTE.A5, 0.5], [NOTE.A5, 0.5], [NOTE.Bb5, 0.5], [NOTE.D6, 0.5], [NOTE.C6, 1]
  ];

  const REVEAL_UNIT = 0.4;
  const TAB_UNIT = 0.36;

  /* Полная длительность мелодии (включая затухание последней ноты) – под неё подстраивается анимация карточки. */
  function melodyLength(notes, unit) {
    let before = 0;
    for (let i = 0; i < notes.length - 1; i += 1) before += notes[i][1] * unit;
    const last = notes[notes.length - 1];
    return before + Math.max(0.42, last[1] * unit * 2.1) + 0.04;
  }

  const REVEAL_TOTAL = melodyLength(MELODY_REVEAL, REVEAL_UNIT);
  const TAB_TOTAL = melodyLength(MELODY_TAB, TAB_UNIT);

  function playSound(name) {
    if (!soundOn) return;
    const ctx = getAudio();
    if (!ctx) return;
    const t = ctx.currentTime + 0.015;
    try {
      if (name === "tap") {
        tone(ctx, "sine", 740, t, 0.08, 0.06, 900);
        tone(ctx, "sine", 370, t, 0.05, 0.028);
      } else if (name === "shake") {
        playIce(ctx, t, SHAKE_MS / 1000 - 0.05);
      } else if (name === "reveal") {
        const bus = echoBus(ctx, 0.26, 0.26, 0.22);
        playMelody(ctx, MELODY_REVEAL, t, REVEAL_UNIT, 0.21, bus);
      } else if (name === "tab") {
        const bus = echoBus(ctx, 0.24, 0.22, 0.18);
        playMelody(ctx, MELODY_TAB, t, TAB_UNIT, 0.15, bus);
      } else if (name === "send") {
        const bus = echoBus(ctx, 0.22, 0.25, 0.2);
        const run = [[NOTE.C5, 0.5], [NOTE.E5, 0.5], [NOTE.G5, 0.5], [NOTE.C6, 0.5], [NOTE.E6, 0.5], [NOTE.G6, 0.5], [NOTE.C7, 0.9]];
        const end = playMelody(ctx, run, t, 0.19, 0.17, bus);
        [NOTE.C6, NOTE.E6, NOTE.G6, NOTE.C7].forEach((freq, index) => {
          bell(ctx, freq, end + index * 0.045, 1.0, 0.13, bus);
        });
      }
    } catch (error) {
      /* Звук не должен ломать игру. */
    }
  }

  function renderSoundToggle() {
    if (!soundToggle) return;
    soundToggle.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    soundToggle.setAttribute('aria-label', soundOn ? 'Выключить звук' : 'Включить звук');
    soundToggle.title = soundOn ? 'Звук включён' : 'Звук выключен';
  }

  function setupSound() {
    renderSoundToggle();
    if (!soundToggle) return;
    soundToggle.addEventListener('click', () => {
      soundOn = !soundOn;
      try {
        window.localStorage.setItem(SOUND_KEY, soundOn ? '1' : '0');
      } catch (error) {
        /* ничего */
      }
      renderSoundToggle();
      if (soundOn) {
        getAudio();
        playSound('tap');
      }
    });
  }

  /* ---------- Отрисовка билета, счётчика и истории ---------- */

  function paintCard() {
    const item = drawn[active] ? byId.get(drawn[active]) : null;

    if (!item) {
      card.classList.add('fortune--empty');
      labelEl.textContent = 'Ваше предсказание';
      tagEl.textContent = 'пока в тумане';
      textEl.textContent = 'Шар ещё молчит. Загляните в него – и он прошепчет что-то доброе про ваш 2027 год.';
      countEl.textContent = '00 / 03';
    } else {
      card.classList.remove('fortune--empty');
      labelEl.textContent = 'Предсказание ' + ORDINALS[active];
      tagEl.textContent = item.tag;
      textEl.textContent = item.text;
      countEl.textContent = String(active + 1).padStart(2, '0') + ' / 03';
    }
  }

  /* Смена предсказания – четыре плавных этапа; вся анимация длится ровно столько же, сколько мелодия.
     1) Текст растворяется на 3/4 – и карточка трогается, не дожидаясь, пока он исчезнет: оставшаяся
        четверть текста тает на первых ~45° поворота, так что видно, как текст уезжает вместе с листом.
     2) Пустая карточка мягко уходит вглубь к корешку «2027» (Ease In Out) и замирает на 0,2 с.
     3) Так же плавно возвращается (Ease In Out); ещё на повёрнутой карточке (с ~45°) начинает
        проявляться новый текст – к приземлению он виден на 3/4.
     4) Последнюю четверть текста карточка досветляет уже стоя. */
  const CARD_PHASE = {
    maxAngle: 62,
    holdMs: 200,        /* короткая остановка в крайней точке */
    preFade: 0.19,      /* доля времени (без остановки): текст тает на 3/4, карточка ещё стоит */
    fold: 0.26,         /* уход вглубь */
    back: 0.36,         /* возврат */
    settle: 0.19,       /* досветка последней четверти на стоящей карточке */
    outAtMotion: 0.28,  /* сколько текста осталось, когда карточка трогается */
    outGoneAt: 0.8,     /* на какой доле поворота догорает старый текст */
    inStart: 0.12       /* с какой доли обратного пути (по углу) проступает новый текст */
  };

  let cardRaf = 0;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeInOutSine(t) {
    return -(Math.cos(Math.PI * t) - 1) / 2;
  }

  function easeInQuad(t) {
    return t * t;
  }

  function renderCard(options = {}) {
    const animate = Boolean(options.animate) && !motionQuery.matches && fortunePaper && typeof window.requestAnimationFrame === "function";
    window.cancelAnimationFrame(cardRaf);

    if (!animate) {
      if (fortunePaper) {
        fortunePaper.style.transform = "";
        fortunePaper.style.filter = "";
        delete fortunePaper.dataset.phase;
      }
      body.style.opacity = "";
      cardAnimating = false;
      paintCard();
      if (typeof options.onDone === "function") options.onDone();
      return;
    }

    const soundName = options.sound === "tab" ? "tab" : "reveal";
    const total = (soundName === "tab" ? TAB_TOTAL : REVEAL_TOTAL) * 1000;
    const P = CARD_PHASE;
    const rest = Math.max(1, total - P.holdMs);
    const T1 = rest * P.preFade;              /* текст растворён на 3/4 – старт движения */
    const T2 = T1 + rest * P.fold;            /* крайняя точка */
    const T3 = T2 + P.holdMs;                 /* конец остановки */
    const T4 = T3 + rest * P.back;            /* карточка вернулась */
    /* Момент, когда старый текст догорел (поворот на outGoneAt): обратная функция Ease In Out Cubic */
    const foldAtPaint = 1 - Math.cbrt(2 * (1 - P.outGoneAt)) / 2;
    const paintAt = T1 + foldAtPaint * (T2 - T1);

    cardAnimating = true;
    playSound(soundName);
    let painted = false;
    const started = performance.now();
    const setPhase = (phase) => {
      if (fortunePaper.dataset.phase !== phase) fortunePaper.dataset.phase = phase;
    };

    const frame = (now) => {
      const t = Math.min(total, Math.max(0, now - started));

      /* Угол поворота листа вокруг корешка */
      let angle = 0;
      let back = 0; /* прогресс возврата 0..1 (уже с Ease In Out) */
      if (t >= T1 && t < T2) {
        angle = P.maxAngle * easeInOutCubic((t - T1) / (T2 - T1));
      } else if (t >= T2 && t < T3) {
        angle = P.maxAngle;
      } else if (t >= T3 && t < T4) {
        back = easeInOutCubic((t - T3) / (T4 - T3));
        angle = P.maxAngle * (1 - back);
      }

      if (!painted && t >= paintAt) {
        paintCard();
        painted = true;
      }

      /* Старый текст: 1 → 3/4 до старта движения, затем последняя четверть тает на первых градусах поворота */
      let out = 0;
      if (t < T1) {
        out = 1 - (1 - P.outAtMotion) * easeInOutSine(t / T1);
      } else if (t < T2) {
        const p = easeInOutCubic((t - T1) / (T2 - T1));
        out = P.outAtMotion * (1 - easeInQuad(Math.min(1, p / P.outGoneAt)));
      }

      /* Новый текст: проступает ещё на повёрнутой карточке, к приземлению виден на 3/4,
         последняя четверть – уже на стоящей карточке */
      let inn = 0;
      if (t >= T3 && t < T4) {
        if (back > P.inStart) inn = 0.75 * easeInOutSine((back - P.inStart) / (1 - P.inStart));
      } else if (t >= T4) {
        inn = 0.75 + 0.25 * easeInOutSine(Math.min(1, (t - T4) / (total - T4)));
      }

      body.style.opacity = (painted ? inn : out).toFixed(3);
      if (angle > 0.02) {
        fortunePaper.style.transform = "rotateY(" + angle.toFixed(2) + "deg)";
        fortunePaper.style.filter = "brightness(" + (1 - 0.05 * (angle / P.maxAngle)).toFixed(3) + ")";
      } else {
        fortunePaper.style.transform = "";
        fortunePaper.style.filter = "";
      }

      if (t < T1) setPhase("out");
      else if (t < T2) setPhase("fold");
      else if (t < T3) setPhase("hold");
      else if (t < T4) setPhase("unfold");
      else setPhase("in");

      if (t < total) {
        cardRaf = window.requestAnimationFrame(frame);
      } else {
        if (!painted) paintCard();
        body.style.opacity = "";
        fortunePaper.style.transform = "";
        fortunePaper.style.filter = "";
        delete fortunePaper.dataset.phase;
        cardAnimating = false;
        if (typeof options.onDone === "function") options.onDone();
      }
    };

    setPhase("out");
    body.style.opacity = "1";
    fortunePaper.style.transform = "";
    fortunePaper.style.filter = "";
    cardRaf = window.requestAnimationFrame(frame);
  }

  function remainingLabel(remaining) {
    if (remaining === 0) return 'Все три предсказания ваши';
    if (remaining === 3) return 'Можно спросить 3 раза';
    return 'Можно спросить ещё ' + remaining + ' ' + plural(remaining, 'раз', 'раза', 'раз');
  }

  function renderControls() {
    const remaining = MAX_SHAKES - drawn.length;

    pips.forEach((pip, index) => {
      pip.classList.toggle('is-used', index >= remaining);
    });

    button.disabled = remaining === 0;
    button.classList.toggle('is-busy', isBusy);

    if (isBusy) {
      button.setAttribute('aria-busy', 'true');
    } else {
      button.removeAttribute('aria-busy');
    }

    if (remaining === 0) {
      buttonLabel.textContent = 'Ваши предсказания обязательно сбудутся';
    } else if (isBusy) {
      buttonLabel.textContent = 'Снег кружится…';
    } else if (remaining === 3) {
      buttonLabel.textContent = 'Получить предсказание';
    } else if (remaining === 2) {
      buttonLabel.textContent = 'Возьмите ещё';
    } else {
      buttonLabel.textContent = 'Возьмите последнее';
    }

    attemptsText.textContent = remainingLabel(remaining);
  }

  function onTabClick(event) {
    const tab = event.currentTarget;
    const index = Number(tab.dataset.index);
    selectPrediction(index);
  }

  function renderHistory() {
    while (historyTabs.children.length < drawn.length) {
      const index = historyTabs.children.length;
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'history__tab';
      tab.dataset.index = String(index);
      tab.textContent = String(index + 1);
      tab.addEventListener('click', onTabClick);
      historyTabs.appendChild(tab);
    }

    while (historyTabs.children.length > drawn.length) {
      historyTabs.lastElementChild.remove();
    }

    Array.from(historyTabs.children).forEach((tab, index) => {
      tab.setAttribute('aria-label', 'Предсказание ' + ORDINALS[index]);
      tab.setAttribute('aria-pressed', index === active ? 'true' : 'false');
    });

    const visible = drawn.length >= 2;
    historyEl.classList.toggle('is-visible', visible);
    historyEl.setAttribute('aria-hidden', visible ? 'false' : 'true');
  }

  function selectPrediction(index) {
    if (isBusy || cardAnimating || index === active || index < 0 || index >= drawn.length) return;
    active = index;
    saveState();
    renderCard({ animate: true, sound: 'tab' });
    renderHistory();
  }

  /* ---------- Тряска и выпадение предсказания ---------- */

  function drawPrediction() {
    const available = PREDICTIONS.filter((item) => !drawn.includes(item.id));
    if (available.length === 0) return;

    const random = new Uint32Array(1);
    window.crypto.getRandomValues(random);
    const pick = available[random[0] % available.length];

    drawn.push(pick.id);
    active = drawn.length - 1;
    saveState();
    renderCard({ animate: true, sound: 'reveal' });
    renderHistory();
    trackGoal('shake_' + drawn.length);
    trackPrediction(drawn.length, pick);
  }

  function handleShake() {
    if (isBusy || cardAnimating || drawn.length >= MAX_SHAKES) return;

    isBusy = true;
    const reduced = motionQuery.matches;

    window.clearTimeout(drawTimer);
    window.clearTimeout(animTimer);

    stage.classList.remove('is-shaking');
    void stage.offsetWidth;
    stage.classList.add('is-shaking');
    playSound('shake');

    renderControls();

    drawTimer = window.setTimeout(() => {
      drawPrediction();
      isBusy = false;
      renderControls();
    }, reduced ? 0 : SHAKE_MS + SHAKE_PAUSE_MS);

    animTimer = window.setTimeout(() => {
      stage.classList.remove('is-shaking');
    }, reduced ? 0 : SHAKE_MS);
  }

  /* ---------- Снег внутри шара ---------- */

  function mulberry32(seed) {
    let value = seed >>> 0;
    return () => {
      value += 0x6d2b79f5;
      let next = value;
      next = Math.imul(next ^ (next >>> 15), next | 1);
      next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
      return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createSnow() {
    const layers = [
      { el: $('snowFar'), count: 26, rMin: 0.9, rMax: 1.7, durMin: 12, durMax: 19, alphaMin: 0.34, alphaMax: 0.62, drift: 10 },
      { el: $('snowMid'), count: 26, rMin: 1.7, rMax: 2.8, durMin: 9, durMax: 14, alphaMin: 0.58, alphaMax: 0.88, drift: 16 },
      { el: $('snowNear'), count: 14, rMin: 2.8, rMax: 4.3, durMin: 6.5, durMax: 10, alphaMin: 0.72, alphaMax: 0.97, drift: 22 }
    ];
    const reduced = motionQuery.matches;
    const random = mulberry32(2027);
    const ns = 'http://www.w3.org/2000/svg';

    layers.forEach((layer) => {
      if (!layer.el) return;
      const fragment = document.createDocumentFragment();

      for (let index = 0; index < layer.count; index += 1) {
        const flake = document.createElementNS(ns, 'circle');
        const radius = layer.rMin + random() * (layer.rMax - layer.rMin);
        const cx = 330 + (random() * 2 - 1) * 224;
        const cy = reduced ? 92 + random() * 424 : 310;
        const alpha = layer.alphaMin + random() * (layer.alphaMax - layer.alphaMin);
        const duration = layer.durMin + random() * (layer.durMax - layer.durMin);
        const drift = (random() * 2 - 1) * layer.drift;

        flake.setAttribute('cx', cx.toFixed(1));
        flake.setAttribute('cy', cy.toFixed(1));
        flake.setAttribute('r', radius.toFixed(2));
        flake.setAttribute('fill', '#FFFFFF');
        flake.setAttribute('opacity', alpha.toFixed(2));
        flake.setAttribute('class', 'flake');

        if (!reduced) {
          flake.style.setProperty('--dur', duration.toFixed(2) + 's');
          flake.style.setProperty('--delay', '-' + (random() * duration).toFixed(2) + 's');
          flake.style.setProperty('--drift', drift.toFixed(1) + 'px');
        }

        fragment.appendChild(flake);
      }

      layer.el.appendChild(fragment);
    });
  }

  /* ---------- Лёгкий наклон шара за курсором ---------- */

  function setupParallax() {
    if (!visual || !parallax) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const applyTilt = () => {
      tiltFrame = 0;
      parallax.style.setProperty('--tilt-x', tiltX.toFixed(2) + 'deg');
      parallax.style.setProperty('--tilt-y', tiltY.toFixed(2) + 'deg');
    };

    const schedule = () => {
      if (!tiltFrame) tiltFrame = window.requestAnimationFrame(applyTilt);
    };

    visual.addEventListener('pointermove', (event) => {
      if (motionQuery.matches || event.pointerType !== 'mouse') return;
      const rect = visual.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      tiltY = nx * 6;
      tiltX = -ny * 4;
      schedule();
    });

    visual.addEventListener('pointerleave', () => {
      tiltX = 0;
      tiltY = 0;
      schedule();
    });
  }

  /* ---------- Копирование ссылки ---------- */

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        /* Пробуем запасной способ ниже. */
      }
    }

    try {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.top = '-9999px';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      return copied;
    } catch (error) {
      return false;
    }
  }

  async function handleCopy() {
    if (!copyButton || !copyLabel || !siteLink) return;
    playSound('tap');
    const copied = await copyText(buildShareUrl());

    window.clearTimeout(copyTimer);
    copyButton.classList.toggle('is-copied', copied);
    copyLabel.textContent = copied ? 'Ссылка скопирована' : 'Выделите ссылку выше';
    if (copied) {
      trackGoal('link_copy');
      playSound('send');
    }

    copyTimer = window.setTimeout(() => {
      copyButton.classList.remove('is-copied');
      copyLabel.textContent = 'Скопировать ссылку';
    }, 2400);
  }

  /* ---------- «Отправить ссылку» из баннера ---------- */

  async function handleSendLink() {
    if (!sendLink || sendLinkBusy) return;
    sendLinkBusy = true;
    playSound('tap');
    sendLink.classList.remove('is-shaking');
    void sendLink.offsetWidth;
    sendLink.classList.add('is-shaking');
    window.clearTimeout(sendLinkShakeTimer);
    sendLinkShakeTimer = window.setTimeout(() => sendLink.classList.remove('is-shaking'), 1300);

    const url = buildShareUrl();
    const shareData = { title: SITE_TITLE, text: SHARE_TEXT, url: url };
    let outcome = '';
    let shared = false;

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        shared = true;
        outcome = 'shared';
      } catch (error) {
        if (error && error.name === 'AbortError') {
          sendLinkBusy = false;
          return;
        }
      }
    }

    if (!shared) {
      const copied = await copyText(url);
      outcome = copied ? 'copied' : 'failed';
    }

    trackGoal('share_link');
    if (outcome === 'shared' || outcome === 'copied') {
      playSound('send');
      if (outcome === 'copied') trackGoal('link_copy');
    }

    window.clearTimeout(sendLinkTimer);
    if (sendLinkLabel) {
      sendLinkLabel.textContent = outcome === 'shared'
        ? 'Отправлено!'
        : outcome === 'copied'
          ? 'Ссылка скопирована'
          : 'Не получилось – скопируйте ниже';
    }
    sendLink.classList.toggle('is-done', outcome !== 'failed');

    sendLinkTimer = window.setTimeout(() => {
      if (sendLinkLabel) sendLinkLabel.textContent = 'Отправить ссылку';
      sendLink.classList.remove('is-done');
    }, 2600);

    sendLinkBusy = false;
  }

  /* ---------- Выравнивание: верх шара чуть выше буквы «Ч» в заголовке ---------- */

  let measureCtx = null;

  /* Верх контура первой буквы «Ч»: линия шрифта + метрики canvas (Range возвращает площадку строки, а не контур глифа). */
  function glyphInkTop(line) {
    const range = document.createRange();
    range.setStart(line.firstChild, 0);
    range.setEnd(line.firstChild, 1);
    const rect = range.getBoundingClientRect();
    try {
      const cs = window.getComputedStyle(line);
      if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
      measureCtx.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      const m = measureCtx.measureText((line.textContent || "Ч").charAt(0));
      const ascent = m.fontBoundingBoxAscent;
      const ink = m.actualBoundingBoxAscent;
      if (typeof ascent === "number" && typeof ink === "number") {
        /* Range у текста возвращает площадку шрифта (ascent+descent), поэтому полуинтерлиньяж не нужен */
        return rect.top + Math.max(0, ascent - ink);
      }
    } catch (error) {
      /* остаёмся на площадке строки */
    }
    return rect.top;
  }

  function alignHeroVisual() {
    if (!stage) return;
    if (window.innerWidth <= 980) {
      stage.style.transform = "";
      return;
    }
    const line = document.querySelector(".hero__title-line");
    if (!line || !line.firstChild) return;
    stage.style.transform = "";
    const inkTop = glyphInkTop(line);
    const rect = stage.getBoundingClientRect();
    const sphereTop = rect.top + rect.height * (72 / 724);
    const header = document.querySelector(".site-header");
    const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
    const minSphereTop = headerBottom + 6 + rect.height * (37 / 724);
    const wanted = sphereTop - (inkTop - 6);
    const allowed = sphereTop - minSphereTop;
    const lift = Math.max(0, Math.min(140, wanted, allowed));
    if (lift > 0) stage.style.transform = "translateY(" + (-lift).toFixed(1) + "px)";
  }

  let alignFrame = 0;
  function scheduleHeroAlign() {
    if (alignFrame) return;
    alignFrame = window.requestAnimationFrame(() => {
      alignFrame = 0;
      alignHeroVisual();
    });
  }

  /* ---------- Цифры 2027 за шаром: мерцание контура ---------- */

  const heroYear = document.querySelector('.hero__year');

  function syncYearMotion() {
    if (!heroYear || typeof heroYear.pauseAnimations !== 'function') return;
    if (motionQuery.matches) heroYear.pauseAnimations();
    else heroYear.unpauseAnimations();
  }

  syncYearMotion();
  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', syncYearMotion);
  } else if (typeof motionQuery.addListener === 'function') {
    motionQuery.addListener(syncYearMotion);
  }

  /* ---------- Запуск ---------- */

  TRACK = initTracking();

  const saved = loadState();
  drawn = saved.drawn;
  active = saved.active;

  createSnow();
  renderCard();
  renderHistory();
  renderControls();
  setupParallax();
  setupSound();

  alignHeroVisual();
  window.addEventListener('resize', scheduleHeroAlign);
  window.addEventListener('load', scheduleHeroAlign);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      alignHeroVisual();
      window.setTimeout(alignHeroVisual, 300);
    });
  }
  window.setTimeout(alignHeroVisual, 1250);

  button.addEventListener('click', handleShake);

  if (copyButton) {
    copyButton.addEventListener('click', handleCopy);
  }

  if (sendLink) {
    sendLink.addEventListener('click', handleSendLink);
  }
})();
