// Ready-made answers for the help assistant. Clicking one of these (or typing
// its exact question) answers instantly without calling the AI.
//
// Keep in sync with GuidePage.tsx: if a workflow changes there, update the
// matching answer here. Answers must stay under ~900 characters because they
// are also sent back to the AI as conversation history.

export interface FaqEntry {
  q: string;
  a: string;
}

const UPLOAD_PENDING: FaqEntry = {
  q: 'Fayl niyə "Gözləmədə" qalıb?',
  a: 'Faylsız **Gözləmədə** qalan sətirdə statusun altında səbəb və nə etmək lazım olduğu yazılır.\n- **Yükləmə dayanıb** (səhifə bağlanıb, internet kəsilib): **Yenidən yüklə**.\n- **Fayl yüklənib, emal başlamayıb**: **Emalı başlat**, yenidən yükləmək lazım deyil.\n- **Yükləmə ləğv edildi**: 6 saat dayanıb, yarımçıq hissələr silinib. Faylı yenidən yükləyin.\nSəhifənin yuxarısında "N yükləmə diqqət tələb edir" zolağı da çıxır. Köhnə sətirdə 2 saatdan çox gözləyirsə redaktə edib faylı yenidən seçin. Davam edərsə developerlə əlaqə saxlayın.',
};

const UPLOAD_INTERRUPTED: FaqEntry = {
  q: 'Yükləmə zamanı səhifəni bağlasam və ya internet getsə nə olur?',
  a: 'Yükləmə yarımçıq qalır, fayl qeydə bağlanmır. Sistem bunu bir neçə dəqiqəyə görür və sətirdə yazır.\n- **Yükləmə dayanıb**: **Yenidən yüklə** ilə faylı yenidən seçin.\n- Fayl tam yüklənmişdisə **Emalı başlat** kifayətdir.\n- 6 saat dayanmış yükləmənin yarımçıq hissələri avtomatik ləğv olunur və sətirdə qeyd edilir. Tam yüklənmiş fayl heç vaxt avtomatik silinmir.\n- Admin hamının, creator yalnız öz yükləmələrinin vəziyyətini görür.\nYükləyəndə **Yükləndi ✓** yazısını görənə qədər səhifəni bağlamayın.',
};

const REPLACE_BLOCKED: FaqEntry = {
  q: 'Faylı niyə redaktə və ya silə bilmirəm, qələm söndürülüb?',
  a: 'Fayl yüklənərkən və sonra emal olunarkən (1–5 dəqiqə, status **Hazırlanır**) həmin qeydin qələm və silmə düymələri söndürülür, üzərinə gətirəndə səbəb yazılır.\n- Cədvəldə statusun altında "Fayl yüklənir… 43%" və ya "Emal gedir" görünür.\n- Bitib status **Hazırdır** olandan sonra düymələr açılır.\n- Yükləmə gedərkən hesabdan çıxmayın, **Çıxış** basanda panel xəbərdarlıq edir.\n- 2 saatdan çox **Hazırlanır** qalarsa, düymələr yenidən açılır.',
};

const REVIEW_REPLY: FaqEntry = {
  q: 'Müştərinin rəyinə necə cavab yazıram?',
  a: 'Fayl cədvəlində **Rəy** çipinə basın (cavab gözləyəndə narıncı, cavablanıbsa mavi).\n1. Açılan pəncərədə müştərinin rəyini oxuyun.\n2. **Cavabınız** sahəsinə yazın və **Cavabı göndər** basın.\n- Müştəri bunu portalda **ONE Agency cavabı** kimi görür.\n- Boş göndərsəniz cavab silinir.\n- Cavabsız rəylərin sayı menyuda Layihə Faylları yanında görünür.\n- Cavab verilmiş rəyi müştəri redaktə edə bilməz, yalnız silə bilər.\n- Faylı yeni fayl ilə əvəz etsəniz rəy və cavab silinir.',
};

