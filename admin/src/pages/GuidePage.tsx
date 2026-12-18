import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  FolderOpen,
  Info,
  LayoutDashboard,
  LifeBuoy,
  MessageSquare,
  Package,
  Settings,
  ShieldAlert,
  UserCircle,
  Users,
  Wrench,
} from 'lucide-react';
import Badge from '../components/ui/Badge';

// ── shared building blocks ──────────────────────────────────────────────

const sections = [
  { id: 'giris', icon: ShieldAlert, label: 'Giriş, rollar və menyu' },
  { id: 'dashboard', icon: LayoutDashboard, label: 'İdarəetmə Paneli (Dashboard)' },
  { id: 'portfolio', icon: Briefcase, label: 'Portfolio (layihələr)' },
  { id: 'xidmetler', icon: Wrench, label: 'Xidmətlər' },
  { id: 'paketler', icon: Package, label: 'Paketlər' },
  { id: 'komandamiz', icon: Users, label: 'Komandamız (ictimai)' },
  { id: 'mushteriler', icon: UserCircle, label: 'Müştərilər və ödənişlər' },
  { id: 'fayllar', icon: FolderOpen, label: 'Layihə Faylları (Deliverables)' },
  { id: 'sorgular', icon: LifeBuoy, label: 'Sorğular (Tickets)' },
  { id: 'mesajlar', icon: MessageSquare, label: 'Mesajlar (Inbox)' },
  { id: 'admin-idareetmesi', icon: ShieldAlert, label: 'Komanda (admin idarəetməsi)' },
  { id: 'ayarlar', icon: Settings, label: 'Veb-sayt Ayarları' },
  { id: 'diqqet', icon: AlertTriangle, label: 'Diqqət ediləcək məqamlar' },
];

const Callout = ({
  tone = 'info',
  title,
  children,
}: {
  tone?: 'info' | 'warn' | 'ok';
  title: string;
  children: ReactNode;
}) => {
  const toneMap = {
    info: { border: 'border-l-sky-500', icon: <Info className="h-4 w-4 text-sky-500" />, text: 'text-sky-600' },
    warn: { border: 'border-l-amber-500', icon: <AlertTriangle className="h-4 w-4 text-amber-500" />, text: 'text-amber-600' },
    ok: { border: 'border-l-emerald-500', icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />, text: 'text-emerald-600' },
  }[tone];

  return (
    <div className={`my-4 rounded-xl border border-edge ${toneMap.border} border-l-4 bg-surface-alt/40 p-4`}>
      <div className={`mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide ${toneMap.text}`}>
        {toneMap.icon}
        {title}
      </div>
      <div className="space-y-1.5 text-sm leading-relaxed text-body">{children}</div>
    </div>
  );
};

