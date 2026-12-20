# 2016 early elections, the 2017 government formation and the Assembly sitting of 27 April 2017: what happened and whether each step complied with the Constitution and the law

Scope: 11.12.2016 elections, constitutive session (30.12.2016 to 31.05.2017), the mandates (Gruevski, then Zaev), the 27.04.2017 Speaker election, the 31.05.2017 election of the Government, Constitutional Court initiatives, and court rulings up to December 2026 on the storming of the Assembly and the 2018 amnesty law.

Method note (for reproducibility): the Assembly's sitting records were read through the public API used by sobranie.mk itself: `POST https://www.sobranie.mk/Routing/MakePostRequest` with body `{"methodName":"GetSittingDetails","SittingId":"79cc8df6-3b28-4153-b206-a7ce79d4d8fb","LanguageId":1}` (sitting no. 1 of the 2016–2020 Assembly; public page: https://www.sobranie.mk/detali-na-sednica.nspx?sittingId=79cc8df6-3b28-4153-b206-a7ce79d4d8fb). The raw document links the API returns point to the host `sp.sobranie.mk`, which does not resolve on the public internet (NXDOMAIN on public DNS, checked 20.12.2026). The website itself opens the same documents through its `/preview?...&method=GetDocumentContent` endpoint, which returns them as PDF; those preview URLs are given below and were tested. No Wayback copies of the preview URLs were checked.

Naming: sources that use the post-2019 name are quoted with "[new name]".

---

## 1. Official results of the 11.12.2016 elections and the coalition talks; is it unlawful that VMRO-DPMNE won the most seats but did not form the government? (Article 90 and related rules)

### Takeaway
The VMRO-DPMNE-led coalition won 51 of 120 seats, SDSM's coalition 49, DUI 10, BESA 5, Alliance for Albanians 3 and DPA 2. The Constitution gives the mandate to whoever has a **majority in the Assembly** (61), not to the largest party. Gruevski got the first mandate within the constitutional deadline and could not form a majority in 20 days. Winning the most seats without forming a government is not unlawful.