const FIND_FILES: FaqEntry = {
  q: 'Faylı necə tez tapım? (axtarış, filtr, sıralama)',
  a: 'Layihə Faylları cədvəlində:\n- **Axtarış** qutusu müştəri adı, e-poçt və fayl başlığı üzrə işləyir.\n- **Sıralamaq** üçün sütun başlığına basın (ikinci basış istiqaməti dəyişir).\n- **Süzmək** üçün başlıqdakı kiçik **huni ikonuna** basın: Müştəri, Növ, Status, Əlavə olunub. Status hunisində Gözləmədə qalıb, Müştəri rəyi var və Saxlama müddəti (Silinəcək, Müştəridən gizlədilib, Faylı silinib) da var, Əlavə olunub hunisində Bu gün, Son 7 gün, Bu ay.\n- Aktiv filtrlər çip kimi görünür, **Hamısını təmizlə** ilə silinir.\n- Aşağıda **Səhifədə** (50, 100, 150, 200). Telefonda **Filtr / Sırala** düyməsi.',
};

const CAROUSEL_ORDER: FaqEntry = {
  q: 'Karuseldə şəkillərin sırasını necə dəyişim?',
  a: 'Fayllar şəkil kimi görünür, sürüşdürüb sıraya düzün (telefonda basıb saxlayın). 1-ci şəkil karuselin ilk səhifəsidir. ⤢ faylı böyük açır, videoda ▶ onu xananın içində oynadır.\n- **Yeni yükləmədə**: faylları seçin, pəncərədə sıraya düzün və **Yadda saxla** basın. Fayllar bu sırada yüklənir.\n- **Yüklənmiş faylda**: qələmə basın, **Mövcud fayllar**da sıranı dəyişin və **Yadda saxla** basın. Yenidən yükləmə olmur, yalnız sıra dəyişir.\n- Müştəri portalda, karuseldə və ZIP-də (Ad-1, Ad-2, …) bu sıranı görür.\n- Creator yalnız öz faylının sırasını dəyişə bilər. Yükləmə və emal zamanı, saxlama müddəti bitəndə və yeni fayl seçəndə sıralama söndürülür.',
};

const VIDEO_RETENTION: FaqEntry = {
  q: 'Videolar nə vaxt silinir?',
  a: 'Video ilk dəfə **Hazırdır** olandan **90 gün** sonra müştəridən gizlənir, daha **7 gün** sonra faylları (video, 720p, kover) serverdən birdəfəlik silinir.\n- Faylı əvəz etmək müddəti uzatmır. Şəkil və dizayn faylları silinmir.\n- Statusun altında qalan gün yazılır, silinəndən sonra sətir solğun olur: "Fayl silinib (tarix)". Onları Status hunisindəki **Saxlama müddəti** seçimi ilə süzə bilərsiniz.\n- Gizlədilmiş videoya yeni fayl yükləmək olmur, yeni qeyd yaradın.\n- Silinən fayl geri qayıtmır: müştəriyə vaxtında endirməyi xatırladın.',
};

const NOTICE_MAIL: FaqEntry = {
  q: 'Müştəriyə silinmə xəbərdarlığı necə gedir?',
  a: 'Video silinməzdən **3 gün** əvvəl müştərinin e-poçtuna bir mail gedir (silinmə vaxtları 5 gün yaxın olan videolar bir mailə yığılır, gündə ən çox bir mail).\n- E-poçt **@ourneweye.com** və ya real deyilsə mail getmir. Müştərilər siyahısında e-poçtun altında "Real e-poçt deyil" yazılır.\n- Real e-poçtu **Müştərilər** bölməsində qələm ikonu ilə yazın. Şifrə xanasını boş buraxın. Müştərini **silməyin**, bütün faylları silinər.\n- Mail çatmasa e-poçtun altında qırmızı "Mail çatmadı" çıxır, e-poçtu düzəldin.\n- E-poçt kiçik hərflə saxlanır, girişdə hərf fərq etmir.',
};

const DOWNLOAD_ALL: FaqEntry = {
  q: 'Çox şəkilli postu necə endirim?',
  a: 'Layihə Faylları səhifəsində başlığa klikləyin, tam ekran önizləmə açılır. **Yüklə** düyməsinə basın:\n- Bir fayl varsa, birbaşa endirilir.\n- Birdən çox fayl varsa menyu açılır: **Bu faylı yüklə** (baxdığınız fayl) və **Hamısını yüklə (ZIP)** (hamısı bir arxivdə).\nZIP limiti: ən çox 30 fayl və 200 MB; aşarsa faylları ayrı-ayrılıqda yükləyin.\nHər şəkil öz orijinalında endirilir. Qeyd: köhnə çox şəkilli postlarda yalnız ilk şəklin orijinalı var, qalanları kiçildilmiş nüsxə kimi endirilir.\nMüştəri də eyni menyunu öz portalında görür.',
};