const FieldTable = ({ rows }: { rows: [ReactNode, ReactNode][] }) => (
  <div className="my-4 overflow-hidden rounded-xl border border-edge">
    <table className="w-full text-sm">
      <tbody>
        {rows.map(([k, v], i) => (
          <tr key={i} className={i === 0 ? '' : 'border-t border-edge-light'}>
            <td className="w-1/3 whitespace-nowrap p-3 align-top font-semibold text-heading">{k}</td>
            <td className="p-3 align-top text-body">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-heading">{children}</strong>;
const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded border border-edge bg-surface-alt px-1.5 py-0.5 font-mono text-[0.85em] text-body">{children}</code>
);

const FaqItem = ({ q, children }: { q: string; children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-2 overflow-hidden rounded-xl border border-edge bg-surface">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-heading"
      >
        {q}
        <span className="text-blue-600">{open ? '–' : '+'}</span>
      </button>
      {open && <p className="px-4 pb-4 text-sm leading-relaxed text-muted">{children}</p>}
    </div>
  );
};

const Section = ({
  id,
  icon: Icon,
  num,
  title,
  children,
}: {
  id: string;
  icon: any;
  num: string;
  title: string;
  children: ReactNode;
}) => (
  <section id={id} className="scroll-mt-24 border-b border-edge-light py-10 last:border-b-0">
    <div className="mb-4 flex items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 ring-1 ring-inset ring-blue-500/20">
        <Icon className="h-4.5 w-4.5" />
      </div>
      <div>
        <span className="block text-[11px] font-semibold uppercase tracking-widest text-muted">Bölmə {num}</span>
        <h2 className="text-xl font-semibold text-heading">{title}</h2>
      </div>
    </div>
    <div className="space-y-3 text-sm leading-relaxed text-body">{children}</div>
  </section>
);

// ── page ─────────────────────────────────────────────────────────────────

export const GuidePage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-heading">Admin Panel — İstifadə Təlimatı</h1>
        <p className="max-w-3xl text-sm text-muted">
          Bu səhifə admin panelinin bütün bölmələrini, hər düymənin nə etdiyini və diqqət ediləcək məqamları
          ətraflı izah edir. Yeni komanda üzvləri üçün istinad sənədidir.
        </p>
      </div>

      <nav className="rounded-2xl border border-edge bg-surface p-5 shadow-sm">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-faint">İçindəkilər</h2>
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted transition hover:bg-surface-hover hover:text-heading"
              >
                <span className="text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
                <s.icon className="h-3.5 w-3.5 shrink-0" />
                {s.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="rounded-2xl border border-edge bg-surface px-6 shadow-sm">
        {/* 01 — GİRİŞ */}
        <Section id="giris" icon={ShieldAlert} num="01" title="Giriş, rollar və menyu">
          <p>
            Admin panelə <Code>/login</Code> ünvanından e-poçt və şifrə ilə daxil olunur. Yalnız rolu{' '}
            <Code>ADMIN</Code>, <Code>SUPER_ADMIN</Code> və ya <Code>CREATOR</Code> olan hesablar panelə
            buraxılır — müştəri (portal) hesabı ilə daxil olmağa cəhd etsəniz, sistem sizi dərhal çıxarıb
            bildiriş göstərəcək: <em>"Yalnız komanda üzvləri bu panelə daxil ola bilər."</em>
          </p>
          <Callout tone="info" title="Üç rol var">
            <p>
              <B>Admin</B> — gündəlik iş üçün bütün əməliyyat bölmələrinə (Portfolio, Xidmətlər, Paketlər,
              Müştərilər, Layihə Faylları, Sorğular, Mesajlar, Ayarlar) tam giriş var.
            </p>
            <p>
              <B>Super Admin</B> — yuxarıdakı hər şeyə əlavə olaraq, yalnız Super Admin-ə görünən{' '}
              <B>"Komanda"</B> bölməsindən yeni admin və creator hesabları yarada və silə bilir (Bölmə 11).
            </p>
            <p>
              <B>Creator</B> (videoqraf) — məhdud rol. Panelə girəndə yalnız <B>"Layihə Faylları"</B> bölməsini
              görür və müştərilərə fayl yükləyə bilir. Ödənişlərə, müştəri e-poçtlarına, mesajlara, ayarlara və
              digər bölmələrə girişi yoxdur (Bölmə 08-in sonunda ətraflı).
            </p>
          </Callout>
          <p>
            Sol menyu (mobil cihazda yuxarı sağdakı ☰ ikonundan açılır) bütün bölmələrə keçidi göstərir. Yuxarı
            sağda (və mobil paneldə) günəş/ay ikonu ilə <B>tünd/açıq rejim</B> arasında keçid edə bilərsiniz —
            seçim yadda saxlanılır. Sol menyunun aşağısında <B>"Çıxış"</B> düyməsi var.
          </p>
          <p>
            <B>Mesajlar</B> menyu bəndinin yanında qırmızı rəqəm görsəniz — bu, oxunmamış sayt mesajlarının
            sayıdır (Bölmə 10).
          </p>
          <Callout tone="info" title="Köməkçi (Kömək düyməsi)">
            <p>
              Sağ aşağıdakı kiçik robot (<B>"Kömək"</B>) düyməsi çat pəncərəsini açır. Kontenti örtməsin deyə yarı şəffafdır, üzərinə gələndə tam görünür. Orada panelin necə işlədiyi barədə
              Azərbaycan dilində sual yaza bilərsiniz (məsələn "Müştəriyə paketi necə təyin edim?"). Tez-tez
              verilən suallar <B>hazır düymələr</B> kimi göstərilir və cavabı dərhal verir; digər suallara
              süni intellekt (AI) cavab verir və cavabın altında <B>"AI cavabı"</B> yazılır. Köməkçi
              yalnız bu təlimata əsasən <B>izah edir</B> — panelə heç bir əməliyyat icra etmir. Səhv edə bilər,
              vacib əməliyyatlardan əvvəl bu səhifəyə baxın. Söhbət yalnız brauzerdə qalır, səhifəni yeniləyəndə
              silinir. Sual limiti var (dəqiqədə 6, gündə 100 sual).
            </p>
          </Callout>
        </Section>

        {/* 02 — DASHBOARD */}
        <Section id="dashboard" icon={LayoutDashboard} num="02" title="İdarəetmə Paneli (Dashboard)">
          <p>
            Panelə daxil olanda ilk açılan səhifədir (<Code>/</Code>). Yalnız <B>məlumat göstərir</B>, heç bir
            əməliyyat düyməsi yoxdur:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>4 statistik kart: Ümumi Layihələr, Aktiv Xidmətlər, Ümumi Müştərilər, Oxunmamış Mesajlar.</li>
            <li>"Son Mesajlar" cədvəli — ən son sayt mesajlarının qısa siyahısı (ad, mesaj, status, tarix).</li>
          </ul>
          <p>
            Bu cədvəldəki mesaja klikləmək heç nə etmir — mesaja cavab vermək və ya oxunmuş kimi işarələmək
            üçün <B>Mesajlar</B> bölməsinə keçməlisiniz (Bölmə 10).
          </p>
        </Section>

        {/* 03 — PORTFOLIO */}
        <Section id="portfolio" icon={Briefcase} num="03" title="Portfolio (layihələr)">
          <p>
            Bu bölmə saytda "Portfolio" kimi göstərilən — müştərilərə nümayiş üçün olan iş nümunələrini (case
            study) idarə edir. Diqqət: bu, müştərilərin öz fayllarının olduğu "Layihə Faylları" bölməsi ilə{' '}
            <B>eyni şey deyil</B> (bax Bölmə 08).
          </p>

          <h3 className="pt-2 text-base font-semibold text-heading">Kateqoriyalar</h3>
          <p>Səhifənin yuxarısında kateqoriya çipləri var:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Yeni kateqoriya — sahəyə ad yazıb <B>"Əlavə Et"</B> basın.</li>
            <li>Redaktə — qələm ikonu, ad dəyişib Enter və ya <B>"Yadda Saxla"</B>.</li>
            <li>
              Silmək — X ikonu, təsdiq pəncərəsi açılır. <Callout tone="warn" title="Xəbərdarlıq">
                <p>Kateqoriyanı silsəniz, ona aid bütün layihələr kateqoriyasız qalır (layihələr silinmir).</p>
              </Callout>
            </li>
          </ul>

          <h3 className="pt-2 text-base font-semibold text-heading">Layihələr cədvəli</h3>
          <p>
            Hər sətirdə: şəkil, başlıq, kateqoriya, <B>"Seçilmiş"</B> (ana səhifədə göstərilsin) və{' '}
            <B>"Dərc edilib"</B> açar-düymələri (toggle) var — bunlara toxunduqda dəyişiklik <B>dərhal</B> tətbiq
            olunur, ayrıca yadda saxlamaq lazım deyil.
          </p>

          <h3 className="pt-2 text-base font-semibold text-heading">"Yeni Layihə" / redaktə pəncərəsi</h3>
          <FieldTable
            rows={[
              ['Başlıq', 'Məcburi.'],
              ['Kateqoriya', 'Siyahıdan seçim, məcburi deyil.'],
              [
                'Şəkil (Thumbnail)',
                'JPEG/PNG/WEBP. Redaktə zamanı yeni fayl seçməsəniz, mövcud şəkil olduğu kimi qalır.',
              ],
              ['YouTube ID/link', 'Köhnə üsul — sadəcə mətn sahəsi. Aşağıdakı video yükləmə üsulu tövsiyə olunur.'],
              ['Canlı layihə linki', 'Saytda "Canlı Bax" düyməsinin apardığı xarici ünvan.'],
              [
                'Showcase Video',
                'MP4/MOV faylı — aşağıda ətraflı izah olunan arxa-fon yükləmə sistemi ilə işləyir.',
              ],
              ['Təsvir', 'Məcburi.'],
              ['İl', 'Rəqəm, məcburi deyil.'],
              ['Dərc edilsin / Ana səhifədə göstərilsin', 'İki açar-düymə.'],
            ]}
          />

          <Callout tone="info" title="Video yükləmə necə işləyir">
            <p>
              Video seçib <B>"Yadda Saxla"</B> basdıqda, mətn məlumatları dərhal saxlanılır və pəncərə{' '}
              <B>bağlanır</B> — video isə arxa planda, ayrıca yüklənir. Ekranın küncündə üzən bir{' '}
              <B>irəliləyiş göstəricisi (progress pill)</B> görünür, faizini göstərir.
            </p>
            <p>
              Bu göstərici <B>bütün admin panel boyunca sizi izləyir</B> — başqa səhifəyə keçsəniz belə
              yoxa çıxmır, yükləmə arxa planda davam edir. Yükləmə bitəndən ~15 saniyə sonra göstərici özü
              yoxa çıxır.
            </p>
            <p>
              Video hələ emal olunarkən (server tərəfdə sürətli-başlanğıc/720p emalı) səhifəni bağlasanız
              brauzer sizi xəbərdar edəcək — <B>yükləmə bitənə qədər səhifəni bağlamayın və ya yeniləməyin.</B>
            </p>
            <p>
              Mövcud videosu olan layihəni açsanız, kiçik önizləmə və status görünür; <B>"Videonu sil"</B>{' '}
              düyməsi ilə videonu tamamilə silə bilərsiniz.
            </p>
          </Callout>

          <p>
            Silmək üçün zibil qutusu ikonu — təsdiqdən sonra layihə <B>həmişəlik</B> silinir.
          </p>
        </Section>

        {/* 04 — XİDMƏTLƏR */}
        <Section id="xidmetler" icon={Wrench} num="04" title="Xidmətlər">
          <p>Saytda göstərilən xidmət kartlarını (ikon + başlıq + təsvir) idarə edir.</p>
          <FieldTable
            rows={[
              ['İkon', '15 hazır ikondan biri seçilir (məsələn Megaphone, Video, Globe...).'],
              ['Başlıq / Təsvir', 'Hər ikisi məcburi.'],
              ['Sıra', 'Rəqəm — saytda göstərilmə ardıcıllığını təyin edir (kiçikdən böyüyə).'],
              ['Aktiv', 'Açar-düymə — cədvəldə də dərhal dəyişdirilə bilər, ayrı yadda saxlamaq lazım deyil.'],
            ]}
          />
          <p>Bu bölmədə fayl/şəkil yükləmək lazım deyil — ikonlar hazır dəst içindən seçilir.</p>
          <p>Silmək — zibil qutusu ikonu, təsdiqdən sonra həmişəlik silinir.</p>
        </Section>

        {/* 05 — PAKETLƏR */}
        <Section id="paketler" icon={Package} num="05" title="Paketlər">
          <p>Saytda göstərilən qiymət/plan paketlərini idarə edir.</p>
          <FieldTable
            rows={[
              ['Ad / Təsvir / Qiymət', 'Qiymət sərbəst mətndir (məs. "200 AZN-dən"), rəqəm formatı tələb olunmur.'],
              [
                'Üstünlüklər (Features)',
                'Sərbəst siyahı — "Əlavə Et" ilə yeni sətir, hər sətrin yanındakı X ilə silinir. Boş sətirlər saxlanmır.',
              ],
              ['Showcase Video', 'Portfolio bölməsindəki ilə eyni arxa-fon yükləmə sistemi (yuxarı bax).'],
              [
                '"Ən Populyar" işarəsi',
                'Açar-düymə. Panel xəbərdarlıq göstərir ki, yalnız bir paket "Ən Populyar" ola bilər — lakin bunu sistem avtomatik təmin etmir. Yeni paketi "Ən Populyar" etsəniz, köhnəsini əl ilə söndürməyi unutmayın.',
              ],
              ['Aktiv', 'Açar-düymə.'],
            ]}
          />
          <Callout tone="warn" title="Diqqət">
            <p>
              "Planı Seç" düyməsinin mətni və linki (müştəri "Əlaqə" səhifəsinə yönləndirilir) panel
              içindən dəyişdirilə bilmir — bu, kod səviyyəsində sabitlənib.
            </p>
          </Callout>
        </Section>

        {/* 06 — KOMANDAMIZ */}
        <Section id="komandamiz" icon={Users} num="06" title="Komandamız (ictimai)">
          <p>
            Saytın "Haqqımızda" səhifəsindəki komanda üzvləri kartlarını idarə edir. Bunu{' '}
            <B>"Komanda"</B> (admin idarəetməsi, Bölmə 11) ilə qarışdırmayın — o, tamamilə fərqli bir bölmədir
            və panelin öz operator hesablarını idarə edir.
          </p>
          <FieldTable
            rows={[
              ['Avatar', 'JPEG/PNG/WEBP şəkil yükləmə, canlı önizləmə ilə.'],
              ['Ad Soyad / Vəzifə', 'Hər ikisi məcburi.'],
              ['Sıra', 'Göstərilmə ardıcıllığı.'],
              ['Aktiv', 'Açar-düymə, dərhal tətbiq olunur.'],
            ]}
          />
        </Section>

        {/* 07 — MÜŞTƏRİLƏR */}
        <Section id="mushteriler" icon={UserCircle} num="07" title="Müştərilər və ödənişlər">
          <p>Müştəri portalına giriş edən hesabları (rol: CLIENT), onların paketini və ödəniş tarixçəsini idarə edir.</p>

          <h3 className="pt-2 text-base font-semibold text-heading">Paket təyin etmək</h3>
          <p>
            Sətirdəki "paket" ikonuna klikləyin — həmin xanada açılan seçim siyahısından paket seçin (və ya
            "Paketi sil" ilə paketi ləğv edin), sonra ✓ ilə təsdiqləyin.
          </p>

          <h3 className="pt-2 text-base font-semibold text-heading">Yeni müştəri / redaktə</h3>
          <FieldTable
            rows={[
              [
                'Ad Soyad, E-poçt',
                'Məcburi, e-poçt formatı yoxlanılır. E-poçt kiçik hərflə saxlanır və müştəri girişdə hərf böyüklüyünə fikir verməli deyil. Eyni e-poçt başqa hesabda varsa saxlanmır və səbəb yazılır. Müştərinin e-poçtu həm giriş ünvanı, həm də silinmə xəbərdarlıqlarının getdiyi ünvandır, ona görə real ünvan yazın və səhvsiz yoxlayın. Müştərini silmək əvəzinə yalnız e-poçtu redaktə edin: silmək bütün fayllarını da silir.',
              ],
              [
                'Şifrə',
                'Yeni müştəri yaradarkən məcburidir (min. 8 simvol). Mövcud müştərini redaktə edərkən bu sahəni boş buraxsanız, köhnə şifrə dəyişmir.',
              ],
              ['Paket', 'Yalnız yeni müştəri yaradarkən burada seçilə bilər.'],
            ]}
          />

          <h3 className="pt-2 text-base font-semibold text-heading">Ödəniş əlavə etmək</h3>
          <p>
            Sətirdəki "+" ikonu sizi ayrıca <Code>/payments/new</Code> səhifəsinə aparır (müştəri əvvəlcədən
            seçilmiş olur):
          </p>
          <FieldTable
            rows={[
              ['Müştəri', 'Axtarışlı seçim (əvvəlcədən doldurula bilər).'],
              ['Məbləğ (AZN)', 'Məcburi.'],
              [
                'Ödəniş tarixi / Növbəti ödəniş tarixi',
                'Ödəniş tarixini dəyişdikdə, növbəti ödəniş tarixi avtomatik olaraq bir ay sonrasına təyin olunur (ay sonu tarixləri düzgün hesablanır). İstəsəniz əl ilə dəyişə bilərsiniz.',
              ],
              [
                'Qaimə (PDF)',
                'Yalnız PDF qəbul olunur. Yükləndikdən sonra faylın adı yaşıl çipdə görünür, "Sil" ilə silinib yenidən yüklənə bilər.',
              ],
              ['Admin qeydi', 'Daxili qeyd, müştəriyə göstərilmir.'],
            ]}
          />

          <h3 className="pt-2 text-base font-semibold text-heading">Ödəniş tarixçəsi</h3>
          <p>
            Cədvəldəki ödəniş sayı rəqəminə klikləyin — həmin müştərinin bütün ödənişləri (tarix, məbləğ,
            növbəti tarix) siyahı şəklində açılır, hər sətirdə silmək düyməsi var.
          </p>

          <h3 className="pt-2 text-base font-semibold text-heading">Paylaşım linki</h3>
          <p>
            Sətirdəki <B>zəncir</B> ikonu müştərinin paylaşım linkini açır (Layihə Fayllarında faylın sətrindəki
            zəncir ikonu da eyni pəncərədir). Müştəri bu linklə login olmadan portaldakı kimi işləyir: postlara,
            videolara və highlight-lara baxır, rəy yazır, redaktə edir və silir, komandanın cavabını görür, faylları
            və ZIP-i endirir, <B>Message</B> düyməsi ilə komandaya mesaj göndərir. Ödənişlər linkdə görünmür.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <B>Müddət:</B> link yaradanda <B>Müddətsiz</B> (defolt) və ya <B>30 gün</B> seçilir.
            </li>
            <li>
              Mövcud linkdə müddəti dəyişmək linkin ünvanını dəyişmir. Vaxtı keçmiş link də belə yenidən açılır,
              müştəriyə yeni link göndərmək lazım deyil.
            </li>
            <li>
              Linkin altında status görünür: <B>Aktiv</B> (və ya neçə gün qalıb) / <B>Vaxtı bitib</B>, yanında{' '}
              <B>Son baxış</B> (müştərinin linki sonuncu dəfə açdığı vaxt) və ya "Hələ açılmayıb".
            </li>
            <li>
              Siyahıda zəncir ikonunun küncündəki kiçik nöqtə: yaşıl — link işləyir, boz — vaxtı bitib, nöqtə
              yoxdursa link yoxdur. İkonun üzərinə gələndə status yazılır.
            </li>
            <li>
              <B>Ləğv et</B> linki dərhal bağlayır. Sonra lazım olsa "Link yarat" ilə yeni link yaradılır, onun
              ünvanı fərqli olur.
            </li>
          </ul>
          <Callout tone="info" title="Link açar kimidir">
            <p>
              Linki olan hər kəs müştərinin adından rəy və mesaj yaza bilər. Linki yalnız müştəriyə göndərin.
              Şübhə olsa, ləğv edib yenisini yaradın.
            </p>
          </Callout>

          <Callout tone="warn" title="Müştərini silmək">
            <p>
              Bu əməliyyat geri qaytarıla bilməz — müştəri hesabı, ona bağlı məlumatlar və{' '}
              <B>onun bütün videoları və faylları</B> (Layihə Faylları, 720p nüsxələr, kover şəkilləri) yaddaşdan
              həmişəlik silinir. Silməzdən əvvəl lazımi faylları endirdiyinizdən əmin olun.
            </p>
          </Callout>
        </Section>

        {/* 08 — FAYLLAR */}
        <Section id="fayllar" icon={FolderOpen} num="08" title="Layihə Faylları (Deliverables)">
          <p>
            Panelin ən mürəkkəb bölməsi — müştərilərə aylıq təhvil verilən material fayllarını (foto/video)
            idarə edir. İki alt-tab var: <B>"Layihə Faylları"</B> və <B>"Önə Çıxanlar (Highlights)"</B>.
          </p>

          <h3 className="pt-2 text-base font-semibold text-heading">Növ (kateqoriya) idarəsi</h3>
          <p>
            Növlər (məs. Post, Video) <B>"Fayl Əlavə Et"</B>in yanındakı <B>"Kateqoriyalar"</B> düyməsi ilə açılan
            pəncərədə idarə olunur (yalnız admin görür). Hər sətirdə növün adı, neçə faylda işləndiyi, qələm
            (redaktə) və zibil qutusu (silmək) var.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <B>Yeni növ:</B> aşağıdakı sahəyə ad yazıb <B>"Əlavə et"</B> basın. Çıxan pəncərədə{' '}
              <B>"Bu kateqoriyada nə paylaşacaqsınız?"</B> sualına <B>Şəkillər</B> və ya <B>Videolar</B> seçin, seçən
              kimi növ yaranır (pəncərəni bağlasanız yaranmır). Videolar seçilən növdə kover şəkli əlavə etmək olur.
            </li>
            <li>
              <B>Redaktə:</B> qələm ilə adı və Şəkillər/Videolar seçimini istənilən vaxt dəyişmək olar.
            </li>
            <li>
              <B>Silmək:</B> yalnız heç bir faylda işlənməyən növ silinir. Faylı olan növün zibil qutusu
              söndürülüb — əvvəl həmin faylların növünü başqasına dəyişin.
            </li>
          </ul>

          <h3 className="pt-2 text-base font-semibold text-heading">Fayllar cədvəli</h3>
          <p>
            Cədvəlin üstündəki axtarış qutusu <B>müştəri adı, e-poçt və fayl başlığı</B> üzrə axtarır (creator
            e-poçtla axtara bilmir). <B>Sıralamaq</B> üçün istənilən sütun başlığına basın (Müştəri, Başlıq, Növ,
            Status, Əlavə olunub): ikinci basış istiqaməti dəyişir, aktiv sütunda ox görünür. <B>Süzmək</B>{' '}
            üçün Müştəri, Növ, Status və Əlavə olunub başlıqlarındakı kiçik huni ikonuna basın (aktiv filtrdə ikon
            mavi olur). Status hunisində "Gözləmədə qalıb", "Müştəri rəyi var" və "Saxlama müddəti" (Silinəcək, Müştəridən
            gizlədilib, Faylı silinib) da var, Əlavə olunub hunisində tarix
            aralığı və Bu gün, Son 7 gün, Bu ay düymələri. Aktiv filtrlər cədvəlin üstündə çip kimi görünür, ✕ ilə
            tək-tək, "Hamısını təmizlə" ilə hamısı silinir. Cədvəlin altında "Səhifədə" ilə sətir sayını (50, 100, 150,
            200) və Əvvəlki/Növbəti düymələrini seçirsiniz. Telefonda başlıqlar gizlidir, ona görə axtarışın yanındakı{' '}
            <B>"Filtr / Sırala"</B> düyməsi eyni seçimləri açır. Emal müddətini (məs. "Emal müddəti: 3 dəq 10 san")
            görmək üçün Status nişanının üzərinə gətirin. Status sütununda 5 mümkün vəziyyət var:
          </p>
          <div className="my-3 flex flex-wrap gap-2">
            <Badge variant="warning">Gözləmədə</Badge>
            <Badge variant="info">Hazırlanır</Badge>
            <Badge variant="success">Hazırdır</Badge>
            <Badge variant="danger">Xəta</Badge>
            <Badge variant="default">Arxivlənib</Badge>
          </div>
          <Callout tone="warn" title="Yükləmə yarımçıq qalıbsa">
            <p>
              Yükləmə kəsilərsə (səhifə bağlanıb, internet gedib, kompüter yatıb), qeyd faylsız <B>Gözləmədə</B>{' '}
              qalır. Sistem bunu özü görür və statusun altında nə baş verdiyini və nə etmək lazım olduğunu yazır:
            </p>
            <p>
              <B>Yüklənir… 45%</B> — yükləmə gedir (başqa kompüterdən də görünür). Səhifəni bağlamayın, bitənə
              qədər gözləyin.
            </p>
            <p>
              <B>Yükləmə dayanıb</B> — bir neçə dəqiqədir siqnal yoxdur. <B>"Yenidən yüklə"</B> ilə faylı yenidən
              seçin.
            </p>
            <p>
              <B>Fayl yüklənib, emal başlamayıb</B> — fayl serverdədir, yalnız təsdiq çatmayıb. <B>"Emalı
              başlat"</B> basın, yenidən yükləmək lazım deyil.
            </p>
            <p>
              <B>Yükləmə ləğv edildi</B> — 6 saat dayanmış yükləmənin yarımçıq hissələri avtomatik ləğv olunur və
              səbəb sətirdə yazılır. Faylı yenidən yükləyin.
            </p>
            <p>
              Belə sətirlər sarı rənglə işarələnir və səhifənin yuxarısında <B>"N yükləmə diqqət tələb edir"</B>{' '}
              zolağı çıxır ("Göstər" yalnız onları göstərir; Status hunisində də "Yükləmə problemi olanlar" var).
              Admin bütün yükləmələri və kimin yüklədiyini görür, creator yalnız öz yükləmələrini. Tam yüklənmiş
              fayl heç vaxt avtomatik silinmir; sətri silsəniz, yarımçıq yükləmə də silinir. Köhnə sətirlərdə və
              kiçik fayllarda isə 2 saatdan çox gözləyəndə qırmızı "Gözləmədə qalıb" çipi görünür: faylı yenidən
              yükləyin.
            </p>
          </Callout>
          <p>
            Müştəri həmin fayla rəy yazıbsa, <B>"Rəy"</B> çipi görünür: cavab gözləyəndə narıncı, cavab yazılıbsa
            mavi. Klikləyəndə müştərinin rəyi açılır; altındakı <B>"Cavabınız"</B> sahəsinə yazıb{' '}
            <B>"Cavabı göndər"</B> basın, müştəri bunu portalda <B>"ONE Agency cavabı"</B> kimi görür. Cavab
            sahəsini boş göndərsəniz, cavab silinir. Cavabsız rəylərin sayı menyuda "Layihə Faylları"nın yanında
            görünür (2 dəqiqədən bir yenilənir). Müştəri rəyini silərsə, cavab tək qalır; cavab verilmiş rəyi
            müştəri redaktə edə bilməz, yalnız silə bilər. Faylı yeni fayl yükləməklə əvəz etsəniz, rəy və cavab
            silinir; emal gedərkən müştəri köhnə faylı görməyə davam edir.
          </p>

          <h3 className="pt-2 text-base font-semibold text-heading">Videoların saxlanma müddəti (60 gün)</h3>
          <p>
            Video ilk dəfə <B>Hazırdır</B> olandan (müştəri portalında göründüyü andan) <B>60 gün</B> sonra müştəridən
            gizlənir, daha <B>7 gün</B> sonra (67-ci gün) faylları (video, 720p önizləmə, kover) serverdən birdəfəlik
            silinir. Faylı əvəz etmək müddəti uzatmır, saat ilk "Hazırdır" anından sayılır. Şəkil və dizayn faylları
            silinmir. Statusun altında kiçik yazı vəziyyəti göstərir: "X gün sonra silinəcək", sonra "Müştəridən
            gizlədilib · fayllar X gün sonra silinir", sonda sətir solğun olur və "Fayl silinib (tarix)" yazılır. Belə
            sətirlər siyahının sonunda görünür, ayrıca tapmaq üçün Status hunisindəki "Saxlama müddəti" seçimindən
            istifadə edin. Qeydin özü (başlıq, müştəri, rəy) qalır.
          </p>
          <p>
            Müştəriyə <B>mail xəbərdarlığı</B> gedir: video silinməzdən (müştəri üçün əlçatmaz olmazdan) <B>3 gün</B> əvvəl,
            hər video üçün bir mail. Silinmə vaxtları bir-birinə 5 gün yaxın olan videolar mail sayını azaltmaq üçün bir
            mailə yığılır (maildə hər videonun öz tarixi və saatı yazılır), gündə ən çox bir mail, Bakı vaxtı ilə 10:00–20:00 arası. Müştərinin
            e-poçtu <Code>@ourneweye.com</Code> olarsa və ya real deyilsə mail getmir: Müştərilər siyahısında e-poçtun
            altında "Real e-poçt deyil, xəbərdarlıq getməyəcək", Layihə Faylları siyahısında isə gizlənməsinə 14 gün
            qalan videoda "Müştərinin real e-poçtu yoxdur" yazılır. Real e-poçt yazılan kimi müştəriyə bir dəfə
            "ONE Agency ailəsinə xoş gəlmisiniz" maili gedir (portalın bölmələri, giriş və 60 günlük qayda barədə). Mail çatmayanda (ünvan səhvdir) e-poçtun altında qırmızı "Mail
            çatmadı" yazılır, e-poçtu düzəldəndə yazı silinir.
          </p>
          <Callout tone="warn" title="Gizlədilmiş videoya yeni fayl yüklənmir">
            <p>
              Müştəridən gizlədilmiş və ya faylları silinmiş videoya yeni fayl yükləmək olmur. Lazımdırsa{' '}
              <B>Yeni Fayl</B> ilə yeni qeyd yaradın. Gizlədilmiş video 7 gün ərzində admin paneldə hələ endirilə
              bilər. Silinmiş fayllar geri qaytarılmır, ona görə müştəriyə vaxtında endirməyi xatırladın.
            </p>
          </Callout>

          <h3 className="pt-2 text-base font-semibold text-heading">"Yeni Fayl" / redaktə pəncərəsi</h3>
          <FieldTable
            rows={[
              ['Başlıq, Müştəri, Növ, Tarix', 'Hamısı məcburi. Tarix seçdikdə avtomatik ay/il-ə çevrilir.'],
              [
                'Müştəriyə qeyd',
                'İstəyə bağlı, ən çox 2000 simvol. Müştəri bu mətni portalda materialın altında görür; boş qalarsa "Yeni material çatdırıldı!" yazılır.',
              ],
              [
                'Fayllar',
                'Birdən çox fayl seçilə bilər. Seçilən fayllar şəkil kimi görünür; karusel üçün onları sürüşdürüb sıraya düzün (telefonda basıb saxlayın), fayllar bu sırada yüklənir. Böyük baxmaq üçün şəklin küncündəki ⤢ düyməsinə basın; videonun küncündəki ▶ onu elə xananın içində oynadır.',
              ],
              [
                'Kover şəkli',
                'Video növü seçiləndə və ya seçilən fayl video olanda görünür. Yükləməsəniz, sistem videodan avtomatik kadr çəkib kover kimi istifadə edir.',
              ],
            ]}
          />

          <Callout tone="info" title="Fayl yükləmə necə işləyir">
            <p>
              Mətn məlumatları saxlanıldıqdan sonra pəncərə bağlanır və fayl(lar) arxa planda yüklənir — sağ
              alt küncdə irəliləyiş göstəricisi görünür.
            </p>
            <p>
              Eyni anda <B>ən çox 3 yükləmə</B> göndərə bilərsiniz: hər birinin öz kartı və öz faizi olur, biri
              bitəndə yalnız öz kartı bağlanır. 4-cü yükləməni başlatmaq üçün əvvəlkilərdən birinin bitməsini
              gözləyin.
            </p>
            <p>
              Fayl yüklənərkən və yüklənəndən sonra emal olunarkən (status <B>Hazırlanır</B>, 1–5 dəqiqə) həmin
              qeydin <B>redaktə (qələm) və silmə düymələri söndürülür</B>: üzərinə gətirəndə səbəb yazılır, cədvəldə
              statusun altında "Fayl yüklənir… 43%" və ya "Emal gedir" görünür. Bitəndən sonra düymələr açılır.
              Yükləmə gedərkən "Çıxış" düyməsini basarsanız, panel əvvəlcə xəbərdarlıq edir.
            </p>
            <p>
              50 MB-dan böyük videolar birbaşa yaddaş sisteminə (S3) yüklənir; 20 MB-dan böyük olanlar isə
              hissə-hissə (multipart, paralel) yüklənir — bu, böyük fayllar üçün daha etibarlıdır və şəbəkə
              kəsilsə avtomatik təkrar cəhd edir.
            </p>
            <Callout tone="warn" title="Vacib">
              <p>
                Yükləmə davam edərkən panelin <B>başqa səhifələrinə keçə bilərsiniz</B> — irəliləyiş göstəricisi
                küncdə qalır və yükləmə arxa planda davam edir. Amma brauzer tabını <B>bağlamayın və
                yeniləməyin</B> (F5): bu, yükləməni dayandırır. "Yükləndi ✓" yazısını görənə qədər gözləyin. Dayanarsa
                sətirdə nə etmək lazım olduğu yazılır (yuxarıdakı "Yükləmə yarımçıq qalıbsa" bölməsi).
              </p>
            </Callout>
          </Callout>

          <h3 className="pt-2 text-base font-semibold text-heading">Fayla baxmaq</h3>
          <p>
            Cədvəldə başlığa klikləyin — tam ekran önizləmə açılır (video/şəkil), birdən çox fayl varsa
            aşağıda kiçik önizləmə zolağından fayllar arasında keçid edə bilərsiniz. <B>"Yüklə"</B> düyməsi
            baxdığınız faylın orijinal versiyasını endirir. Birdən çox fayl varsa düymə menyu açır:
            <B>"Bu faylı yüklə"</B> və <B>"Hamısını yüklə (ZIP)"</B> (ən çox 30 fayl və 200 MB, aşarsa
            faylları ayrı-ayrılıqda yükləyin). Köhnə, çox şəkilli postlarda yalnız ilk şəklin orijinalı
            saxlanıb, qalanları kiçildilmiş nüsxə kimi endirilir. Müştəri də eyni menyunu öz portalında görür.
            Bağlamaq üçün × və ya Esc.
          </p>

          <h3 className="pt-2 text-base font-semibold text-heading">Önə Çıxanlar (Instagram Highlights)</h3>
          <p>
            Müştərinin profilində görünən dairələrdir. Müştəri dairəyə basanda içindəki şəkillər
            story kimi tam ekranda açılır. Müştərini seçirsiniz, onun highlight-ları dairələr kimi görünür
            (kover, başlıq, şəkil sayı). Müştəri seçimində hər adın yanında neçə highlight olduğu yazılıb.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <B>Yeni highlight:</B> "Yeni highlight" dairəsinə basın. Açılan pəncərədə başlıq yazın (maks. 30 simvol),
              şəkilləri əlavə edin və <B>"Yadda saxla"</B>ya basın.
            </li>
            <li>
              <B>Redaktə:</B> dairəyə basın (kənarındakı ✎ nişanı bunu göstərir), eyni pəncərə açılır. Başlığı, şəkilləri, sırasını və koveri dəyişib
              "Yadda saxla"ya basın. Telefonda pəncərə tam ekran açılır.
            </li>
            <li>
              <B>Şəkil əlavə etmək:</B> "Şəkil əlavə et"ə basıb bir neçə şəkli birdən seçin və ya şəkilləri
              pəncərəyə sürüşdürüb atın. Yalnız şəkil (JPG, PNG, WEBP, HEIC), hər biri ən çox 10 MB.
              Şəkillər arxa fonda yüklənir, yükləmə gedərkən "Yadda saxla" gözləyir.
              Bir highlight-da <B>ən çox 30</B> şəkil, bir müştəridə <B>ən çox 20</B> highlight ola bilər.
              Video hələ dəstəklənmir.
            </li>
            <li>
              <B>Sıra:</B> şəkli sürüşdürüb yerini dəyişin (telefonda şəkli uzun basıb sürüşdürün; klaviatura ilə
              şəkli fokuslayıb Boşluq və ox düymələri). Highlight dairələrinin sırasını da sürüşdürərək dəyişirsiniz,
              bu halda aşağıda çıxan zolaqda "Yadda saxla"ya basın.
            </li>
            <li>
              <B>Kover:</B> dairənin üzündə görünən şəkildir. Defolt birinci şəkildir. Başqa şəkli seçmək üçün
              şəklin üzərindəki <B>⋯</B> menyusundan "Kover et"i seçin.
            </li>
            <li>
              <B>Endirmək:</B> şəklin ⋯ menyusundan "Yüklə" (yalnız yadda saxlanmış şəkillər). Bütün şəkillər
              üçün "Şəkillər" başlığının sağındakı "Hamısını yüklə (ZIP)". ZIP-də kover faylının adında "-kover" var.
              Müştəri də öz portalında və paylaşım linkində story-dəki <B>↓</B> düyməsi ilə bu şəkli, koveri və ya
              hamısını (ZIP) endirir. Yeni yüklənən şəkillər orijinal keyfiyyətdə endirilir.
            </li>
            <li>
              <B>Şəkli silmək:</B> ⋯ menyusundan "Sil". Şəkil yalnız qaralamadan çıxır, "Yadda saxla"dan sonra
              həqiqətən silinir. "Ləğv et" onu geri qaytarır.
            </li>
            <li>
              <B>Highlight-ı silmək:</B> dairənin sağ-yuxarı küncündəki <B>×</B> düyməsi (sürətli yol) və ya
              redaktə pəncərəsinin sol altındakı "Highlight-ı sil". Hər ikisində təsdiq soruşulur, təsdiqdən sonra
              highlight şəkillərlə birlikdə dərhal silinir. Geri qaytarılmır.
            </li>
            <li>
              <Callout tone="info" title="Yadda saxlamayana qədər müştəri heç nə görmür">
                <p>
                  Pəncərədəki hər şey qaralamadır. "Yadda saxla"ya basanda hamısı birdən yazılır (ya hamısı, ya heç nə).
                  "Ləğv et", ×, Esc və ya kənara klik dəyişiklik varsa soruşur: "Redaktəyə qayıt" və ya "Çıx, dəyişiklikləri at".
                  Eyni highlight-ı başqası dəyişibsə "Bu highlight başqa yerdə dəyişdirilib. Səhifəni yeniləyin." çıxır,
                  heç nə üstünə yazılmır. Yadda saxlanmamış yüklənmiş şəkillər 24 saatdan sonra özü silinir.
                </p>
              </Callout>
            </li>
          </ul>

          <h3 className="pt-2 text-base font-semibold text-heading">Creator (videoqraf) üçün görünüş</h3>
          <p>
            Creator rolunda olan istifadəçi eyni "Layihə Faylları" səhifəsini görür, amma məhdud variantda:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Yükləmə eynidir: <B>"Fayl Əlavə Et"</B> ilə istənilən müştəri üçün yeni fayl yaradıb yükləyə bilər.
              Müştəri seçiminin altında e-poçt göstərilmir, yalnız ad.
            </li>
            <li>
              Siyahıda <B>yalnız özünün yüklədiyi</B> fayllar görünür. Başqa creator-ın və ya adminin
              yüklədiyinə baxa, dəyişə və ya silə bilməz.
            </li>
            <li>
              Öz fayllarını redaktə edə (yeni fayl yükləyə, başlıq/müştəri/növ/tarixi dəyişə) və silə bilər.
              Statusu əl ilə dəyişmək olmur, status yükləmədən sonra avtomatik dəyişir.
            </li>
            <li>
              Müştəri rəy yazanda creator öz faylının yanında <B>"Rəy"</B> işarəsini görür, rəyi oxuya və ona
              cavab yaza bilir. Menyuda "Layihə Faylları"nın yanındakı say yalnız öz fayllarının cavabsız
              rəylərini göstərir.
            </li>
            <li>
              <B>Önə Çıxanlar</B> və <B>müştərinin paylaşım linki</B> ilə də işləyə bilər (baxmaq, yaratmaq,
              müddətini dəyişmək, ləğv etmək). Ləğv etmək linki dərhal işləməz edir, ona görə sistem əvvəl
              təsdiq soruşur.
            </li>
            <li>Növ (kateqoriya) yarada, adını dəyişə və ya silə bilməz — yalnız mövcud növlərdən seçir.</li>
          </ul>
          <Callout tone="info" title="Creator-ın yüklədiyi fayl dərhal görünür">
            <p>
              Creator-ın yüklədiyi fayl üçün admin təsdiqi tələb olunmur: emal bitən kimi müştərinin
              portalında adi qaydada görünür. Nəzarət etmək istəyirsinizsə, "Layihə Faylları" siyahısında bütün
              faylları (admin kimi) görürsünüz.
            </p>
          </Callout>

          <p>
            Faylı əvəz etmək — redaktə pəncərəsində <B>"Faylı əvəz et"</B> sahəsindən yeni fayl seçib saxlasanız, yeni fayl hazır olan kimi köhnə
            fayl, onun 720p nüsxəsi və köhnə kover şəkli yaddaşdan silinir. Yeni kover yükləməsəniz, yeni videodan
            avtomatik kover yaradılır. Emal uğursuz olsa, köhnə fayl toxunulmaz qalır.
          </p>
          <p>
            Karusel sırası — redaktə pəncərəsində <B>"Mövcud fayllar"</B> şəkil kimi görünür. Şəkli sürüşdürüb yerini dəyişin
            (telefonda basıb saxlayın) və <B>"Yadda saxla"</B> basın. Fayllar yenidən yüklənmir, yalnız sıra dəyişir; müştəri
            portalda, karuseldə və ZIP-də (Ad-1, Ad-2, …) faylları bu sırada görür. Admin istənilən faylın, creator yalnız öz
            yüklədiyi faylın sırasını dəyişə bilər. Fayl yüklənərkən və emal olunarkən, saxlama müddəti bitəndə və ya yeni fayl
            seçəndə (mövcudlar əvəz olunacaq) sıralama söndürülür. Videonun küncündəki ▶ onu xananın içində oynadır, ⤢ böyük açır.
          </p>
          <p>Fayl/Növ silmək — hər ikisi təsdiq pəncərəsi ilə, silinən fayl (bütün nüsxələri və koveri ilə) və ona bağlı məlumatlar həmişəlik itir. Təsdiq düyməsinə basandan sonra silmə bitənə qədər düymələr söndürülür və fırlanan işarə görünür — təkrar basmağa ehtiyac yoxdur.</p>
        </Section>

        {/* 09 — SORĞULAR */}
        <Section id="sorgular" icon={LifeBuoy} num="09" title="Sorğular (Tickets)">
          <p>
            Müştəri portalından və ya paylaşım linkindəki <B>Message</B> düyməsindən göndərilən dəstək
            müraciətlərini idarə edir. Linkdən gələn sorğunun mövzusunun yanında <B>Linkdən</B> nişanı var.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Status sətirdə birbaşa dəyişdirilir (Açıq / İcrada / Bağlı) — seçim edən kimi dərhal tətbiq olunur.
            </li>
            <li>Göz ikonu — sorğunun tam mətnini (müştəri, mövzu, tarix, mesaj) açır.</li>
            <li>
              Yuxarıdakı axtarış sahəsi müştəri, e-poçt, mövzu və ya mesaj üzrə, açılan siyahı isə status üzrə
              (Açıq / İcrada / Bağlı) süzür.
            </li>
            <li>
              Zibil qutusu ikonu — sorğunu <B>admin siyahısından silir (gizlədir)</B>, təsdiq pəncərəsi ilə.
            </li>
          </ul>
          <Callout tone="warn" title="Diqqət">
            <p>
              Bu bölmədən müştəriyə <B>cavab yazmaq mümkün deyil</B> — yalnız statusu dəyişdirə, oxuya və
              siyahıdan gizlədə bilərsiniz. Silmək yalnız admin siyahısından gizlədir: müştəri sorğunu öz
              kabinetində görməyə davam edir. Cavab lazımdırsa, müştəri ilə başqa kanaldan (e-poçt və s.)
              əlaqə saxlanmalıdır.
            </p>
          </Callout>
        </Section>

        {/* 10 — MESAJLAR */}
        <Section id="mesajlar" icon={MessageSquare} num="10" title="Mesajlar (Inbox)">
          <p>
            Saytın "Əlaqə" formasından göndərilən mesajları idarə edir (portal müraciətlərindən fərqlidir —
            onlar "Sorğular"dadır).
          </p>
          <p>
            Yuxarıdakı axtarış sahəsi ad, e-poçt, şirkət, xidmət və ya mesaj mətni üzrə axtarır.
          </p>
          <Callout tone="info" title="Avtomatik oxundu işarəsi">
            <p>
              Göz ikonuna basıb mesajı açan kimi, mesaj avtomatik <B>"oxunub"</B> statusuna keçir və sol
              menyudakı qırmızı say göstəricisi azalır.
            </p>
          </Callout>
          <p>
            Zibil qutusu ikonu — təsdiqdən sonra mesaj həmişəlik silinir. Bu bölmədən də müştəriyə birbaşa
            cavab yazmaq mümkün deyil.
          </p>
        </Section>

        {/* 11 — ADMIN İDARƏETMƏSİ */}
        <Section id="admin-idareetmesi" icon={ShieldAlert} num="11" title="Komanda (admin idarəetməsi)">
          <Callout tone="warn" title="Yalnız Super Admin">
            <p>Bu bölmə sol menyuda yalnız Super Admin rolunda olan istifadəçilərə görünür.</p>
          </Callout>
          <p>Panelə giriş edə bilən komanda hesablarını (Admin, Super Admin və Creator) idarə edir.</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <B>"Yeni Üzv"</B> — Rol (Admin və ya Creator), Ad Soyad, E-poçt, Şifrə (min. 8 simvol) daxil
              edilir. Admin tam idarəetmə hüququ alır, Creator isə yalnız Layihə Faylları bölməsini görür.
              Bu formadan Super Admin yaratmaq mümkün deyil. Cədvəldə rol rəngli etiketlə göstərilir.
            </li>
            <li>
              Silmək — Super Admin hesabları və özünüzü heç vaxt silə bilməzsiniz (zibil qutusu ikonu belə
              hesablar üçün göstərilmir). Admin və Creator hesabları silinə bilər. Creator silinəndə onun yüklədiyi
              fayllar silinmir, müştərilər onları görməyə davam edir (yalnız adminlər idarə edir).
            </li>
            <li>Mövcud üzvün adını, e-poçtunu və ya şifrəsini bu bölmədən dəyişmək mümkün deyil.</li>
            <li>
              Təhlükəsizlik: adi Admin yalnız <B>müştəri</B> hesablarını dəyişə və silə bilər. Digər Admin,
              Creator və Super Admin hesablarına toxuna bilməz — bu əməliyyatlar yalnız Super Admin-dədir.
            </li>
          </ul>
        </Section>

        {/* 12 — AYARLAR */}
        <Section id="ayarlar" icon={Settings} num="12" title="Veb-sayt Ayarları">
          <p>
            Bu bölmə saytın statik məzmununu (mətnlər, şəkillər, əlaqə məlumatları) idarə edir. 4 tab var:{' '}
            <B>Ana Səhifə</B>, <B>Haqqımızda</B>, <B>Əlaqə</B>, <B>Ümumi (Footer)</B>.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li><B>Ana Səhifə</B>: Hero bölməsi (başlıq, alt mətn, CTA, hero video/şəkil) və axan mətn (marquee) sözləri.</li>
            <li><B>Haqqımızda</B>: giriş mətni, komanda bölməsi başlığı, 4 sabit statistika (rəqəm+izah), sitat.</li>
            <li><B>Əlaqə</B>: e-poçt, telefon, ünvan, iş saatları, Google Xəritə əlaqə linki (əlavə edən kimi aşağıda canlı önizləmə görünür).</li>
            <li><B>Ümumi</B>: sayt logosu (seçən kimi avtomatik yüklənir, ayrıca saxlamaq lazım deyil), footer bio mətni, sosial media linkləri.</li>
          </ul>
          <Callout tone="warn" title="Ən vacib qayda: hər kartı ayrıca saxlayın">
            <p>
              Hər kartın (Hero, Marquee, Haqqımızda, Statistikalar və s.) öz ayrıca <B>"Yadda Saxla"</B>{' '}
              düyməsi var. Bir kartda dəyişiklik edib başqa taba keçsəniz — <B>saxlamadığınız dəyişikliklər
              itir</B>. Hər kartı redaktə etdikdən dərhal sonra onun öz "Yadda Saxla" düyməsinə basın.
            </p>
          </Callout>
        </Section>

        {/* 13 — DİQQƏT */}
        <Section id="diqqet" icon={AlertTriangle} num="13" title="Diqqət ediləcək məqamlar (xülasə)">
          <FaqItem q='Video/fayl yükləyirəm, "Yükləmə davam edir" görürəm — nə etməliyəm?'>
            Portfolio, Paketlər və Layihə Faylları yükləmələri bütün panel boyunca davam edir — başqa
            səhifəyə keçə bilərsiniz. Yalnız brauzer tabını bağlamayın və yeniləməyin (F5), yoxsa yükləmə
            dayanır.
          </FaqItem>
          <FaqItem q='Faylı niyə əvəz edə bilmirəm, "Hazırlanır" yazılıb?'>
            Fayl yüklənərkən və sonra emal olunarkən (1–5 dəqiqə) həmin qeydin qələm (redaktə) və silmə
            düymələri söndürülür, üzərinə gətirəndə səbəb yazılır. Emal bitib status "Hazırdır" olandan sonra
            faylı əvəz edin və ya silin. Yükləmə gedərkən hesabdan çıxmayın: "Çıxış" basanda panel xəbərdarlıq edir.
          </FaqItem>
          <FaqItem q='Paketi "Ən Populyar" etdim, köhnəsi niyə hələ də görünür?'>
            Sistem avtomatik söndürmür — əvvəlki "Ən Populyar" paketi əl ilə tapıb söndürməlisiniz, əks
            halda bir neçə paket eyni vaxtda "Ən Populyar" görünə bilər.
          </FaqItem>
          <FaqItem q="Ayarlar bölməsində dəyişiklik etdim, amma yadda qalmadı">
            Hər kart öz ayrıca saxlama düyməsinə malikdir. Başqa taba keçməzdən əvvəl redaktə etdiyiniz
            kartın öz "Yadda Saxla" düyməsinə basdığınızdan əmin olun.
          </FaqItem>
          <FaqItem q="Müştəri şifrəsini necə dəyişə bilərəm?">
            Müştərilər bölməsindən həmin müştərini redaktə edin və Şifrə sahəsinə yeni şifrə yazın — boş
            saxlasanız köhnə şifrə qorunur.
          </FaqItem>
          <FaqItem q="Bir statusu 2 saatdan çox “Gözləmədə” görürəm">
            Bu, adətən yükləmənin uğursuz olduğunu göstərir. Faylı yenidən yükləməyi (redaktə → yeni fayl
            seç → yadda saxla) sınayın, davam edərsə developerlə əlaqə saxlayın.
          </FaqItem>
          <FaqItem q="Müştəriyə Sorğular/Mesajlar bölməsindən birbaşa cavab yaza bilərəmmi?">
            Xeyr. Bu bölmələr yalnız oxumaq və status dəyişmək üçündür. Cavab üçün müştəri ilə e-poçt və ya
            digər əlaqə kanalından istifadə edin.
          </FaqItem>
          <FaqItem q="Yeni Super Admin necə yaradıla bilər?">
            Panel daxilindən mümkün deyil — "Yeni Üzv" forması yalnız Admin və ya Creator hesabı yaradır.
            Super Admin rolu yalnız developer tərəfindən verilə bilər.
          </FaqItem>
          <FaqItem q="Videoqrafa admin hüququ vermədən yükləmə icazəsi necə verə bilərəm?">
            Komanda → "Yeni Üzv" → Rol: <B>Creator</B> seçin. Creator yalnız Layihə Faylları bölməsini görür
            və yalnız öz yüklədiyi faylları idarə edə bilir. Girişi bağlamaq üçün həmin hesabı Komanda
            səhifəsindən silin.
          </FaqItem>
        </Section>
      </div>
    </div>
  );
};

export default GuidePage;
