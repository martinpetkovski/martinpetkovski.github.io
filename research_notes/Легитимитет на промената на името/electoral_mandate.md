# The democratic mandate behind the change of the name of the Republic of Macedonia (1991, 2014–2019): who won, who held office, and what voters authorised

Scope: the 1991 founding votes (referendum, Constitution), the 2014 presidential election, the 11.12.2016 parliamentary election, the Government elected on 31.05.2017, the votes on Amendments XXXIII–XXXVI (19.10.2018 and 11.01.2019), the 2016 programmes, and the constitutional articles on the source and forms of power.

Builds on, and does not repeat: `research_notes/Законитост на промената на името/2016_elections_government_april27.md` (ODIHR 2016 seat results, mandate history, 27.04.2017, Government vote 31.05.2017) and `constitutional_amendments_vote.md` (amendment procedure, the 80-vote threshold, the constitutional law, the 8 MPs per China-CEE). The figures reused from there are marked "(from earlier notes)".

Naming: sources that use the post-2019 name are quoted with „[ново име]“. URLs are unchanged.

Method note (reproducibility). The Assembly's session documents were found with the site's own API (`POST https://www.sobranie.mk/Routing/MakePostRequest`):
- `{"methodName":"GetAllSittings",...}` gives sitting IDs: 61st session = `7f7078e4-84d7-4cf9-b00a-845fbc6b76a6`; 75th session = `fbac4851-92cd-4f54-81ef-5d3e3f49b0a0`.
- `{"methodName":"GetSittingDetails","SittingId":...,"LanguageId":1}` gives the document lists.
- The documents were downloaded through the public `/preview?...&method=GetDocumentContent` endpoint, which returns PDFs.

Their Cyrillic text uses Identity-H fonts that standard extractors (pdftotext, the WebFetch tool) return as blank. The text was therefore decoded with the ToUnicode maps embedded in each PDF, using a short script. The same was done for the 1991 stenographic notes and the SDSM programme. The quotes below are what the PDFs encode, including original typos (for example „ва“ for „на“ in the 1991 notes). Wayback snapshots were checked on 20.12.2026 with `archive.org/wayback/available`; "none found" means the API returned no snapshot.

---

## 1. Official results of the 11.12.2016 parliamentary election, and the electoral weight of the lists that formed the Government elected on 31.05.2017

### Takeaway
The VMRO-DPMNE-led coalition came first with 454,577 votes: 38.14% of votes cast, 25.47% of registered voters, 51 seats. The SDSM-led coalition got 436,981 votes (36.66%; 24.49% of registered; 49 seats). The Government was elected on 31.05.2017 with 62 votes, matching the 62 seats of SDSM (49), DUI (10) and the Alliance for Albanians (3). Those three lists received 558,898 votes: 46.89% of votes cast, 48.43% of valid votes, 31.32% of registered voters. Adding BESA, part of the 67 signatures for Zaev's mandate, gives 616,766 (51.75% of votes cast; 34.56% of registered).