const CATEGORIES: FaqEntry = {
  q: 'Fayl növünü (kateqoriyanı) necə əlavə edim, dəyişim və ya silim?',
  a: 'Layihə Faylları səhifəsində **Fayl Əlavə Et**in yanındakı **Kateqoriyalar** düyməsinə basın:\n- **Yeni növ:** ad yazıb **Əlavə et** basın, çıxan pəncərədə **Şəkillər** və ya **Videolar** seçin (seçən kimi növ yaranır).\n- **Dəyişmək:** qələm ilə adı və Şəkillər/Videolar seçimini istənilən vaxt dəyişin.\n- **Silmək:** yalnız faylı olmayan növ silinir. Faylı olan növü silmək üçün əvvəl həmin faylların növünü dəyişin.\nKover şəkli sahəsi video növündə və ya video fayl seçiləndə görünür.',
};

const SHARE_LINK: FaqEntry = {
  q: 'Müştərinin paylaşım linkini necə idarə edim?',
  a: 'Müştərinin sətrindəki **zəncir** ikonuna basın:\n- Link yaradanda **Müddətsiz** (defolt) və ya **30 gün** seçin.\n- Mövcud linkdə müddəti dəyişmək ünvanı dəyişmir, vaxtı keçmiş link də belə yenidən açılır. Müştəriyə yeni link göndərmək lazım deyil.\n- Altında status və **Son baxış** (müştəri linki sonuncu dəfə nə vaxt açıb) görünür.\n- **Ləğv et** linki dərhal bağlayır, sonra yeni ünvanla yenisini yaratmaq olar.\nLinklə müştəri portaldakı kimi işləyir: baxır, rəy yazır, fayl və ZIP endirir, **Message** ilə mesaj göndərir (Sorğularda **Linkdən** nişanı ilə). Ödənişlər linkdə görünmür.',
};

const HIGHLIGHT_ADD: FaqEntry = {
  q: 'Müştəri üçün highlight necə əlavə edirəm?',
  a: 'Layihə Faylları səhifəsində **Önə Çıxanlar (Highlights)** tabı:\n1. Müştərini seçin.\n2. **Yeni highlight** dairəsinə basın.\n3. Pəncərədə başlıq yazın (maks. 30 simvol), **Şəkil əlavə et** ilə bir neçə şəkli seçin və ya sürüşdürüb atın (JPG, PNG, WEBP, HEIC, hər biri ən çox 10 MB).\n4. **Yadda saxla**.\nYadda saxlamayana qədər müştəri heç nə görmür. **Ləğv et** hər şeyi atır. Limit: müştəridə 20 highlight, hər birində 30 şəkil. Video hələ dəstəklənmir.',
};

const HIGHLIGHT_DOWNLOAD: FaqEntry = {
  q: 'Highlight şəkillərini necə endirim?',
  a: 'Müştərinin highlight-ına basın, redaktə pəncərəsi açılır:\n- **Bir şəkil:** şəklin **⋯** menyusundan **Yüklə** (yalnız yadda saxlanmış şəkillər). Koveri də belə endirirsiniz, üzərində **Kover** nişanı var.\n- **Hamısı:** **Şəkillər** başlığının sağındakı **Hamısını yüklə (ZIP)**. ZIP-də kover faylının adında -kover var.\nMüştəri öz portalında story açıqkən **↓** düyməsi ilə bu şəkli, koveri və ya hamısını (ZIP) endirir. Yeni yüklənən şəkillər orijinal keyfiyyətdə endirilir.',
};