### Cited Findings
- **Final results (votes / seats), from the SEC's final results as aggregated by ODIHR:** VMRO-DPMNE-led coalition 454,577 votes (38.14%), 51 seats; SDSM-led coalition 436,981 (36.66%), 49 seats; DUI coalition 86,796 (7.28%), 10 seats; BESA 57,868 (4.86%), 5 seats; Alliance for Albanians coalition 35,121 (2.95%), 3 seats; DPA 30,964 (2.60%), 2 seats; all other lists 0 seats. Registered voters 1,784,416; voted 1,191,852; valid 1,153,984; invalid 37,870. — [ODIHR Final Report, Early Parliamentary Elections 11 December 2016, Annex I](https://www.osce.org/files/f/documents/8/b/302136.pdf) ([Wayback](http://web.archive.org/web/20240524193258/https://www.osce.org/files/f/documents/8/b/302136.pdf))
- ODIHR noted two small inconsistencies in the SEC's final results: valid votes were 1,153,984, but the per-contestant sum was 1,153,962 (22 fewer), and turnout was 2 more than valid plus invalid. "The SEC could not explain these discrepancies." Neither changes any seat. — [ODIHR Final Report, p. 25](https://www.osce.org/files/f/documents/8/b/302136.pdf)
- **Re-run and appeals:** the Administrative Court heard five appeals, upheld three SEC decisions and overturned two. It ordered a repeat vote at polling station 2011 in Tearce (district 6) on 25.12.2016. That vote "did not affect the overall results". ODIHR notes it could have moved the VMRO-DPMNE/SDSM split from 51/49 to 50/50, given a district-6 margin of 306 votes and 714 registered voters at the station. The SEC handed over MP certificates on 28.12.2016. — [ODIHR Final Report, pp. 24–25](https://www.osce.org/files/f/documents/8/b/302136.pdf)
- ODIHR's overall assessment: election day "proceeded in an orderly manner"; electoral dispute resolution "did not fully provide for an effective legal redress". The post-election period had "harsh rhetoric, mainly on the part of the ruling party, whose leaders accused the SEC and a number of representatives of the resident diplomatic community of electoral interference". — [ODIHR Final Report, Executive Summary](https://www.osce.org/files/f/documents/8/b/302136.pdf)
- **Constitution, Article 90 (exact text):** „Претседателот на Република Македонија е должен во рок од десет дена од конституирањето на Собранието мандатот за состав на Владата да го довери на кандидат на партијата, односно партиите што имаат мнозинство во Собранието. Мандаторот во рок од 20 дена од денот на доверувањето на мандатот, на Собранието му поднесува програма и го предлага составот на Владата. Владата, на предлог на мандаторот и врз основа на програмата, ја избира Собранието со мнозинство гласови од вкупниот број пратеници.“ — [Constitution text as published by the Assembly (PDF)](https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf) ([Wayback](http://web.archive.org/web/20261211003620/https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf))
- **Constitution, Article 84, first indent:** „Претседателот на Република Македонија: - го определува мандатот за состав на Владата на Република Македонија;“ (wording as in the Assembly's PDF). — [same PDF](https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf)
- **Constitution, Article 63(1)–(2):** „Пратениците во Собранието се избираат за време од четири години. Мандатот на пратениците го верифицира Собранието. Мандатот почнува да тече од конститутивната седница на Собранието. Новоизбраното Собрание се состанува на конститутивна седница најдоцна 20 дена по одржаните избори. Конститутивната седница ја свикува претседателот на Собранието од претходниот состав. Доколку не се закаже конститутивна седница во предвидениот рок, пратениците сами се состануваат и го конституираат Собранието на дваесет и првиот ден од денот на завршувањето на изборите.“ — [same PDF](https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf)
- The constitutive session was held on **30.12.2016**, 19 days after the election. Under Деловник Art. 9(2), it was opened and chaired by the outgoing Speaker, Trajko Veljanoski, who had also been elected MP. Mandates of all 120 MPs were verified by 114 votes for, none against; the four MPs who were government members voted by raising hands. — [Stenographic notes, constitutive session 30.12.2016 (sobranie.mk preview)](https://www.sobranie.mk/preview?id=a0783f25-4752-4b4e-a816-e7bf03f67fe4&url=https://sp.sobranie.mk/sittings/638252873054200170/Documents/0fb42215-7a79-4e35-9e50-e5a3142ededf.doc&method=GetDocumentContent)
- **Mandate to Gruevski:** President Ivanov gave the mandate to Nikola Gruevski on 9 January 2017, with 20 days to form a government. — [bne IntelliNews, "VMRO-DPMNE leader gets mandate to form new Macedonian government"](https://www.intellinews.com/vmro-dpmne-leader-gets-mandate-to-form-new-macedonian-government-113391) ([Wayback, 10.01.2017](http://web.archive.org/web/20170110130013/http://www.intellinews.com/vmro-dpmne-leader-gets-mandate-to-form-new-macedonian-government-113391/))
- **Gruevski's failure:** VMRO-DPMNE "failed to reach a renewed coalition agreement with ethnic Albanians ... as a midnight deadline expired" (Reuters via VOA, 30.01.2017). — [VOA/Reuters, 30.01.2017](https://www.voanews.com/a/macedonia-social-democrats-seek-mandate/3699636.html) ([Wayback](http://web.archive.org/web/20250428161206/https://www.voanews.com/a/macedonia-social-democrats-seek-mandate/3699636.html)). The Assembly formally notified the President that no government had been formed. — [Novinite, "Gruevski Unable Form Govt, Macedonia Parliament Says"](https://www.novinite.com/articles/178634/Gruevski+Unable+Form+Govt%2C+Macedonia+Parliament+Says) (no Wayback copy found)
- **Zaev's majority:** on 27.02.2017 Zaev presented the President with signatures of 67 MPs: SDSM's 49 plus 18 from DUI, BESA and the Alliance for Albanians. — [RFE/RL, 27.02.2017](https://www.rferl.org/a/macedonia-social-democrat-zaev-submits-coalition-deal-albanian-parties/28336938.html) ([Wayback](http://web.archive.org/web/20260417065750/https://www.rferl.org/a/macedonia-social-democrat-zaev-submits-coalition-deal-albanian-parties/28336938.html)); [SeeNews](https://www.seenews.com/news/macedonias-sdsm-leader-secures-parliamentary-support-to-form-govt-report-559659) ([Wayback](http://web.archive.org/web/20170305100415/https://seenews.com/news/macedonias-sdsm-leader-secures-parliamentary-support-to-form-govt-report-559659))

### Inferences
- **Classification (c) lawful:** VMRO-DPMNE winning the most seats but not forming a government. Article 90 ties the mandate to "партиите што имаат мнозинство во Собранието", which is a majority, not a plurality. No constitutional or statutory text gives the largest list a right to govern. The largest party got the first mandate, and the 20-day period ran out without a majority.
- **Classification (c) lawful:** the timing of the first mandate. The Assembly was constituted (mandates verified) on 30.12.2016, and Gruevski's mandate came on 9.1.2017, the tenth day. This meets Art. 90 under the reading that "конституирање" means verification of mandates.
- **Classification (c) lawful:** the constitutive session date (30.12.2016). It falls within the 20 days required by Art. 63(1).
- The 51/49 split depended on a 306-vote margin in district 6, but the court-ordered Tearce re-run did not change it. No source found shows any authority finding the seat allocation unlawful.

### Gaps
- I did not open the SEC's own results page (sec.mk). The seat figures come from ODIHR's Annex, which says it is "aggregated according to final results published on the SEC website".
- I found no reliable primary source for the exact date Gruevski formally returned the mandate (29/30.01.2017 per press reports).
- The DUI–VMRO-DPMNE talks (demands on the language law and the Special Public Prosecutor) are known only from press snippets that I did not open in full.

---

## 2. President Ivanov's refusal (01.03.2017) and grant (17.05.2017) of the mandate to Zaev; the election of the Government (31.05.2017)

### Takeaway
On 1.3.2017 Ivanov refused the mandate to Zaev, whose 67 signatures showed a majority. He cited Art. 84, Art. 1 (sovereignty) and his oath, objected to a "platform of a foreign country", and also argued that the 10-day deadline in Art. 90 had passed. He gave Zaev the mandate on 17.5.2017 after a written pledge. The Government was elected on 31.5.2017 with 62 of 120 votes. The refusal is **legally contested**: no competent body ever ruled on it. The grant and the Government election are lawful on their face.

### Cited Findings
- **Ivanov's address of 1 March 2017** (official presidential archive site, English version):
  - "In accordance with Article 84 of the Constitution of the Republic of Macedonia, I will not give the mandate for constitution of the Government of the Republic of Macedonia ... to anyone who negotiates platforms of other countries that blackmail the Macedonian people".
  - "This platform endangers the sovereignty and independence of the state"; "The content of the platform goes beyond the Constitution and the Ohrid Framework Agreement".
  - He invoked Art. 1 ("Negotiating a platform of a foreign country means denying the sovereignty and independence") and his oath to "respect the Constitution and the laws".
  - On deadlines: "according to the legal experts, there is a problem with the deadlines"; "my decision to grant the mandate without observing the period of 10 days provided for in Article 90 may be challenged"; "I suggested sticking to the established practice since 1992".
  - He asked Zaev "to publicly and clearly reject and condemn this platform".
  - He also asserted that negotiating and accepting a foreign platform is an offence under the Criminal Code. This is his assertion; I found no prosecution or court finding.
  — [Address by the President, 1.3.2017](https://pretsedatel.gjorgeivanov.mk/en/media-centre/speeches/4353-obrakanje.html) (no Wayback copy found)
- RFE/RL reported the refusal as made "even though Zaev showed he had a parliamentary majority". Zaev called it "a coup". The EU's Mogherini, in Skopje on 2 March, urged a reversal. — [RFE/RL, 1.3.2017](https://www.rferl.org/a/macedonia-president-refuses-to-give-oppositioon-leader-mandate-government/28341718.html) ([Wayback](http://web.archive.org/web/20261022024001/https://www.rferl.org/a/macedonia-president-refuses-to-give-oppositioon-leader-mandate-government/28341718.html))
- **Constitution, Art. 87 (the only mechanism to establish a President's constitutional liability):** „Претседателот на Републиката е одговорен за кршење на Уставот и законите во вршењето на своите права и должности. Постапка за утврдување на одговорност на претседателот на Републиката покренува Собранието со двотретинско мнозинство гласови од вкупниот број пратеници. За одговорноста на претседателот одлучува Уставниот суд со двотретинско мнозинство гласови од вкупниот број судии.“ — [Constitution PDF](https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf). I found no source showing that such a procedure was ever started over the refusal.
- **Grant of mandate (17.05.2017):** Ivanov gave Zaev the mandate on 17 May after receiving a letter in which Zaev pledged to protect "the unity, sovereignty, territorial integrity, independence and multi-ethnicity" of the Republic of Macedonia. Ivanov then said "The obstacles to awarding a mandate have been removed." — [RFE/RL, 17.5.2017](https://www.rferl.org/a/macedonia-zaev-new-government-ivanov/28493086.html) ([Wayback](http://web.archive.org/web/20260921213627/https://www.rferl.org/a/macedonia-zaev-new-government-ivanov/28493086.html)); [bne IntelliNews](https://www.intellinews.com/macedonian-president-gives-mandate-to-social-democrat-leader-to-form-government-121679/) ([Wayback](http://web.archive.org/web/20180829083722/http://www.intellinews.com/macedonian-president-gives-mandate-to-social-democrat-leader-to-form-government-121679/))
- **Election of the Government, 31.05.2017** (first continuation of the 2nd session, chaired by Speaker Talat Xhaferi): "Вкупно гласаа 111 пратеници. За гласаа 62 пратеници. Воздржани 5 пратеници. Против гласаа 44 пратеници. Констатирам дека Собранието избра Влада на Република Македонија. За претседател на Владата на Република Македонија е избран Зоран Заев." The vote was public and on the composition as a whole. — [Stenographic notes, 1st continuation of the 2nd session, 31.05.2017 (sobranie.mk preview)](https://www.sobranie.mk/preview?id=9bc28e66-8b3f-4a2c-94bf-fb46a68916d1&url=https://sp.sobranie.mk/sittings/638252783444597450/Documents/52430f4f-bb11-4ebb-9c23-bf9c816b8c32.doc&method=GetDocumentContent)

### Inferences
- **Classification (b) legally contested:** Ivanov's refusal of 1.3.2017.
  - *Argument that it was unlawful:* Art. 90 says the President "е должен" to give the mandate to the candidate of the party or parties "што имаат мнозинство". Zaev documented 67 of 120. Art. 84 lets the President designate the mandate-holder but sets no substantive condition. Nothing in the text allows refusal on policy grounds such as a coalition "platform".
  - *Argument that it was lawful:* the Art. 90 duty is expressly tied to a 10-day window after constitution, which ended on 9.1.2017. The Constitution says nothing on what happens after a first mandate fails, so a second mandate rests on practice, not text. Ivanov also invoked his oath and Art. 1.
  - *Status:* no competent body ruled. Starting an Art. 87 procedure needs 80 votes, and the majority had 67. Criticism from the EU and US was political, not a legal finding. Ivanov's own later grant on 17.5.2017, still outside any 10-day window, undercuts the deadline argument, but that is an inference, not a finding.
- **Classification (c) lawful:** the condition of a written pledge. Art. 90 neither requires nor forbids such guarantees. Once the mandate was given to a candidate with a majority, the textual requirements of Art. 90 were met.
- **Classification (c) lawful on its face:** the Government election of 31.5.2017. 62 votes for meets Art. 90(3) ("мнозинство гласови од вкупниот број пратеници" = 61). The mandate (17.5) was followed by the election within 20 days (31.5). The opposition took part (44 against). Its validity could only be questioned derivatively, by arguing that the Speaker who convened and chaired the sitting was not validly elected (section 4). No court has held that.

### Gaps
- No Venice Commission opinion or Constitutional Court ruling on the President's mandate refusal was found.
- The peer-reviewed analysis „Постизборни уставни дилеми и формирањето на влада во Република Македонија“ (Marolov & Stojanovski, https://core.ac.uk/download/340056301.pdf) returned HTTP 403, so I could not read it.
- The Macedonian-language original of Ivanov's 1.3.2017 address and the text of Zaev's 17.5.2017 letter were not retrieved; only English versions and reports were.

---

## 3. The constitutive session (30.12.2016; continuations 27.03–27.04.2017 and 31.05.2017): who chaired, the opposition's filibuster, and the applicable Rules of Procedure

### Takeaway
Trajko Veljanoski chaired the constitutive session as the outgoing Speaker who had convened it (Деловник Art. 9(2)). SDSM contested this, arguing that by practice the oldest MP should chair. On 30.12.2016 the Assembly verified the mandates and then stalled on item 3, the Commission for elections and appointments, which must be elected before the Speaker (item 4). From the 1st continuation (27.03.2017) to the 20th (27.04.2017), VMRO-DPMNE MPs debated item 3 at length using speaking and reply rights. The Rules contained no closure mechanism to stop this.

### Cited Findings
- **Деловник на Собранието** („Службен весник на РМ“ бр. 91/2008, 119/2010, 23/2013), the version applicable in 2016–2017 (the Constitutional Court applies this version in U.бр.47/2017). — [Consolidated text, August 2013 (sobranie.mk PDF)](https://www.sobranie.mk/content/Delovnik%20na%20RM/DelovniknaSRMPrecistentekstAvgust13.pdf) ([Wayback](http://web.archive.org/web/20261201201256/https://www.sobranie.mk/content/Delovnik%20na%20RM/DelovniknaSRMPrecistentekstAvgust13.pdf))
  - Art. 9: „(1) Доколку првата седница на Собранието не ја свика претседателот на заминување, седницата се одржува на дваесет и првиот ден од завршувањето на изборите, во 10,00 часот, а ја свикува најстариот по години избран пратеник, ако и тој одбие да ја свика, тоа право преминува редоследно на наредниот по години избран пратеник, се до избраниот пратеник кој ќе се согласи да ја свика првата седница. (2) Пратеникот кој ја свикал првата седница, претседава со седницата на Собранието (во натамошниот текст: претседавач), додека новоизбраниот претседател или еден од потпретседателите не ја преземе должноста.“
  - Art. 10(1): „Претседавачот со првата седница назначува двајца од избраните пратеници кои по потреба го заменуваат во претседавањето со седницата.“
  - Art. 20(1): „Собранието на конститутивната седница, по предлог од најмалку десет пратеници, избира Комисија за прашања на изборите и именувањата.“
  - Art. 22(1): „Кандидат за претседател на Собранието може да предлага Комисијата за прашања на изборите и именувањата или најмалку 20 пратеници.“
  - Art. 24(1): „Со гласањето за избор на претседател на Собранието раководи претседавачот.“
  - Art. 26(1): „За претседател на Собранието е избран кандидатот кој добил мнозинство гласови од вкупниот број пратеници.“
  - Art. 80(2): „Претресот трае додека не се исцрпи листата на пратеници кои се пријавиле за збор. ...“
  - Art. 86(1): „Пратеникот во текот на претресот може да говори само еднаш во траење од 10 минути, ... координаторот на пратеничката група ... и предлагачот, можат да говорат повеќе пати но не повеќе од 15 минути вкупно.“
- **Constitution, Art. 67(1):** „Собранието од редот на пратениците избира претседател и еден или повеќе потпретседатели, со мнозинство гласови од вкупниот број пратеници.“ Art. 66: „Собранието е во постојано заседание. Собранието работи на седници. Седниците на Собранието ги свикува претседателот на Собранието. ...“ — [Constitution PDF](https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf). Neither article sets a deadline for electing the Speaker.
- **30.12.2016:** Veljanoski opened the session citing Constitution Art. 63(1) and Деловник Art. 9(2). Under Art. 10(1) he named **Стојан Миланов and Јусуф Хасани** as the two MPs who could substitute for him in the chair. 118 of 120 MPs were present.
  - SDSM's Oliver Spasovski objected that "парламентарната пракса и деловничките одредби" require the oldest MP to chair. Veljanoski replied: "Деловникот преовладува во примената".
  - The agenda had four items: (1) Verification Commission; (2) verification of mandates; (3) the Commission for elections and appointments; (4) election of the Speaker. It was adopted 115:0.
  - After the verification, Veljanoski interrupted the session for lack of a proposal from 10 MPs for item 3: „Тука сум приморан да ја прекинам седницата, за продолжението на седницата дополнително ќе бидете известени штом се создадат деловнички можности“ (interrupted at 15:10).
  — [Stenographic notes 30.12.2016 (sobranie.mk preview)](https://www.sobranie.mk/preview?id=a0783f25-4752-4b4e-a816-e7bf03f67fe4&url=https://sp.sobranie.mk/sittings/638252873054200170/Documents/0fb42215-7a79-4e35-9e50-e5a3142ededf.doc&method=GetDocumentContent)
- **Continuations:** the Assembly's own record for sitting 1 lists stenographic notes for the constitutive session of 30.12.2016 and for continuations 1 (27.03.2017) through 21 (31.05.2017). The 2017 dates are 27, 28, 29, 30, 31.03 and 3, 4, 5, 6, 10, 11, 12, 18, 19, 20, 21, 24, 25, 26, 27.04 and 31.05. It also lists video recordings of most continuations. — [sobranie.mk sitting record (API `GetSittingDetails`, SittingId 79cc8df6-3b28-4153-b206-a7ce79d4d8fb)](https://www.sobranie.mk/detali-na-sednica.nspx?sittingId=79cc8df6-3b28-4153-b206-a7ce79d4d8fb)
- On 27.04.2017 a VMRO-DPMNE MP said in the debate on item 3: "точката за дискусија која што ја тераме веќе петта недела е за Комисијата за прашања на изборите и именувањата". — [Stenographic notes 27.04.2017 (sobranie.mk preview)](https://www.sobranie.mk/preview?id=555e107b-de09-41f4-aa15-7443290f6f8c&url=https://sp.sobranie.mk/sittings/638252873054200170/Documents/78fadc51-62dd-47d3-baed-2a2643ab308f.doc&method=GetDocumentContent)
- Item 3 was concluded only on **31.05.2017**, in the 21st continuation chaired by Xhaferi: 62 MPs present, 62 votes for. He then declared: „Бидејќи дневниот ред е исцрпен, констатирам дека Конститутивната седница на Собранието на Република Македонија е завршена.“ (10:54). — [Stenographic notes 31.05.2017, 21st continuation (sobranie.mk preview)](https://www.sobranie.mk/preview?id=8f02a590-cf76-492d-a543-96ae182aa747&url=https://sp.sobranie.mk/sittings/638252873054200170/Documents/17b943c8-0314-49d3-97ef-e94ae73b53fa.doc&method=GetDocumentContent)

### Inferences
- **Classification (c) lawful (politically contested):** Veljanoski's chairing of the constitutive session. Constitution Art. 63(1) makes the outgoing Speaker the convener, and Деловник Art. 9(2) makes "the MP who convened the first session" the chair. Veljanoski was both the outgoing Speaker and an elected MP. SDSM's "oldest MP" argument rests on practice and on Art. 9(1), which applies only when the outgoing Speaker does *not* convene.
- **Classification (c) lawful in form:** the 30.12.2016 interruption and the month-long debate on item 3. The Rules let the debate last "додека не се исцрпи листата" (Art. 80(2)) and contain no closure motion. The Constitution sets no deadline for electing the Speaker. Whether this was obstruction is a political judgment, not a legal finding. No source shows any body finding the filibuster unlawful.
- The Rules had a structural gap: no deadline or closure procedure for the constitutive session. A minority could indefinitely delay the election of the Speaker and, through it, everything that depends on the Speaker, such as convening sessions under Art. 66.

### Gaps
- I did not verify whether the 2023 Rules of Procedure (Службен весник 248/2023) added a closure or deadline mechanism. That is outside the period but relevant to the "gap" argument.
- The convocation letters for each continuation (listed as „Писмо за продолжување на седница“) were not read individually.

---

## 4. 27.04.2017: what was voted, who chaired, whether the sitting had been closed, how the vote was counted and recorded, and whether minutes or stenographic notes exist

### Takeaway
On 27.04.2017 the Assembly did **not** vote on a government; the Government was elected on 31.05.2017 (section 2). What happened on 27.04 was the **election of the Speaker, Talat Xhaferi**. According to the Assembly's own published stenographic notes, the chair Veljanoski interrupted the 20th continuation at 18:01 and scheduled it for the next day at 11:00. The notes record **no vote** on the Speaker. After that, MPs of the new majority, still in the chamber, proclaimed Xhaferi's election. The resulting decision (бр. 08-1108/1) is dated as adopted "на седницата одржана на 27 април 2017", registered on 2 May and published in Службен весник 53/2017 on 8 May 2017. It is signed by Goran Misovski as "Заменик претседавач на Конститутивната седница", although he was not one of the two substitutes Veljanoski had designated. No official vote count is published, and no записник of the constitutive session is published (minutes are also missing for sessions 2–4).

### Cited Findings
- **Official stenographic notes of the 20th continuation (27.04.2017)** exist and are published.
  - Title in the Assembly's document list: "Стенографски белешки од Дваесеттото продолжение на Конститутивната седница на Собранието на РМ, одржана на 27-04-2017 год". The document's own header says "Дванаесеттото продолжение", an apparent clerical error; the page codes read "ЛЈ - 01 - 20".
  - Start: 11:38, "Со седницата претседаваше господин Трајко Вељаноски, претседавач на Собранието".
  - The whole day was debate on item 3. The text ends: „Трајко Вељаноски: Тука ја прекинувам седницата. Продолжуваме утре во 11,00 часот. (седницата прекина со работа во 18,01 часот)“.
  - The notes contain no vote, no mention of Xhaferi's candidacy, and nothing after 18:01.
  — [Stenographic notes 27.04.2017 (sobranie.mk preview)](https://www.sobranie.mk/preview?id=555e107b-de09-41f4-aa15-7443290f6f8c&url=https://sp.sobranie.mk/sittings/638252873054200170/Documents/78fadc51-62dd-47d3-baed-2a2643ab308f.doc&method=GetDocumentContent)
- **What sobranie.mk publishes for sitting no. 1** (checked 20.12.2026 via the site's API):
  - 47 documents: 21 stenographic notes (30.12.2016 plus continuations 1–21), the decision convening the sitting, many letters continuing the sitting, one letter postponing it, and an agenda file.
  - **No document of type „Записник“.**
  - The "Votings" list is empty.
  - Video records include "Видео запис на 1 седницa дваесетто продолжение од 27.04.2017" (internal path `M09-2016\1_20_1.wmv`, not a working public link).
  — [sobranie.mk sitting record, API `GetSittingDetails`](https://www.sobranie.mk/detali-na-sednica.nspx?sittingId=79cc8df6-3b28-4153-b206-a7ce79d4d8fb)
- **For comparison (same API):** minutes („Записник“) are published for most plenary sittings from no. 5 (07.09.2017) onward, e.g. 5, 7, 9, 10, 12, 14, 16–26, 28–31. None are published for sittings 1, 2, 3, 4 (all 30.05–01.06.2017), 6, 8, 13, 15, 27, 46 or 47. Missing published minutes are therefore not unique to the constitutive session. — [sobranie.mk plenary sittings (API `GetAllSittings` / `GetSittingDetails`)](https://www.sobranie.mk/plenarni-sednici-parlament.nspx) ([Wayback of index page](http://web.archive.org/web/20260213005127/https://www.sobranie.mk//plenarni-sednici-parlament.nspx))
- **Letter бр. 08-831/22 of 30.05.2017**, signed by Speaker Talat Xhaferi: „Ве известувам дека дваесет и првото продолжение на Конститутивната седница на Собранието на Република Македонија, свикана за 28 април 2017 година, се одложува.“ This is consistent with the official record that, at 18:01 on 27.04, the chair had set the next continuation for 28.04. — [Letter 08-831/22 (sobranie.mk preview)](https://www.sobranie.mk/preview?id=7dc598fe-c44c-43a5-88ba-4eab9dfbf33b&url=https://sp.sobranie.mk/sittings/638252873054200170/Documents/7432696f-08f8-4840-a8b2-d39745e594cc.doc&method=GetDocumentContent)
- **Text of the decision**, as reproduced by the Constitutional Court:
  > „Врз основа на член 67 став 1 од Уставот на Република Македонија и член 21 став 1 од Деловникот на Собранието на Република Македонија, Собранието на Република Македонија на седницата одржана на 27 април 2017 година, донесе: ОДЛУКА за избор на Претседател на Собранието на Република Македонија 1. За претседател на Собранието на Република Македонија се избира Талат Џафери, пратеник во Собранието на Република Македонија. 2. Оваа одлука влегува во сила со денот на донесувањето, а ќе се објави во „Службен весник на Република Македонија“. СОБРАНИЕ НА РЕПУБЛИКА МАКЕДОНИЈА Бр.08-1108/1 2 мај 2017 година Заменик претседавач на Конститутивната седница на Собранието на Република Македонија Горан Мисовски, с.р.“

  Published in Службен весник 53/2017 on 8 May 2017. The decision states no vote count. — [Constitutional Court, Решение У.бр.47/2017 of 01.12.2022, in БИЛТЕН 2022, pp. 465–481](https://ustavensud.mk/wp-content/uploads/2024/09/%D0%91%D0%98%D0%9B%D0%A2%D0%95%D0%9D-2022.docx.pdf) ([Wayback](http://web.archive.org/web/20260220200326/https://ustavensud.mk/wp-content/uploads/2024/09/%D0%91%D0%98%D0%9B%D0%A2%D0%95%D0%9D-2022.docx.pdf)); [RFE/RL Macedonian, 01.03.2022](https://www.slobodnaevropa.mk/a/31730037.html) ([Wayback](http://web.archive.org/web/20230922142130/https://www.slobodnaevropa.mk/a/31730037.html))
- **Designated substitutes:** on 30.12.2016 Veljanoski named only Стојан Миланов and Јусуф Хасани under Art. 10(1). Goran Misovski was not designated. — [Stenographic notes 30.12.2016](https://www.sobranie.mk/preview?id=a0783f25-4752-4b4e-a816-e7bf03f67fe4&url=https://sp.sobranie.mk/sittings/638252873054200170/Documents/0fb42215-7a79-4e35-9e50-e5a3142ededf.doc&method=GetDocumentContent)
- **How the vote was run (allegations only, not verified by any official record or court):**
  - According to the initiators before the Constitutional Court (Todor Petrov, president of the World Macedonian Congress), the video shows that after 18:00 a group of MPs "прокламирале избор на претседател на Собранието со самоволно претставување на пратеникот Ферид Мухиќ за претседавач кој претседавањето му го предал на свој заменик Горан Мисовски, кој потоа го прокламирал пратеникот Талат Џафери".
  - The vote allegedly took place:
    - without a count of those present;
    - without electronic voting;
    - without announcing the numbers for, against and abstaining;
    - without the Assembly's professional service;
    - without broadcast on the Assembly channel;
    - without minutes or stenographic notes;
    - before the debate on item 3 was finished.
  — [Constitutional Court, U.бр.47/2017, summary of initiatives](https://ustavensud.mk/wp-content/uploads/2024/09/%D0%91%D0%98%D0%9B%D0%A2%D0%95%D0%9D-2022.docx.pdf)
- **Press accounts:**
  - "After the end of the parliamentary session at 6:00 p.m which was chaired by ... Trajko Veljanoski, the deputies from the parliamentary majority remained in the plenary hall to elect a new parliament president." — [Wikipedia, 2017 storming of the Macedonian Parliament](https://en.wikipedia.org/wiki/2017_storming_of_the_Macedonian_Parliament) ([Wayback](http://web.archive.org/web/20261125203745/https://en.wikipedia.org/wiki/2017_storming_of_the_Macedonian_Parliament))
  - Top Channel (27.04.2017) reports Xhaferi was "elected with the votes of the new majority" (SDSM, DUI, Alliance for Albanians) while VMRO-DPMNE MPs "blocked the podium", and gives no number. — [Top Channel](https://top-channel.tv/english/macedonia-talat-xhaferri-appointed-first-albanian-speaker-with-votes-of-the-majority)
- On 2 May 2017 VMRO-DPMNE MPs blocked Xhaferi from his office until the next day, arguing that his election was invalid. — [Wikipedia, 2017 storming](https://en.wikipedia.org/wiki/2017_storming_of_the_Macedonian_Parliament)
- **Rules that applied** ([Деловник 2013 consolidated](https://www.sobranie.mk/content/Delovnik%20na%20RM/DelovniknaSRMPrecistentekstAvgust13.pdf)):
  - Art. 68(4): „Седница на Собранието се одржува во времето од 11,00 до 18,00 часот, со пауза од еден час, ако претседателот на Собранието, за одделни седници поинаку не одлучи.“
  - Art. 71(3), the general rule for ordinary sittings: „Ако и потпретседателите се спречени или отсутни, на седницата на Собранието се избира пратеник кој ќе претседава на седницата. До изборот на пратеник кој ќе претседава на седницата, седницата ја отвора и со неа претседава најстариот по години присутен пратеник.“
  - Art. 78(1): „Претресот по точките од дневниот ред се врши според утврдениот редослед на дневниот ред.“
  - Art. 78(2) allows the Assembly to change the order "без претрес" on a proposal of the President, the proposer, or an MP supported by at least ten MPs.
  - Art. 81(1) and (5): „Претседателот на Собранието може да ја прекине седницата ... кога ќе оцени дека тоа е неопходно“; „Времето за продолжување на прекинатата седница го определува претседателот на Собранието.“
  - Art. 95(1)–(3): quorum is a majority of all MPs; the President announces the numbers for, against, abstaining and present.
  - Art. 96(1): „Јавното гласање се врши со употреба на технички средства или со кревање рака.“
  - Art. 104(1): „За работата на седницата на Собранието се води записник.“ Art. 106: „За изготвување на записниците и за чување на оригиналите на записниците од седниците на Собранието се грижи генералниот секретар на Собранието.“ Art. 75 says minutes are adopted at a following sitting and signed by the President or chair and the Secretary-General.
  - Art. 107(1) and (4): „За работата на седницата на Собранието се водат стенографски белешки.“ „Стенографските белешки се објавуваат на Интранет ... и на веб страницата на Собранието (Интернет).“
  - Art. 172(2): „Другите прописи и општи акти што ги донесува Собранието, ги потпишува претседателот на Собранието.“

### Inferences
- **Correction of the premise:** no government was voted on 27.04.2017. The Government was elected on 31.05.2017 (62 for), and its stenographic notes are published. A claim that "there is no записник for the voting of the new government on 27 April 2017" should be reformulated to concern the **Speaker's election**.
- **Documented facts that do not depend on any partisan account:**
  1. The official stenographic record of 27.04 ends with an interruption (прекин, not a final closing) at 18:01, with continuation set for 28.04 at 11:00. The Speaker's later letter 08-831/22 also treats a continuation "свикана за 28 април" as pending.
  2. The official record contains no vote and no count for the Speaker election.
  3. The decision was signed by a "заменик претседавач" who was not among the substitutes designated under Art. 10(1).
  4. Item 4 (Speaker) was decided before item 3, which was concluded only on 31.05.2017.
  5. No записник of the constitutive session is published, but none is published for sessions 2–4 either. Its absence online therefore does not prove that no minutes exist (Art. 104–106 require minutes to be *kept*, not published). The absence of stenographic notes for the post-18:01 proceedings is more significant, because Art. 107(1) and (4) require notes for "работата на седницата" and their publication.
- **Classification (b) legally contested, with strong textual arguments of irregularity:** the Speaker's election of 27.04.2017.
  - *Arguments of illegality (textual):*
    - Деловник Art. 24(1): "Со гласањето ... раководи претседавачот". The chair (Veljanoski) did not conduct it, and the signatory was not a designated substitute (Art. 10(1)).
    - Art. 81(5): only the chair sets when an interrupted sitting continues, and he set 28.04 at 11:00.
    - Art. 78(1): agenda order; item 3 was still open.
    - Art. 68(4): sitting hours.
    - Art. 107: no stenographic record.
    - Art. 95(3): no announced count.
    - Constitution Art. 66: sittings are convened by the President of the Assembly.
    - Constitution Art. 61(2): the Assembly's functioning is regulated by the Constitution and the Деловник.
  - *Counter-arguments:*
    - The Деловник is an internal act, not a law.
    - Art. 71(3) provides, for ordinary sittings, that when the chair is absent the oldest present MP opens the sitting and an MP is elected to chair. The reported sequence (Muhić, then Misovski) mirrors that rule, though the constitutive session has its own lex specialis in Art. 9–10.
    - Art. 96(1) permits voting by raising hands, so the lack of an electronic vote is not by itself a breach.
    - Art. 67(1) requires only a majority of all MPs, and the new majority had 67 signatories.
    - The minority's month-long debate had made a Speaker election impossible under the normal procedure.
    - The Assembly later acted on the election: the 31.05 sittings, the 2nd session that elected the Government, and Xhaferi's fresh election on 21.08.2020 in the next Assembly.
  - *Status:* no court or competent body has found the election unconstitutional or unlawful, and none has found it lawful on the merits. The Constitutional Court declined to examine the merits (section 5).
  - *Why not (a):* under the brief's strict test, this step is not "clearly unconstitutional or unlawful". The clearest textual conflicts are with the Rules of Procedure on facts documented in official records, but the competent body refused to rule.
- **Classification (c) lawful under the Constitutional Court's view; argued only by initiators:** the claim that the decision "entered into force before publication" (Constitution Art. 52). The Court characterised the decision as an individual act, not a "пропис", and Art. 52 concerns laws and other regulations.

### Gaps
- **Vote count:** I found no official or verified count. Secondary snippets mention 61 votes (with BESA not voting) and a claim by Zaev of 67, but I could not open a source confirming either. The decision itself gives no number.
- Whether a separate записник or stenographic transcript of the post-18:01 proceedings exists in the Assembly's archive (Art. 106: originals kept by the Secretary-General) cannot be determined from the website. A request under the Law on free access to public information to the Assembly (for the записник of sitting 1 and the full video `M09-2016\1_20_1.wmv`) would settle it.
- Whether the majority took a vote under Art. 78(2) to change the agenda order, and who formally proposed Xhaferi under Art. 22 (Commission or ≥20 MPs), is not documented in any official source I found.
- The Law on the Assembly (Службен весник 104/2009) PDF on sobranie.mk returned an HTML page instead of the file, so its Art. 17 and Art. 32 (broadcast) were not quoted directly. The Constitutional Court's summary says Art. 17 refers the Speaker-election procedure to the Деловник.

---

## 5. Constitutional Court initiatives against Xhaferi's election and the acts of that sitting; later acts that confirmed or relied on the election

### Takeaway
Four initiatives against the decision electing Xhaferi were joined in case **U.бр.47/2017**. They were filed from May 2017 by Todor Petrov (World Macedonian Congress), Vasko Lazeski, Bogdan Ilievski and Boris Damovski, and the lawyer Tome Todorovski. On **01.12.2022** the Court **rejected (СЕ ОТФРЛААТ)** them without examining the merits, for two reasons: the decision is an individual act, not a regulation, and it was no longer in force because Xhaferi had been newly elected on 21.08.2020. An earlier attempt on 02.03.2022 to dismiss the initiatives failed to get a majority.

### Cited Findings
- Todor Petrov's initiative was reported on 10.05.2017. — [Meta.mk, "Todor Petrov with an initiative at the Constitutional Court for disputing Xhaferi's election"](https://meta.mk/en/todor-petrov-with-an-initiative-at-the-constitutional-court-for-disputing-xhaferi-s-election/) ([Wayback](http://web.archive.org/web/20250522092302/https://meta.mk/en/todor-petrov-with-an-initiative-at-the-constitutional-court-for-disputing-xhaferi-s-election/))
- The case was put on the agenda of the Court's VII session of 02.03.2022 as "Реферат У.бр.47/2017". The challenged act was „Одлука за избор на Претседател на Собранието на Република Македонија, бр.08-1108/1 од 2 мај 2017 година“ (Службен весник 53/2017). — [Constitutional Court, overview of initiatives for the session of 02.03.2022](https://ustavensud.mk/2022/02/%D0%9F%D1%80%D0%B5%D0%B3%D0%BB%D0%B5%D0%B4-%D0%BD%D0%B0-%D0%B8%D0%BD%D0%B8%D1%86%D0%B8%D1%98%D0%B0%D1%82%D0%B8%D0%B2%D0%B8-%D0%B7%D0%B0-%D0%BE%D1%86%D0%B5%D0%BD%D1%83%D0%B2%D0%B0%D1%9A%D0%B5-143/)
- At the 02.03.2022 session, judge-rapporteur Naser Ajdari proposed dismissal because the decision is a concrete individual act. "Предлогот не доби мнозинство гласови од уставните судии". The Court's President Dobrila Kacarska noted that the Speaker's mandate had ended with that Assembly's term. — [Nezavisen, 02.03.2022](https://nezavisen.mk/inicijativite-vo-ustavniot-sud-za-talat-dzhaferi-nemaat-pravna-sila/) ([Wayback](http://web.archive.org/web/20220306230522/https://nezavisen.mk/inicijativite-vo-ustavniot-sud-za-talat-dzhaferi-nemaat-pravna-sila/)). The Court itself issued a "Појаснување за предметот во кој е оспорен изборот на претседател на Собранието од 27 април 2017 година" on 02.03.2022. — [Constitutional Court, Преглед за работата 2022](https://ustavensud.mk/wp-content/uploads/2024/09/%D0%9F%D0%A0%D0%95%D0%93%D0%9B%D0%95%D0%94-2022.pdf)
- A March 2022 report noted that the Court then had only five sitting judges, all of whom would have had to agree to annul the election. — [Republika (English), 02.03.2022](https://english.republika.mk/news/macedonia/challenge-to-xhaferis-election-unlikely-to-be-accepted-by-the-constitutional-court) ([Wayback](http://web.archive.org/web/20220610170426/https://english.republika.mk/news/macedonia/challenge-to-xhaferis-election-unlikely-to-be-accepted-by-the-constitutional-court/))
- **Final decision, Решение U.бр.47/2017 of 01.12.2022:**
  - Operative part: „1. СЕ ОТФРЛААТ иницијативите за поведување постапка за оценување на уставноста и законитоста на Одлуката за избор на Претседател на Собранието на Република Македонија, број 08-1108/1 од 2 мај 2017 година („Службен весник на Република Македонија“ бр.53/2017)“.
  - Reasoning (1): „Одлуката за избор на претседател на Собранието ... нема карактер на пропис ... и не може да биде предмет на уставно-судска оцена ... Уставниот суд не може да се впушти во анализа на постапката која претходела на донесувањето на оспорената одлука, а со тоа и во оценка на основаноста на наводите“.
  - Reasoning (2): the Court found that on 21.08.2020 the Assembly adopted a new „Одлука за избор на претседател на Собранието ... број 08-2519/1“ (Службен весник 205/2020) electing Xhaferi, „со што престанало правното дејство на оспорената одлука“.
  - Legal basis: Rules of the Court Art. 28, indents 1 and 3 (no jurisdiction; procedural obstacles).
  - Composition: Kacarska, Ajdari, Vasić-Bojadžieva, Kadriu, Kostadinovski, Markudova, Skender.
  — [БИЛТЕН 2022 (Уставен суд на Република [new name]), pp. 465–481](https://ustavensud.mk/wp-content/uploads/2024/09/%D0%91%D0%98%D0%9B%D0%A2%D0%95%D0%9D-2022.docx.pdf) ([Wayback](http://web.archive.org/web/20260220200326/https://ustavensud.mk/wp-content/uploads/2024/09/%D0%91%D0%98%D0%9B%D0%A2%D0%95%D0%9D-2022.docx.pdf))
- **Related earlier ruling on when MPs' mandates run:** in U.бр.93/2016 (01.02.2017) the Court did not open proceedings against Law on the Assembly Art. 5(2). That provision says the mandate runs from verification until the verification of the new MPs' mandates. The Court held: „мандатот на пратениците започнува да тече од конститутивната седница на Собранието и трае 4 години“. — [БИЛТЕН 2017, item 43](https://ustavensud.mk/wp-content/uploads/2024/09/%D0%91%D0%98%D0%9B%D0%A2%D0%95%D0%9D-2017.pdf) ([Wayback](http://web.archive.org/web/20260226010117/https://ustavensud.mk/wp-content/uploads/2024/09/%D0%91%D0%98%D0%9B%D0%A2%D0%95%D0%9D-2017.pdf))
- **Later acts relying on the election:**
  - The Speaker's letter 08-831/22 (30.05.2017).
  - The 21st continuation (31.05.2017) that closed the constitutive session.
  - The 2nd session (30–31.05.2017) that elected the Government with 62 votes.
  (Sources in sections 2–4.)

### Inferences
- **No competent body has found Xhaferi's 2017 election unconstitutional or unlawful.** The only court that considered it declined jurisdiction, so the legality question was never decided on the merits. This is an *absence* of a ruling, not a ruling of legality.
- **Structural legal gap:** under the Court's reasoning, individual acts of the Assembly (elections, appointments) cannot be reviewed by the Constitutional Court for procedural irregularity. In 2017 there was no judicial remedy against an allegedly irregular parliamentary election of a Speaker.

### Gaps
- I did not find the Court's 02.03.2022 "Појаснување" text itself, only its listing.
- I did not find whether any other initiative targeted other acts adopted after 27.04.2017 on the ground that the Speaker was invalidly elected.

---

## 6. Later court rulings on the storming of the Assembly (27.04.2017) and on the 2018 amnesty law (documented court facts only)

### Takeaway
The main "27 April" case ended in final convictions of 16 people for "терористичко загрозување на уставниот поредок и безбедноста":
- first instance on 15.03.2019;
- on appeal on 12.02.2021, with sentences reduced (Čavkov from 18 to 16 years);
- requests for extraordinary review rejected by the Supreme Court on 03.05.2023;
- a retrial request rejected (Criminal Court 15.12.2025, upheld on appeal, reported 21.04.2026).

The separate "Organizers" case produced first-instance convictions in July 2021. These were annulled on appeal, and on 23.01.2025 the Criminal Court **stopped the proceedings by applying the 2018 Amnesty Law**, so those four defendants have **no final conviction**. The Amnesty Law (18.12.2018) survived a constitutional challenge (U.бр.100/2019).

### Cited Findings
- **May 2017:** nine people were convicted with suspended sentences in an early case. — [Meta.mk, cited in Wikipedia](https://en.wikipedia.org/wiki/2017_storming_of_the_Macedonian_Parliament)
- **July 2018:** the Skopje Criminal Court sentenced seven men to prison for the attempted murder of MP Ziadin Sela. — [Balkan Insight, 05.07.2018, cited in Wikipedia](https://en.wikipedia.org/wiki/2017_storming_of_the_Macedonian_Parliament); not opened directly.
- **15.03.2019, Basic Criminal Court Skopje (КОК.бр.40/18), first instance:** 16 convicted, 1 acquitted.
  - Mitko Čavkov (former Interior Minister/Bureau of Public Security director): 18 years, for "terrorist endangerment of the constitutional order".
  - Mitko Peshov, Dusko Lazarov, Goran Gjoshevski, Munir Pepic, Jane Cento, Vlatko Trajkovski, Nikola Mitrevski: 15 years each.
  - Vilijam Mihajlovski: 14 years. Oliver Popovski: 13 years.
  - Mladen Dodevski, Gorance Angelovski, Igor Jug: 12 years each.
  - Oliver Radulov: 10 years. Aleksandar Vasilevski: 8 years. Abdulfetah Alimi: 7 years.
  - Igor Durlovski: acquitted.
  — [Balkan Insight, 15.03.2019](https://balkaninsight.com/2019/03/15/north-macedonia-court-jails-parliament-attackers/) ([Wayback](http://web.archive.org/web/20250405125729/https://balkaninsight.com/2019/03/15/north-macedonia-court-jails-parliament-attackers/))
- **Appeal and Supreme Court:**
  - Court of Appeal Skopje, **КОКЖ.бр.39/19 of 12.02.2021**: reduced the sentences; Čavkov from 18 to 16 years.
  - Supreme Court, **Квп.Кок2.КВП бр.14/22**, sessions 26.04.2023 and 03.05.2023: rejected the requests for extraordinary review of the final judgments as unfounded ("ги одби како неосновани").
  — [Pravosudstvo.mk, 03.05.2023](https://pravosudstvo.mk/vrhoven-sud-ja-potvrdi-presudata-za-mitko-chavkov/) ([Wayback](http://web.archive.org/web/20261213004041/https://pravosudstvo.mk/vrhoven-sud-ja-potvrdi-presudata-za-mitko-chavkov/))
- **Retrial refused:**
  - The Criminal Court's decision of 15.12.2025 found no legal basis for repeating the proceedings, and the Court of Appeal upheld it.
  - Final sentences range from 7 to 16 years for "терористичко загрозување на уставниот поредок и безбедноста".
  — [Plusinfo, 21.04.2026](https://plusinfo.mk/nema-da-ima-povtorno-sude-e-za-27-april-apelaci-a-go-odbi-bara-eto-na-osudenite/) ([Wayback](http://web.archive.org/web/20260421142212/https://plusinfo.mk/nema-da-ima-povtorno-sude-e-za-27-april-apelaci-a-go-odbi-bara-eto-na-osudenite/))
- **Amnesty Law (18.12.2018):**
  - Adopted with all 95 MPs present voting in favour, on the initiative of eight opposition MPs.
  - Excludes "the organisers and those who prepared the events of April 27", "persons who committed physical violence", masked persons who committed violence, persons carrying weapons, and "official persons who overstepped their professional authorization".
  - BIRN reports that the eight MPs had backed the start of the constitutional-amendment procedure in October 2018 and then conditioned further support on "progress on reconciliation" including an amnesty. It also reports that three of them were on trial over the violence.
  — [Balkan Insight, 18.12.2018](https://balkaninsight.com/2018/12/18/macedonia-passes-amnesty-for-parliament-attackers-12-18-2018/) ([Wayback](http://web.archive.org/web/20260114105756/https://balkaninsight.com/2018/12/18/macedonia-passes-amnesty-for-parliament-attackers-12-18-2018/))
- **Constitutional review of the Amnesty Law:**
  - By resolution **U.бр.100/2019 of 04.12.2019**, the Constitutional Court did not open proceedings on Arts. 1 and 2 of the Law on Amnesty (Службен весник 233/2018).
  - The challenge was Mitko Čavkov's argument that the law selectively covered certain crimes and persons (equality, Arts. 8–9 of the Constitution).
  — [Meta.mk](https://meta.mk/en/counstitutional-court-rejects-mitko-chavkovs-motion-against-the-27th-of-april-attacks-amnesties/) ([Wayback](http://web.archive.org/web/20251209080526/https://meta.mk/en/counstitutional-court-rejects-mitko-chavkovs-motion-against-the-27th-of-april-attacks-amnesties/)); [Constitutional Court page](https://ustavensud.mk/?p=20318)
- **"Organizers" case:**
  - In July 2021 Trajko Veljanoski (6 years 6 months), Mile Janakieski and Spiro Ristovski (6 years 3 months each) and Vladimir Atanasovski (6 years) were sentenced at first instance. — [Wikipedia, citing Balkan Insight and Euronews of 26.07.2021](https://en.wikipedia.org/wiki/2017_storming_of_the_Macedonian_Parliament)
  - The Court of Appeal later annulled that verdict and ordered a retrial.
  - On **23.01.2025** the Skopje Criminal Court "granted the defendants' amnesty request and stopped the proceedings". It did so on the opinion of the organized-crime prosecution office that the 2018 Amnesty Law applied.
  - Judge Ilija Trpkov stated that "the intention of the legislator with the Law on Amnesty was not to grant amnesty to the organizers", but noted that the prosecution and the Court of Appeal had found the defendants did not act outside their authority.
  — [MIA, 23.01.2025](https://mia.mk/story/court-upholds-amnesty-motion-of-defendants-in-april-27-organizers-case) (no Wayback copy found)

### Inferences
- The facts established by courts concern the violent storming (final convictions of 16 people), not the legality of the Speaker's election. I found no judgment text ruling on whether the 27.04 Speaker election was valid.
- Veljanoski, Janakieski, Ristovski and Atanasovski have **no final conviction**: the first-instance verdict was annulled and the proceedings were stopped by amnesty. They must not be described as convicted organizers.
- The amnesty law's link to the 2018 constitutional-amendment votes is documented by BIRN as a political sequence. No court has found anything unlawful in it, and the Constitutional Court declined to open review of the law (U.бр.100/2019). On this record, **classification (c) lawful** for the amnesty law.

### Gaps
- Exact date of the appellate annulment in the "Organizers" case. MIA (January 2025) says "last April", suggesting April 2024; an AI-generated encyclopedia says 3 April 2023. Not verified, not relied on.
- Full texts of judgments КОК.бр.40/18, КОКЖ.бр.39/19 and Квп.Кок2.КВП бр.14/22 were not retrieved from the courts' portals.
- No ECtHR judgment concerning 27 April was found.

---

## 7. Other legal gaps found in this period, and overall classification of each step

### Takeaway
Measured against explicit constitutional or statutory text, or a court finding, **no step in the 2016–2017 sequence qualifies as "clearly unconstitutional or unlawful"**. Two steps are seriously contested: Ivanov's refusal of the mandate, and Xhaferi's election on 27.04.2017. The second has the strongest documented textual conflicts, but they are with the Rules of Procedure, and the Constitutional Court refused to examine them. Everything else (elections, results, constitutive session, first mandate, mandate to Zaev, Government election, amnesty law) is lawful on the available record. Several structural gaps in the Constitution and Rules made the crisis possible.

### Cited Findings
- **The Constitution is silent after a failed first mandate:** Art. 90 regulates only the first mandate within 10 days of constitution. Ivanov himself said legal experts saw "a problem with the deadlines" and referred to "the established practice since 1992". — [Constitution PDF](https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf); [Ivanov address, 1.3.2017](https://pretsedatel.gjorgeivanov.mk/en/media-centre/speeches/4353-obrakanje.html)
- **There is no deadline for electing the Speaker:** Art. 67 Constitution and Деловник Arts. 20–26 set none, and the Rules have no closure motion (Art. 80(2)). — [Деловник 2013](https://www.sobranie.mk/content/Delovnik%20na%20RM/DelovniknaSRMPrecistentekstAvgust13.pdf)
- **There is no judicial review of the Assembly's individual acts:** see U.бр.47/2017. — [БИЛТЕН 2022](https://ustavensud.mk/wp-content/uploads/2024/09/%D0%91%D0%98%D0%9B%D0%A2%D0%95%D0%9D-2022.docx.pdf)
- **Presidential liability is practically unreachable for a simple majority:** it requires 2/3 of all MPs to start (Art. 87). — [Constitution PDF](https://www.sobranie.mk/content/Odluki%20USTAV/UstavSRSM.pdf)

### Inferences
**Classification table:**

| Step | Date | Class | Basis |
|---|---|---|---|
| Elections, SEC results, Administrative Court re-run | 11–28.12.2016 | (c) lawful | ODIHR: orderly election day; re-run ordered by court, no seat change; minor unexplained 22-vote inconsistency |
| Constitutive session convened and chaired by outgoing Speaker; mandates verified | 30.12.2016 | (c) lawful | Const. Art. 63(1); Деловник Art. 9(2); 114:0 verification |
| VMRO-DPMNE (largest list) not forming government | Jan 2017 | (c) lawful | Art. 90 requires a majority, not a plurality |
| Mandate to Gruevski; expiry after 20 days | 09–29.01.2017 | (c) lawful | Day 10 after constitution; Art. 90(2) |
| Ivanov's refusal of mandate to Zaev | 01.03–17.05.2017 | (b) contested | Art. 90 "е должен" vs. expired 10-day window and silence on second mandate; no Art. 87 procedure, no court ruling |
| Month-long debate (filibuster) on item 3 | 27.03–27.04.2017 | (c) lawful in form | Деловник Art. 80(2), 86; no closure rule |
| Election of Speaker Xhaferi after chair interrupted the sitting at 18:01 | 27.04.2017 | (b) contested (strongest irregularity arguments) | Official notes: прекин at 18:01, no vote recorded; signed by non-designated "заменик претседавач" (vs. Art. 10(1), 24(1)); item order (Art. 78(1)); no notes (Art. 107); Const. Art. 66. Counter: Art. 71(3) analogy, Art. 96 hand vote, majority of 67 signatories. Constitutional Court rejected the initiatives without a merits ruling (U.бр.47/2017, 01.12.2022); act superseded by new election 21.08.2020 |
| Mandate to Zaev after written pledge | 17.05.2017 | (c) lawful | Art. 90 majority documented (67) |
| Commission elected; constitutive session closed under Xhaferi | 31.05.2017 | (c) lawful on its face, derivative of row above | 62:0 |
| Government elected | 31.05.2017 | (c) lawful on its face | 62 for, 44 against, 5 abstained (≥61, Art. 90(3)) |
| Amnesty Law | 18.12.2018 | (c) lawful | Const. Art. 68 ("дава амнестија"); Const. Court U.бр.100/2019 declined review |

**What could change these classifications:**
- the записник and complete video of 27.04.2017 from the Assembly archive;
- an official vote count;
- any court judgment, for example in the criminal cases, that expressly characterises the 27.04 vote.

### Gaps
- I found no Venice Commission or OSCE/ODIHR opinion assessing the 27.04.2017 Speaker election or the mandate refusal.
- I did not find whether the State Election Commission or any court reviewed the 31.05.2017 termination of the mandates of the MPs who became ministers, or their replacements' verification. These are routine and outside the core scope.