### Cited Findings
- **ODIHR Annex I, "Final results"** (data "aggregated according to final results published on the SEC website"):
  - Registered voters 1,784,416; voters who voted 1,191,852 (66.79%); valid votes 1,153,984 (96.82%); invalid 37,870 (3.18%).
  - Lists, with votes, % of votes cast and seats:

    | List | Votes | % | Seats |
    |---|---|---|---|
    | Coalition led by VMRO-DPMNE | 454,577 | 38.14 | 51 |
    | Coalition led by SDSM | 436,981 | 36.66 | 49 |
    | Coalition DUI | 86,796 | 7.28 | 10 |
    | Movement BESA | 57,868 | 4.86 | 5 |
    | Coalition "Alliance for Albanians" | 35,121 | 2.95 | 3 |
    | DPA | 30,964 | 2.60 | 2 |
    | Coalition VMRO for Macedonia | 24,524 | 2.06 | 0 |
    | The Left (Levica) | 12,120 | 1.02 | 0 |
    | Coalition for Changes and Justice – Third Block (KPP) | 10,028 | 0.84 | 0 |
    | Liberal Party | 3,840 | 0.32 | 0 |
    | Party of Democratic Prosperity (PDP) | 1,143 | 0.10 | 0 |

  - The table's total is 1,153,962, 22 fewer than the official valid votes, as noted in the earlier notes. The three diaspora seats were not filled, so there are 120 seats.
  - Source: [OSCE/ODIHR Final Report, Early Parliamentary Elections 11 December 2016, Annex I, p. 29](https://www.osce.org/files/f/documents/8/b/302136.pdf) ([Wayback](http://web.archive.org/web/20240524193258/https://www.osce.org/files/f/documents/8/b/302136.pdf)). The layout of the PDF table is broken in text extraction, so seats were matched to lists in order. Each list's seats agree with the earlier notes and with the Assembly's own list of elected MPs (below).
- ODIHR's percentages are shares of **votes cast** (1,191,852): 454,577 / 1,191,852 = 38.14%. This is the base used for "% of votes cast" in this note. — computed from the same Annex.
- **Coalition composition:** "The VMRO-DPMNE-led coalition "For a Better Macedonia" included 25 parties, and the SDSM-led coalition "For Life" included 14. The other coalitions were the Alliance for Albanians (DPA - Reform Movement, Unity and NDR) … The six registered parties were DUI, DPA, BESA, Levica, Party for Democratic Prosperity and Liberal Party." — [ODIHR 2016, fn. 40](https://www.osce.org/files/f/documents/8/b/302136.pdf)
- **How the campaign framed identity (ODIHR):** "The VMRO-DPMNE-led coalition used nationalistic messages and accused the SDSM-led coalition of attempting to weaken the national identity, presenting the elections as a referendum on a unitary and sovereign state. In turn, the SDSM-led coalition accused the VMRO-DPMNE-led coalition of abusing state power and criminal activity." The main campaign messages "focused on the economy, youth emigration and job creation". "Topics related to inter-ethnic relations featured prominently in the campaign, including institutional relations between the ethnic Albanian and ethnic Macedonian communities and the official use of languages." — [ODIHR 2016, Campaign Environment and Executive Summary](https://www.osce.org/files/f/documents/8/b/302136.pdf). ODIHR's text does not mention the name dispute with Greece as a campaign theme; a search of the report text for "name" found it only in procedural contexts.
- **Elected MPs, by list (official Assembly page):**
  - VMRO-DPMNE coalition: entries 1–51.
  - DPA: 52–53.
  - DUI: 54–63.
  - SDSM coalition: 64–112.
  - "Alliance of Albanians" coalition: 113–115.
  - Movement BESA: 116–120.
  - Replaced MPs are marked with an asterisk, for example "TOMISLAV TUNTEV*" and "NIKOLA TODOROV*", whose replacement was "NEVENKA STAMENKOVSKA-STOJKOVSKI".
  - Source: [Assembly, "Results from the Elections for Members in the Assembly of the Republic of Macedonia Held on 11 December 2016"](https://sobranie.mk/election-results-2016.nspx) (Wayback lookup timed out; none confirmed)
- **Government election, 31.05.2017** (stenographic notes, 1st continuation of the 2nd session):
  - Absent by notice: „Пратениците: Дафина Стојаноска, Васил Пишев, Ане Лашкоска, Борис Змејковски, Фадил Зендели и Мендух Тачи ме известија дека се спречени да присуствуваат на седницата.“
  - Result: „Вкупно гласаа 111 пратеници. За гласаа 62 пратеници. Воздржани 5 пратеници. Против гласаа 44 пратеници. Констатирам дека Собранието избра Влада на Република Македонија. За претседател на Владата на Република Македонија е избран Зоран Заев.“
  - Source: [sobranie.mk preview of the 31.05.2017 notes](https://www.sobranie.mk/preview?id=9bc28e66-8b3f-4a2c-94bf-fb46a68916d1&url=https://sp.sobranie.mk/sittings/638252783444597450/Documents/52430f4f-bb11-4ebb-9c23-bf9c816b8c32.doc&method=GetDocumentContent) (vote figures also in the earlier notes)
- **Mandate support:** on 27.02.2017 Zaev presented 67 signatures, SDSM's 49 plus 18 from DUI, BESA and the Alliance for Albanians. — (from earlier notes) [RFE/RL, 27.02.2017](https://www.rferl.org/a/macedonia-social-democrat-zaev-submits-coalition-deal-albanian-parties/28336938.html) ([Wayback](http://web.archive.org/web/20260417065750/https://www.rferl.org/a/macedonia-social-democrat-zaev-submits-coalition-deal-albanian-parties/28336938.html))
- **UNVERIFIED (search snippets only, articles not opened):**
  - The 62 votes "came from SDSM plus ... DUI and the Alliance for Albanians". Arben Taravari (health) and Suhejl Fazliu (local self-government) were "nominated by the Alliance for Albanians".
  - BESA "decided not to join the new government and not to vote for it". Another snippet conflicts: "BESA … will support the government with its 5 votes".
  - Snippet sources: bne IntelliNews, "Macedonian parliament endorses new Social Democrat-led government" (HTTP 403); RFE/RL via globalsecurity.org (HTTP 403). [Al Jazeera, 01.06.2017](https://www.aljazeera.com/news/2017/6/1/macedonia-zaev-wins-confidence-vote-to-form-goverment) was opened. It confirms only "62 out of 120 MPs" and "a coalition with parties representing the country's ethnic Albanians" and does not name the partners.

### Inferences
- **Arithmetic (computed from ODIHR Annex I):**

  | Group | 2016 votes | % of votes cast (1,191,852) | % of valid (1,153,984) | % of registered (1,784,416) | Seats |
  |---|---|---|---|---|---|
  | SDSM coalition alone | 436,981 | 36.66 | 37.87 | 24.49 | 49 |
  | VMRO-DPMNE coalition alone | 454,577 | 38.14 | 39.39 | 25.47 | 51 |
  | SDSM + DUI + AA (62 seats = 62 votes for the Government) | 558,898 | 46.89 | 48.43 | 31.32 | 62 |
  | SDSM + DUI + BESA + AA (67 signatures) | 616,766 | 51.75 | 53.45 | 34.56 | 67 |

- The match between 62 votes and 49+10+3 seats is arithmetic. No roll call exists: the vote was by show of hands, with only totals recorded. Six MPs were absent, including one BESA and one DPA MP, so the composition of the 62 is inferred, not documented.
- No list received a majority of votes cast or of valid votes. The largest list was VMRO-DPMNE's, by 17,596 votes. The Government's lists together had fewer than half the votes cast (46.89%) but a majority of seats (62/120 = 51.67%).
- This concerns legitimacy, not legality. The earlier notes classified the Government's election as lawful under Art. 90(3), which requires "мнозинство гласови од вкупниот број пратеници".

### Gaps
- I did not open the SEC's own results archive (sec.mk). The figures rest on ODIHR's aggregation of SEC data, as in the earlier notes.
- No opened source states which party each minister represented, or how BESA voted on 31.05.2017.

---

## 2. Who voted for the constitutional amendments on 19.10.2018 and 11.01.2019, and what was the 2016 vote of their lists?

### Takeaway
- **19.10.2018 (decision to start the amendment procedure):** the Assembly's own stenographic notes record a **roll call** requested by VMRO-DPMNE: 80 for, 39 against, 1 absent. The 80 were all 69 MPs then holding seats from the SDSM-coalition, DUI, BESA, Alliance for Albanians and DPA lists, plus **11 of the 51 MPs elected on the VMRO-DPMNE coalition list**. The 11 are the 8 later expelled (confirmed by name), plus Amdi Bajram, Jusuf Hasani and Čedomir Sazdovski. All 39 "against" and the 1 absent were VMRO-DPMNE-list MPs.
- **11.01.2019 (final adoption):** every amendment, the proclamation decision, the constitutional law and its proclamation passed **81–0–0**. There was no roll call. 38 VMRO-DPMNE-list MPs were absent by notice, and a newspaper reports that VMRO-DPMNE MP Pančo Minov voted for.
- **Electoral weight:** the five lists whose entire contingents voted for had **647,730 votes in 2016**: 54.35% of votes cast, 56.13% of valid votes, **36.30% of registered voters**.

### Cited Findings
- **19.10.2018, electronic vote.** The chair was Talat Xhaferi; the 3rd continuation of the 61st session began at 22:18.
  - Danev's request: VMRO-DPMNE coordinator Dragan Danev asked, „повикувајќи се на член 97“, that the vote be held „со поименично изјаснување на сите пратеници“.
  - Electronic result: „Вкупно гласаа 80 пратеници. За гласаа 80, воздржани нема, против нема. Констатирам дека Собранието ја донесе Одлуката за пристапување кон измена на Уставот на Република Македонија.“
  - Danev then cited Rules Art. 97(2), under which a roll call may be held when the proposal „добил до пет гласа повеќе или помалку од … потребниот број гласови“.
  - Xhaferi: „потребни се 80 гласа и ако веќе сакате поединечно, Деловник е тој, нема никаков проблем.“
  - Source: [Stenographic notes, 3rd continuation of the 61st session, 19.10.2018 (sobranie.mk preview)](https://www.sobranie.mk/preview?id=cf58ed0e-e1be-4961-a2b1-d90935aae0ad&url=https://sp.sobranie.mk/sittings/638252824311715843/Documents/7ec03091-69c6-4105-b361-91cdf1b152af.doc&method=GetDocumentContent); [sitting page](https://www.sobranie.mk/detali-na-sednica.nspx?sittingId=7f7078e4-84d7-4cf9-b00a-845fbc6b76a6) (no Wayback found for either)
- **19.10.2018, roll call** read by Secretary-General Cvetanka Ivanova, in the order and spelling of the record:
  - **„За“ (80):** Владанка Авировиќ; Џеват Адеми; Емилија Александрова; Ејуп Алими; Љубен Арнаудов; Сашко Атанасов; Костадин Ацевски; Али Ахмети; Амди Бајрам; Далибор Богдановски; Теута Биљали; Павле Богоевски; Сашо Василевски; Диме Велковски; Африм Гаши; Артан Груби; Милева Ѓеоргиева; Мирсада Емини Асани; Фадил Зендели; Мухамед Зекири; Енес Ибрахим; Самка Ибраимовски; Панче Иванов; Реџаил Исмаили; Нола Исмајловска Старова; Мирослав Јовановиќ; Снежана Калеска Ванечева; Алија Камберовски; Елизабета Канческа Милевска; Неџбедин Каремани; Ѓулумсер Касами; Александар Кирацовски; Бетиане Китев; Тања Ковачева; Костадин Костадинов; Сашко Костов; Никица Корубин; Катерина Кузмановска; Татјана Лалчевска; Жаклина Лазаревска; Мери Лазарова; Хари Локвенец; Бранко Маноиловски; Весел Мемеди; Реџаил Мемеди; Горан Милевски; Соња Мираковска; Горан Мисовски; Јован Митревски; Маја Морачанин; Крсто Мукоски; Агим Муртезанов; Ферид Мухиќ; Јулијана Николова; Илија Николовски; Лилјана Поповска; Татјана Прентовиќ; Бети Рабаџиевска Наумовска; Зекир Рамчиловиќ; Сурија Рашити; Чедомир Саздовски; Зијадин Села; Анета Симеска Димоска; Кети Смилеска; Ирена Стефоска; Мира Стојчевска; Мерал Узеири Ферати; Лидија Тасевска; Ристе Ташев; Мендух Тачи; Фросина Ташевска Ременски; Благојче Трпевски; Томислав Тунтев; Ивана Туфегџиќ; Шпреса Хадри; Јусуф Хасани; Талат Џафери; Агим Шаќири; Јагода Шахпаска; Славица Шуманска.
  - **„Против“ (39):** Трајко Вељаноски; Никола Груевски; Весна Дамчевска; Драган Данев; Благоја Деспотовски; Емил Димитриев; Трајче Димков; Илија Димовски; Љупчо Димовски; Зоран Георгиевски; Владимир Ѓорчев; Лилјана Затуроска; Борис Змејковски; Иван Иванов; Зоран Илиоски; Крсто Јовановски; Дафина Јовановска Стојановска; Лилјана Кузмановска; Благица Ласовска; Ане Лашкоска; Магдалена Манскова; Горан Манојловски; Ванковер Манчев; Стојан Миланов; Антонијо Милошоски; Панчо Минов; Слаѓана Митовска; Никола Мицевски; Весна Пемова; Жаклина Пешевска; Васил Пишев; Даниела Рангелова; Невенка Стаменковска; Димитар Стевананџија; Иван Стоиљковиќ; Јохан Тарчуловски; Нада Ципушева; Драган Цуклев; Павлинче Честојнова.
  - **„Отсутен“ (1):** Никола Попоски.
  - Closing: „Талат Џафери: … избројаните гласови поединечно се потврдува претходното гласање 80 пратеници за, 39 против. Констатирам дека Собранието ја донесе Одлуката за пристапување кон измена на Уставот на Република Македонија, со 80 гласа за колку што било потребно со кворум со двотретинско мнозинство.“ The session ended at 22:36.
  - Source: [same stenographic notes, pp. 61-03/1 to 61-03/4](https://www.sobranie.mk/preview?id=cf58ed0e-e1be-4961-a2b1-d90935aae0ad&url=https://sp.sobranie.mk/sittings/638252824311715843/Documents/7ec03091-69c6-4105-b361-91cdf1b152af.doc&method=GetDocumentContent)
- **The 11 "for" votes from the VMRO-DPMNE coalition list**, with their positions in the Assembly's list of MPs elected on that list:
  - The 8 named by China-CEE (earlier notes) and later expelled: ELIZABETA KANCHESKA-MILEVSKA (2), VLADANKA AVIROVIK (14), ZEKIR RAMCILOVIK (24), EMILIJA ALEKSANDROVA (27), LJUBEN ARNAUDOV (42), NOLA ISMAJLOSKA STAROVA (44), KRSTO MUKOSKI (45), SASO VASILEVSKI (46).
  - Three more MPs elected on the same list: CHEDOMIR SAZDOVSKI (8), AMDI BAJRAM (13), JUSUF HASANI (49).
  - Sources: [Assembly, 2016 results page](https://sobranie.mk/election-results-2016.nspx), checked against the [19.10.2018 roll call](https://www.sobranie.mk/preview?id=cf58ed0e-e1be-4961-a2b1-d90935aae0ad&url=https://sp.sobranie.mk/sittings/638252824311715843/Documents/7ec03091-69c6-4105-b361-91cdf1b152af.doc&method=GetDocumentContent).
  - The 8 were expelled from VMRO-DPMNE and formed their own group: (from earlier notes) [China-CEE](https://china-cee.eu/wp-content/uploads/2018/11/2018p1145%ef%bc%882%ef%bc%89Macedonia.pdf). China-CEE's "72 MPs of the ruling coalition" + 8 = 80 matches the roll call only if the 72 include Sazdovski, Bajram and Hasani. That is an inference: their party affiliations were not verified.
- **11.01.2019, 1st continuation of the 75th session** (chair Xhaferi, start 17:48, end 19:00):
  - **Absences:** the session opened with 38 MPs notified as absent, all elected on the VMRO-DPMNE list (Милошоски, Лашкоска, Деспотовски, Ласовска, Змејковски, Пемова, Пишев, Ѓорчев, Манчев, Дамчевска Илиевска, Манојловски, Стевананџија, Цуклев, Данев, Рангелова, Јовановска Стојаноска, Димитриев, Пешевска, Ѓоргиевски, И. Димовски, Иван Иванов, Стоилковиќ, Тарчуловски, К. Јовановски, Л. Кузмановска, Затуроска, Љ. Димовски, Манаскова, Мицевски, Попоски, Стаменковска, Ципушева, Честојнова, Митовска, Миланов, Вељаноски, Димков, Илиоски): „… ме известија дека се спречени да присуствуваат на седницата.“
  - **Final votes:** XXXIII: „Вкупно гласаа 81 пратеник. Сите 81 гласаа за, воздржани нема, против нема.“ XXXV, XXXVI, the proclamation decision, the constitutional law and its proclamation decision were each 81–0–0.
  - **Amendment XXXIV (Preamble):** „Во салата има присутно 81 пратеник. Имајќи предвид дека инструментот покажува 80 гласања. Значи вкупно гласаа 81 пратеник, сите 81 за, воздржани нема, против нема.“ The separate vote of non-majority-community MPs was: „Вкупно гласаа 31 пратеник, од вкупно 32 пратеници кои што припаѓаат на заедниците кои не се мнозинство во Република Македонија. … сите гласаа за“.
  - **Stage of fixing the proposals:** XXXIV was fixed with 79 votes, XXXV with 80 and XXXVI with 81 (simple majority required).
  - **Zaev on the amendment texts:** the final texts incorporated proposals from, among others, „новата пратеничка група од осумте пратеници од ВМРО-ДПМНЕ и коалицијата“ and „пратеникот Панчо Минов“.
  - Source: [Stenographic notes, 1st continuation of the 75th session, 11.01.2019 (sobranie.mk preview)](https://www.sobranie.mk/preview?id=be5d2742-9638-4381-a4c6-627d7f7ff547&url=https://sp.sobranie.mk/sittings/638252783704445694/Documents/ed27a4a6-c4e0-4173-b208-b76be030bb63.doc&method=GetDocumentContent); [sitting page](https://www.sobranie.mk/detali-na-sednica.nspx?sittingId=fbac4851-92cd-4f54-81ef-5d3e3f49b0a0) (no Wayback found)
- **Minutes of the 75th session (09 and 11.01.2019):**
  - Tuntev's resignation: „пратеникот Томислав Тунтев поднесе оставка на функцијата пратеник … на 8 јануари 2019 година“ (SDSM list). Item 1 verified the mandate of „пратеникот Рубин Земон“.
  - Constitutional law: „вкупно гласаа 81 пратеник. 81 пратеник гласаа "за", а "против" и "воздржано" не гласаше никој.“
  - Signed by Secretary-General Cvetanka Ivanova and Speaker Talat Xhaferi.
  - Source: [Записник од 75-та седница (sobranie.mk preview)](https://www.sobranie.mk/preview?id=c2fb3d5a-7275-43d2-94a4-fe129a98b6ad&url=https://sp.sobranie.mk/sittings/638252783704445694/Documents/955dfbac-0189-456b-8d92-a746850f492e.docx&method=GetDocumentContent)
- **Minov:** „With 81 votes in favour, the Macedonian Parliament adopted the amendments to four articles of the Constitution“. "VMRO-DPMNE MP Panco Minov also voted 'in favour'." "All other lawmakers of VMRO-DPMNE and the coalition did not attend the session and respected the party's position." — [Nezavisen, 11.01.2019](https://nezavisen.mk/parliament-adopts-the-prespa-agreement-with-81-votes/) (no Wayback found). Pančo Minov was elected on the VMRO-DPMNE list (entry 32) and voted „Против“ on 19.10.2018. — [Assembly results page](https://sobranie.mk/election-results-2016.nspx); [19.10.2018 roll call](https://www.sobranie.mk/preview?id=cf58ed0e-e1be-4961-a2b1-d90935aae0ad&url=https://sp.sobranie.mk/sittings/638252824311715843/Documents/7ec03091-69c6-4105-b361-91cdf1b152af.doc&method=GetDocumentContent)

### Inferences
- **Proof that the 80 = 69 + 11.**
  - The VMRO-DPMNE list held 51 seats: 39 „против“ + 1 absent + 11 „за“ = 51. Every name in the „против“ and „отсутен“ lists appears on that list; Stamenkovska replaced Nikola Todorov.
  - So 80 − 11 = 69 „за“ votes came from the 69 seats of the other five lists (49 + 10 + 5 + 3 + 2 = 69), meaning every MP then holding a seat from those lists voted for.
- **Composition of the 81 on 11.01.2019 (inference, no roll call).**
  - 69 seats from the five lists (Zemon replacing Tuntev) + the 11 VMRO-list MPs of 19.10.2018 + Minov = 81. This matches the count.
  - The record also matches the VMRO-list seats: 38 absent by notice + 12 voting for = 50; the 51st seat is Gruevski's, whose status on that date was not checked (see Gaps).
- **Combined 2016 vote of the lists whose MPs voted for. Method and results:**
  - **Method A (defensible).** Count only lists whose entire contingent voted for: SDSM coalition 436,981 + DUI 86,796 + BESA 57,868 + AA 35,121 + DPA 30,964 = **647,730**. That is 54.35% of votes cast, 56.13% of valid votes and **36.30% of registered voters**. These lists held 69 seats (57.5%); the vote passed with 80 (66.67%) only because of 11 MPs elected on the list that campaigned against.
  - **Method B (illustrative upper bound, contestable).** Attribute to the VMRO-DPMNE list's dissenters a seat-proportional share of that list's votes:
    - 19.10.2018: 11/51 × 454,577 = 98,046. Total 745,776 = 62.57% of votes cast, 64.63% of valid, 41.79% of registered.
    - 11.01.2019: 12/51 × 454,577 = 106,959. Total 754,689 = 63.32% of cast, 65.40% of valid, 42.29% of registered.
    - This credits votes cast for a list whose campaign opposed weakening "the national identity" (ODIHR) to MPs who broke with it. The report should present it only as a ceiling, not as votes that authorised the change.
  - **Method C (the opposing list).** The VMRO-DPMNE list had 454,577 votes (38.14% of cast; 25.47% of registered); 40 of its 51 MPs did not vote for on 19.10.2018.
- In every method, the lists whose MPs voted for had the support of well under half of registered voters. That is a statement about electoral weight, not about legality: Art. 131 counts MPs, not votes.

### Gaps
- No electronic per-MP voting record for 11.01.2019 is published: the API's "Votings" list is empty for both sessions. The composition of the 81 is inferred.
- Gruevski's mandate status and any replacement on 11.01.2019 were not checked.
- The party affiliations (as opposed to list) of Sazdovski, Bajram and Hasani were not verified in an opened source.
- The 19.10.2018 minutes (записник 61) were downloaded but not used; the stenographic notes are the fuller record.

---

## 3. Did the 2016 programmes of SDSM, DUI, BESA or the Alliance for Albanians propose changing the constitutional name, or amending the Constitution to settle the name dispute?

### Takeaway
**SDSM: no.** Its programme „План за живот во Македонија“ (Изборна програма 2016, with a foreword signed by Zoran Zaev) is archived as published on 10.12.2016, the day before the election. It promised to work to overcome „наметнатиот спор од страна на Грција“ but „нема да прифати никаков разговор за идентитетски прашања“. It committed that for possible solutions „остануваме на определбата за референдумско изјаснување на граѓаните“, and that SDSM „никогаш нема да дозволи суштинска промена на националниот, јазичниот и културниот идентитет на македонскиот народ“. The constitutional changes it does propose concern other matters (fewer MPs, the Judicial Council, detention); none concerns the name. **DUI, BESA, Alliance for Albanians:** I could not find their 2016 programme texts.

### Cited Findings
- **SDSM programme, foreign policy chapter („ОДНОСИ СО СОСЕДИТЕ“), printed p. 172**, verbatim:
  - „Поаѓајќи од Уставот на Република Македонија, за прашањата од највисок државен и национален интерес, идната влада на СДСМ активно ќе гради консензус на сите релевантни чинители во државата. Таа реално ќе се ангажира за надминување на наметнатиот спор од страна на Грција, но нема да прифати никаков разговор за идентитетски прашања. За можните решенија остануваме на определбата за референдумско изјаснување на граѓаните.“
  - „СДСМ никогаш нема да дозволи суштинска промена на националниот, јазичниот и културниот идентитет на македонскиот народ, како и на кој било граѓанин на Република Македонија, независно од националната, верската и етничкатата припадност.“
  - „Владата, предводена од СДСМ, нема да дозволи на меѓународен план, на кој било граѓанин на Република Македонија да му се оспорува неговата етничка, културна, јазична, религиозна, полова или друга определба.“
  - It cites as an SDSM-era achievement: „Во 2004 година, Република Македонија беше признаена под уставното име“.
  - Sources:
    - Pre-election original: [zazivot.mk PDF, Wayback capture of 10.12.2016](http://web.archive.org/web/20161210201604/http://zazivot.mk/wp-content/uploads/2016/11/Plan_za_zivot_vo_Makedonija.pdf). I downloaded this capture and found the same passages.
    - Current copy: [sdsm.org.mk](https://sdsm.org.mk/wp-content/uploads/2020/06/Plan-za-zivot-vo-Makedonija.pdf) ([Wayback](http://web.archive.org/web/20250627023303/https://sdsm.org.mk/wp-content/uploads/2020/06/Plan-za-zivot-vo-Makedonija.pdf)). Both have 264 pages.
- **Foreword:** a letter to voters signed „Со почит, Зоран Заев“: „Имаме план кој е остварлив и можеме заедно и да го реализираме.“ — [same PDF, p. 2](http://web.archive.org/web/20161210201604/http://zazivot.mk/wp-content/uploads/2016/11/Plan_za_zivot_vo_Makedonija.pdf)
- **Other constitutional changes the programme does propose:**
  - „Ќе се залагаме за уставни промени со кои ќе се намали бројот на пратеници“
  - „ќе покренеме иницијатива за уставни измени за исклучување на министерот за правда од Судскиот совет“
  - „Ќе иницираме уставни измени и ќе побараме поддршка за уставно ограничување на траењето на притворот“
  - A text search of the whole document for „Грција“, „спорот“, „името“ and „уставн“ found no proposal to change the constitutional name or to amend the Constitution over the dispute. — [same PDF](http://web.archive.org/web/20161210201604/http://zazivot.mk/wp-content/uploads/2016/11/Plan_za_zivot_vo_Makedonija.pdf)
- **The summary of measures at the end of the programme** („НАДВОРЕШНА ПОЛИТИКА, ЧЛЕНСТВО ВО ЕУ“) lists EU accession and the „заштита на интересите на граѓаните надвор од РМ и на македонскиот идентитет“. It does not mention the name dispute. — [same PDF](http://web.archive.org/web/20161210201604/http://zazivot.mk/wp-content/uploads/2016/11/Plan_za_zivot_vo_Makedonija.pdf)
- **DUI, BESA, Alliance for Albanians: UNVERIFIED snippets only.**
  - DUI leader Ali Ahmeti, in a Kathimerini interview of unclear date, reportedly called settling the name dispute and NATO entry under the provisional reference the coalition's priorities (search snippet, not opened).
  - A Telegrafi item on the three parties' positions on "the identity of the state" (HTTP 402, not opened, undated) reportedly says BESA rejected any discussion of the Macedonian language and identity in the talks.

### Inferences
- On the documentary record, the leading party of the governing majority went to the 11.12.2016 election promising: no talks on identity; any solution to be decided by referendum; no substantive change to Macedonian national, linguistic or cultural identity. It did not ask voters for a mandate to change the constitutional name.
- The 2018 referendum was held as a consultative referendum. Whether the Prespa change touches „идентитетски прашања“ is a matter of interpretation; the report should quote the programme and let the reader judge.
- Whether the 2016 referendum commitment meant a binding referendum (Art. 73) is not specified in the programme text.

### Gaps
- The 2016 programmes of DUI, BESA and the Alliance for Albanians were not found online. Albanian- and Macedonian-language searches gave no programme text. Archived party websites (bdi.mk, levizjabesa.org, aleanca) were not checked for lack of budget.
- The "Tirana platform" of January 2017 (post-election) was not examined.

---

## 4. Before 11.12.2016, did SDSM leaders publicly promise anything about the constitutional name?

### Takeaway
The only verbatim pre-election SDSM commitment found in an opened source is the programme passage above, from a document published under Zaev's signature and archived on 10.12.2016. I found no other dated pre-election statement by SDSM leaders in an opened source.

### Cited Findings
- SDSM programme 2016, p. 172: „… нема да прифати никаков разговор за идентитетски прашања. За можните решенија остануваме на определбата за референдумско изјаснување на граѓаните.“ — [Wayback 10.12.2016](http://web.archive.org/web/20161210201604/http://zazivot.mk/wp-content/uploads/2016/11/Plan_za_zivot_vo_Makedonija.pdf)
- **UNVERIFIED (search snippets, not opened):**
  - A Reuters report, date unknown (probably October 2018), quotes Zaev: "None of the parties discussed the name change in their election campaigns (in 2016)". I could not open it: the Yahoo/Reuters URL returned 404.
  - A search snippet says that in April 2018 Zaev "told RFE/RL that any constitutional change would have to be decided by a referendum".

### Inferences
- If the Reuters quote is confirmed, it would be an admission by the Prime Minister that the 2016 mandate did not include the name change. It must not be used until verified.

### Gaps
- Pre-election interviews and debates of Zaev and other SDSM leaders (Sitel, Kanal 5, Telma, MIA archives, November–December 2016) were not found with a verbatim statement on the constitutional name.

---

## 5. The independence referendum of 08.09.1991 and the adoption of the Constitution on 17.11.1991

### Takeaway
According to an official Assembly publication, 95.09% of those who voted on 08.09.1991 voted for, which was **72.16% of all citizens with the right to vote**. The Assembly itself states that the referendum was **consultative**, and that the formal decision was its Declaration of 17.09.1991. A standard data handbook gives 1,495,807 registered voters, 75.72% turnout, and 1,079,308 "for" (96.46% of valid votes). The Assembly's own stenographic notes record that on 17.11.1991 **92 MPs** voted for the Constitution by show of hands, and **96** for the decision proclaiming it. The Assembly then had 120 MPs.

### Cited Findings
- **Assembly, „Историја на парламентаризмот во Македонија“** (Parliament Support Programme, August 2022; publisher line „СОБРАНИЕ НА РЕПУБЛИКА [ново име]“):
  - 08.09.1991: „Се одржува референдумот за изјаснување на граѓаните за сувереност и самостојност. На референдумот позитивно се изјаснуваат 95,09% од излезените граѓани, односно 72,16% од вкупниот број граѓани со право на глас. По тој повод, 8 Септември е прогласен за државен празник - Ден на независноста.“
  - 17.09.1991: „Собранието носи Декларацијата за потврдување на референдумските резултати за конституирање на Република Македонија како суверена и самостојна држава. … Оваа Декларација претставува формална одлука на Собранието за конституирање на суверена и самостојна држава, со оглед на фактот што референдумски изразената волја на граѓаните немаше одлучувачки, туку само консултативен карактер.“
  - 1990: „На изборите се избрани 120 пратеници на Собранието на Социјалистичка Република Македонија.“
  - The referendum question as quoted there ends: „… суверените држави на Југославија?“
  - Source: [sobranie.mk PDF](https://www.sobranie.mk/content/%D0%9F%D0%98%202023/%D0%98%D1%81%D1%82%D0%BE%D1%80%D0%B8%D1%98%D0%B0%20%D0%BD%D0%B0%20%D0%BF%D0%B0%D1%80%D0%BB%D0%B0%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%80%D0%B8%D0%B7%D0%B0%D0%BC.pdf) (no Wayback found)
- **Data handbook figures (secondary; table opened on Wikipedia):**
  - For 1,079,308 (96.46%); against 39,639 (3.54%); valid 1,118,947; invalid or blank 13,648; total 1,132,595; registered 1,495,807; turnout 75.72%.
  - Wikipedia's source: Nohlen & Stöver (2010), *Elections in Europe: A Data Handbook*, p. 1278.
  - Question in English: "Are you for a sovereign and independent state of Macedonia, with a right to enter into any future alliance with the sovereign states of Yugoslavia?"
  - Source: [Wikipedia, 1991 Macedonian independence referendum](https://en.wikipedia.org/wiki/1991_Macedonian_independence_referendum) ([Wayback](http://web.archive.org/web/20261118011018/https://en.wikipedia.org/wiki/1991_Macedonian_independence_referendum)). I did not open Nohlen & Stöver itself.
- **Constitution of 17.11.1991** (stenographic notes of the 26th session, chaired by Stojan Andov):
  - Agenda adopted with 98 for, none against or abstaining.
  - Majority required: „Според членот 442, став 2 од Уставот ва Република Македонија, Уставот е усвоен во Собранието, ако за него гласале најмалку две третини од сите пратеници во Собранието.“
  - Constitution: „Кој е за Предлогот на Уставот на Република Македонија, молам, да крене рака. (92 пратеници). За Предлогот на Уставот гласаа 92 пратеници. (Бурен аплауз). Констатирам дека Уставот ва Република Македонија е усвоен.“
  - Proclamation decision: „Кој е за Предлогот ва Одлуката, молам да крене рака. (96 пратеници).“
  - Constitutional law and its proclamation: 96 each.
  - Session end: „(26-та седницата ва Собранието на Република Македонија заврши во 22,15 часот).“
  - Source: [sobranie.mk, 26sed17noem91god.pdf](https://www.sobranie.mk/WBStorage/Files/26sed17noem91god.pdf) (no Wayback found)

### Inferences
- **Comparison 1991 vs 2016–2019.** In 1991, 72.16% of all registered voters endorsed sovereign independence; a separate vote under the 1974 Constitution then adopted the Constitution containing the name „Република Македонија“. In 2016 the lists whose MPs voted for the amendments had 36.30% of registered voters. In 2018 the Prespa referendum did not reach the 50% turnout threshold (covered by another researcher).
- **Counterpoint the report must state honestly.** By the Assembly's own account, the 1991 referendum was also only consultative. The binding acts were the Assembly's Declaration (17.09.1991) and its vote on the Constitution (17.11.1991). The legitimacy argument cannot rest on "consultative versus binding" alone. It can rest on the difference in outcome: 1991 had more than 70% of the whole electorate in favour; 2018 failed the turnout threshold.
- **"Adopted by 96" vs 92.** The figure "96" often cited for the Constitution is, in the official record, the vote on the proclamation decision and the constitutional law. The Constitution text itself received 92 of 120 (76.7%).

### Gaps
- The 1991 percentages differ by base:
  - The Assembly gives 95.09% of those who voted.
  - The handbook gives 96.46% of valid votes, or 95.30% of all ballots (1,079,308 / 1,132,595).
  - Both give 72.16% of registered voters (1,079,308 / 1,495,807 = 72.16%).
  - I did not find the 1991 referendum commission's official report or its Official Gazette publication.

---

## 6. Presidential election 2014, second round (27.04.2014)

### Takeaway
Gjorge Ivanov was re-elected with **534,910 votes, 55.28%** of votes cast. Turnout was **54.38%** (967,694 of 1,779,572 registered voters). His votes equal **30.06% of registered voters**.

### Cited Findings
- **ODIHR Annex, "Presidential Election Results"** (registered voters 1,779,572):
  - Round 1: Ivanov 449,442 (51.69%); Pendarovski 326,164 (37.51%); Halimi 38,966 (4.48%); Popovski 31,368 (3.61%); invalid 23,667; total 869,547 (48.86%).
  - Round 2: Ivanov 534,910 (55.28%); Pendarovski 398,077 (41.14%); invalid 34,707 (3.59%); total 967,694 (54.38%).
  - The text confirms: "The turnout for each round of the presidential election was 48 and 54 per cent, respectively. Mr. Ivanov won in the second round with 55 per cent of the vote to Mr. Pendarovski's 41 per cent."
  - Source: [OSCE/ODIHR Final Report, Presidential and Early Parliamentary Elections, 13 and 27 April 2014, Annex, p. 29 and section on results](https://www.osce.org/files/f/documents/0/1/121306.pdf) ([Wayback](http://web.archive.org/web/20241102235217/https://www.osce.org/files/f/documents/0/1/121306.pdf))
  - In the extracted Annex table, the round-2 figure 398,077 is aligned with Halimi. The narrative text confirms it is Pendarovski's.
- **Second-round rule:** "In the second round, the candidate who receives the most votes is elected, provided that there is a turnout of at least 40 per cent of registered voters." — [ODIHR 2014](https://www.osce.org/files/f/documents/0/1/121306.pdf)
- **Affiliation:** "The incumbent, President Gjorge Ivanov, who is affiliated with the VMRO-DPMNE, ran for a second term. He was challenged by Stevo Pendarovski, affiliated with the opposition SDSM". — [ODIHR 2014](https://www.osce.org/files/f/documents/0/1/121306.pdf)

### Inferences
- **Direct mandates compared** (votes as % of registered voters at the time):

  | Mandate | Votes | % of registered |
  |---|---|---|
  | Ivanov, 2014 second round | 534,910 | 30.06 |
  | SDSM list, 2016 | 436,981 | 24.49 |
  | SDSM + DUI + AA lists, 2016 | 558,898 | 31.32 |
  | Lists whose MPs voted for the amendments, 2016 | 647,730 | 36.30 |

  The President held the largest **individual** direct mandate in the state. Combined coalition list votes slightly exceed it. The report should not claim that Ivanov's mandate outweighed the combined 2016 governing lists in raw votes.

### Gaps
- I did not open the SEC's own 2014 results page.

---

## 7. Nikola Dimitrov, who signed the Prespa Agreement as Minister of Foreign Affairs

### Takeaway
Confirmed: the Assembly elected Dimitrov Minister of Foreign Affairs on **31.05.2017**, as part of the Government voted in with 62 votes. He is **not** among the 120 MPs elected on 11.12.2016 (official Assembly list). I could not verify whether he was a candidate on any 2016 list.

### Cited Findings
- „М-р Никола Димитров, за министер кој ќе раководи со Министерството за надворешни работи.“ This is listed among the ministers „избрани“ after „Вкупно гласаа 111 пратеници. За гласаа 62 пратеници.“ — [Stenographic notes, 31.05.2017](https://www.sobranie.mk/preview?id=9bc28e66-8b3f-4a2c-94bf-fb46a68916d1&url=https://sp.sobranie.mk/sittings/638252783444597450/Documents/52430f4f-bb11-4ebb-9c23-bf9c816b8c32.doc&method=GetDocumentContent)
- The Government was elected as one slate: a single vote on the Prime Minister and all ministers by show of hands. — [same notes](https://www.sobranie.mk/preview?id=9bc28e66-8b3f-4a2c-94bf-fb46a68916d1&url=https://sp.sobranie.mk/sittings/638252783444597450/Documents/52430f4f-bb11-4ebb-9c23-bf9c816b8c32.doc&method=GetDocumentContent)
- His name does not appear among the 120 MPs elected on any list (entries 1–120). — [Assembly, 2016 results page](https://sobranie.mk/election-results-2016.nspx)
- **Constitution, Art. 89(1):** „Владата ја сочинуваат претседател и министри. Претседателот и министрите не можат да бидат пратеници во Собранието.“ Ministers need not be elected MPs; the post is incompatible with a seat. — [WIPO Lex, Macedonian text](https://www.wipo.int/wipolex/zh/text/437774) (no Wayback found)
- **Constitution, Art. 119:** „Меѓународните договори во името на Република Македонија ги склучува претседателот на Република Македонија. Меѓународни договори може да склучува и Владата на Република Македонија кога тоа е определено со закон.“ — [WIPO Lex](https://www.wipo.int/wipolex/zh/text/437774). The earlier notes record that the 2019 Constitutional Court initiators raised Arts. 118–119 because the Prespa Agreement "was signed by the foreign minister and not the President". The Court declined jurisdiction.
- **UNVERIFIED (search snippet):** Wikipedia says Dimitrov served as Foreign Minister "from 31 May 2017 to 30 August 2020" and was "Elected Member of the Assembly" in 2020. Before 2017 he was a career diplomat (Deputy Foreign Minister 2000; ambassador to the US and the Netherlands).

### Inferences
- Dimitrov's office came from the Assembly's 62-vote election of the Government, not from a direct popular vote. The Constitution provides exactly that for ministers (Arts. 89–90), and reserves the conclusion of treaties „во името на Република Македонија“ to the President, with the Government able to conclude treaties „кога тоа е определено со закон“.
- Compare: President Ivanov, who under Art. 79 „ја претставува Републиката“, held a direct mandate of 534,910 votes in 2014 (section 6).

### Gaps
- The 2016 candidate lists (all candidates, not only the elected) were not found online in this session, so whether Dimitrov stood as a candidate on any list is **unverified**. Elected status (no) is verified.
- Which law, if any, the Government relied on to have the foreign minister sign the Prespa Agreement under Art. 119(2) was not examined here.

---

## 8. Constitution: verbatim text of Arts. 2, 79, 80 and 90–91 (and related Arts. 1, 73, 81)

### Takeaway
Art. 2 places sovereignty in the citizens and lists three forms of exercising power: elected representatives, referendum, and other forms of direct expression. Art. 79 makes the President the one who „ја претставува Републиката“. Art. 80 provides for his election in general, direct, secret elections. **Correction to the brief:** the Assembly's election of the Government is in **Art. 90(3)**; Art. 91 lists the Government's powers.

### Cited Findings
All from the Macedonian text of the Constitution (pre-2019 wording) on [WIPO Lex](https://www.wipo.int/wipolex/zh/text/437774). The official Assembly PDF is [UstavSRSM.pdf](https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf) ([Wayback](http://web.archive.org/web/20261211003620/https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf)); its Cyrillic did not extract with pdftotext, but the earlier notes quoted Art. 90 from it with identical wording.
- **Art. 1:** „Република Македонија е суверена, самостојна, демократска и социјална држава. Суверенитетот на Република Македонија е неделив, неотуѓив и непренослив.“
- **Art. 2:** „Во Република Македонија суверенитетот произлегува од граѓаните и им припаѓа на граѓаните. Граѓаните на Република Македонија власта ја остваруваат преку демократски избрани претставници, по пат на референдум и други облици на непосредно изјаснување.“
- **Art. 73:** „Собранието одлучува за распишување на референдум за одделни прашања од својата надлежност со мнозинство гласови од вкупниот број пратеници. Одлуката на референдумот е усвоена, ако за неа гласало мнозинството од избирачите кои гласале, доколку гласале повеќе од половината од вкупниот број избирачи. Собранието е должно да распише референдум кога предлог ќе поднесат најмалку 150.000 избирачи. Одлуката донесена на референдумот е задолжителна.“
- **Art. 79:** „Претседателот на Република Македонија ја претставува Републиката. Претседателот на Републиката е врховен командант на вооружените сили на Македонија. Претседателот на Републиката своите права и должности ги врши врз основа и во рамките на Уставот и законите.“
- **Art. 80:** „Претседателот на Републиката се избира на општи и непосредни избори, со тајно гласање, за време од пет години. За претседател на Републиката исто лице може да биде избрано најмногу два пати. Претседателот на Републиката мора да биде државјанин на Република Македонија. …“ (the rest concerns age and residence).
- **Art. 81(2)–(3), first round:** „За претседател на Републиката е избран кандидатот кој добил мнозинство гласови од вкупниот број избирачи.“ The second-round turnout requirement was 40% in 2014 per ODIHR (section 6). The WIPO page shows the original "more than half" wording, so the amended text should be cited from the amendment if needed.
- **Art. 88:** „Владата на Република Македонија е носител на извршната власт. …“
- **Art. 90:** „Претседателот на Република Македонија е должен во рок од десет дена од конституирањето на Собранието мандатот за состав на Владата да го довери на кандидат на партијата, односно партиите што имаат мнозинство во Собранието. Мандаторот во рок од 20 дена од денот на доверувањето на мандатот, на Собранието му поднесува програма и го предлага составот на Владата. Владата, на предлог на мандаторот и врз основа на програмата, ја избира Собранието со мнозинство гласови од вкупниот број пратеници.“
- **Art. 91 (opening):** „Владата на Република Македонија: - ја утврдува политиката на извршувањето на законите и другите прописи на Собранието и е одговорна за нивното извршување; - предлага закони, републички буџет и други прописи што ги донесува Собранието; … - одлучува за признавање на држави и влади; - воспоставува дипломатски и конзуларни односи со други држави; …“. It lists no power over the state's name.

### Inferences
- Art. 2 names the referendum as a form of exercising sovereignty alongside elected representatives. Art. 73 makes a referendum decision binding only if more than half of all registered voters take part. Read together, these are the textual anchor for the argument that a change to the state's name should rest on the direct expression of the citizens, which the 2018 referendum did not deliver. This is an interpretive argument. Art. 131 itself does not require a referendum for constitutional amendments, and the earlier notes show the Constitutional Court declined to review the amendments.

### Gaps
- The amended text of Art. 81 (Amendment XXXI, 2009) was not quoted from a primary source.