const HIGHLIGHT_ARRANGE: FaqEntry = {
  q: 'Highlight-ın kovərini və şəkil sırasını necə dəyişim?',
  a: 'Müştərinin highlight-ına basın, redaktə pəncərəsi açılır:\n- **Kover:** dairənin üzündəki şəkildir (defolt birinci). Başqasını seçmək üçün şəklin **⋯** menyusundan **Kover et**.\n- **Sıra:** şəkli sürüşdürün (telefonda uzun basıb). Highlight dairələrinin sırasını da sürüşdürürsünüz, aşağıdakı zolaqda **Yadda saxla**.\n- **Silmək:** ⋯ menyusundan **Sil** şəkli qaralamadan çıxarır, **Yadda saxla**dan sonra həqiqətən silinir. Bütün highlight-ı dairənin sağ-yuxarı küncündəki **×** (sürətli) və ya pəncərənin sol altındakı **Highlight-ı sil** silir, hər ikisi təsdiq soruşur, geri qaytarılmır.\nDəyişikliklər **Yadda saxla**ya qədər müştəriyə görünmür.',
};

export const STAFF_FAQ: FaqEntry[] = [
  {
    q: 'Müştəriyə paketi necə təyin edim?',
    a: 'Müştərilər bölməsində:\n1. Müştərinin sətrindəki **paket** ikonuna klikləyin.\n2. Açılan siyahıdan paketi seçin (ləğv üçün **Paketi sil**).\n3. ✓ ilə təsdiqləyin.\nYeni müştəri yaradanda paketi formda da seçmək olar.',
  },
  {
    q: 'Müştəriyə yeni ödəniş necə əlavə edim?',
    a: 'Müştərilər bölməsində:\n1. Müştərinin sətrindəki **+** ikonuna klikləyin (müştəri əvvəlcədən seçilmiş açılır).\n2. **Məbləği (AZN)** və ödəniş tarixini yazın. Növbəti ödəniş tarixi avtomatik bir ay sonraya təyin olunur, istəsəniz dəyişin.\n3. İstəyə görə qaimə (yalnız PDF) və daxili admin qeydi əlavə edin.\n4. Formu saxlayın.',
  },
  {
    q: 'Portfolio-ya video necə yükləyim?',
    a: 'Portfolio (və ya Paketlər) bölməsində layihəni açıb **Showcase Video** sahəsinə MP4/MOV seçin və **Yadda Saxla** basın.\n- Mətn məlumatları dərhal saxlanır və pəncərə bağlanır, video arxa planda yüklənir.\n- Küncdəki faiz göstəricisi bütün panel boyunca davam edir.\n- Emal bitənə qədər səhifəni bağlamayın və ya yeniləməyin.',
  },
  {
    q: 'Müştəri üçün fayl necə yükləyirəm?',
    a: 'Layihə Faylları bölməsində **Yeni Fayl** düyməsi:\n1. Başlıq, Müştəri, Növ və Tarixi doldurun (hamısı məcburidir).\n2. Faylları seçin (bir neçə ola bilər). Video kateqoriyasında kover şəkli də seçmək olar.\n3. Saxlayın, fayllar arxa planda yüklənir.\nEyni anda ən çox 3 yükləmə ola bilər, hər birinin öz faiz kartı var.\n**Vacib:** başqa səhifəyə keçə bilərsiniz, amma yükləmə bitənə qədər tabı bağlamayın və yeniləməyin.',
  },
  {
    q: 'Ayarlarda dəyişiklik niyə yadda qalmadı?',
    a: 'Hər kartın (Hero, Marquee, Haqqımızda, Statistikalar və s.) öz **Yadda Saxla** düyməsi var. Bir kartı dəyişib başqa taba keçsəniz, saxlamadığınız dəyişikliklər itir.\nHər kartı redaktədən dərhal sonra öz düyməsi ilə saxlayın.',
  },
  {
    q: 'Paketi "Ən Populyar" etdim, köhnəsi niyə görünür?',
    a: 'Sistem bunu avtomatik etmir. Yeni paketi **Ən Populyar** etsəniz, köhnəsini əl ilə tapıb söndürməlisiniz, əks halda bir neçə paket eyni vaxtda "Ən Populyar" görünə bilər.',
  },
  {
    q: 'Müştərinin şifrəsini necə dəyişim?',
    a: 'Müştərilər bölməsində müştərini redaktə edin və **Şifrə** sahəsinə yeni şifrə yazın (min. 8 simvol).\nSahəni boş buraxsanız köhnə şifrə dəyişmir.',
  },
  {
    q: 'Yeni creator (videoqraf) hesabı necə yaradım?',
    a: 'Bunu yalnız **Super Admin** edə bilər: Komanda → **Yeni Üzv** → Rol: **Creator**, sonra Ad Soyad, E-poçt və Şifrə (min. 8 simvol).\nCreator yalnız Layihə Faylları bölməsini görür və yalnız öz yüklədiyi faylları idarə edir. Girişi bağlamaq üçün hesabı Komanda səhifəsindən silin.',
  },
  {
    q: 'Müştəriyə Sorğular və ya Mesajlardan cavab yaza bilərəmmi?',
    a: 'Xeyr. Sorğular və Mesajlar bölmələri yalnız oxumaq və status dəyişmək üçündür, cavab yazmaq olmur.\nMüştəri ilə e-poçt və ya başqa kanaldan əlaqə saxlayın.',
  },
  UPLOAD_PENDING,
  UPLOAD_INTERRUPTED,
  FIND_FILES,
  CAROUSEL_ORDER,
  REVIEW_REPLY,
  REPLACE_BLOCKED,
  VIDEO_RETENTION,
  NOTICE_MAIL,
  CATEGORIES,
  SHARE_LINK,
  DOWNLOAD_ALL,
  HIGHLIGHT_ADD,
  HIGHLIGHT_ARRANGE,
  HIGHLIGHT_DOWNLOAD,
];

export const CREATOR_FAQ: FaqEntry[] = [
  {
    q: 'Müştəri üçün fayl necə yükləyirəm?',
    a: 'Layihə Faylları səhifəsində **Fayl Əlavə Et** düyməsi:\n1. Başlıq, Müştəri, Növ və Tarixi doldurun (hamısı məcburidir).\n2. Faylları seçin (bir neçə ola bilər). Video kateqoriyasında kover şəkli də seçmək olar.\n3. Saxlayın, fayllar arxa planda yüklənir.\nEyni anda ən çox 3 yükləmə ola bilər, hər birinin öz faiz kartı var.\n**Vacib:** başqa səhifəyə keçə bilərsiniz, amma yükləmə bitənə qədər tabı bağlamayın və yeniləməyin.',
  },
  {
    q: 'Müştərinin rəyini harada görürəm?',
    a: 'Müştəri sizin yüklədiyiniz fayla rəy yazanda, faylın yanında **Rəy** çipi görünür (cavab gözləyəndə narıncı, cavablanıbsa mavi). Üzərinə klikləyəndə müştərinin yazdığı mətn açılır, altından cavab yaza bilərsiniz.',
  },
  REVIEW_REPLY,
  UPLOAD_PENDING,
  UPLOAD_INTERRUPTED,
  FIND_FILES,
  CAROUSEL_ORDER,
  REPLACE_BLOCKED,
  VIDEO_RETENTION,
  {
    q: 'Yüklədiyim faylı necə dəyişim və ya silim?',
    a: 'Cədvəldə öz faylınızı redaktə edə (yeni fayl, başlıq, müştəri, növ, tarix) və silə bilərsiniz.\n- Silmə təsdiq pəncərəsi ilə olur və geri qaytarılmır.\n- Statusu əl ilə dəyişmək olmur, yükləmədən sonra avtomatik dəyişir.',
  },
  {
    q: 'Başqasının yüklədiyi faylı niyə görmürəm?',
    a: 'Creator rolunda siyahıda yalnız özünüzün yüklədiyiniz fayllar görünür. Başqa creator-ın və ya adminin faylına baxa, dəyişə və ya silə bilməzsiniz.',
  },
  SHARE_LINK,
  DOWNLOAD_ALL,
  HIGHLIGHT_ADD,
  HIGHLIGHT_ARRANGE,
  HIGHLIGHT_DOWNLOAD,
];

const normalize = (s: string): string =>
  s
    .toLocaleLowerCase('az')
    .replace(/["'?!.,]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export const findFaqAnswer = (faq: FaqEntry[], text: string): string | null => {
  const wanted = normalize(text);
  const hit = faq.find((e) => normalize(e.q) === wanted);
  return hit ? hit.a : null;
};
