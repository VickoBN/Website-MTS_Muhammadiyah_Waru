import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { api, mediaUrl, useApi, useJudul } from "./api.jsx";

const dateFormat = (value) =>
  value
    ? new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(value))
    : "";

const contentOf = (result) =>
  Array.isArray(result) ? result : result?.results || [];

const fallbackHero = "/hero.jpeg";
const fallbackImage = "/hero.jpeg";

function Loading() {
  return (
    <div className="loading">
      <span className="spinner" />
      Memuat informasi…
    </div>
  );
}

function ErrorBox({ message }) {
  return (
    <div className="error-box">
      {message || "Informasi belum tersedia. Silakan coba kembali nanti."}
    </div>
  );
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <section className="page-intro">
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text, href, link }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {href && (
        <a className="text-link" href={href}>
          {link || "Lihat semua"} <ArrowRight size={16} />
        </a>
      )}
    </div>
  );
}

function NewsCard({ item, featured = false }) {
  return (
    <a
      href={`/berita/${item.slug || item.id}`}
      className={`news-card ${featured ? "featured" : ""}`}
    >
      <div className="news-image">
        <img
          src={mediaUrl(item.gambar_sampul) || fallbackImage}
          alt={item.judul}
          loading="lazy"
        />
        <span className="image-arrow">
          <ArrowUpRight size={19} />
        </span>
      </div>
      <div className="news-copy">
        <span className="card-date">
          <CalendarDays size={14} />
          {dateFormat(item.tanggal_terbit)}
        </span>
        <h3>{item.judul}</h3>
        <p>{item.ringkasan}</p>
        <span className="read-link">
          Baca berita <ArrowRight size={15} />
        </span>
      </div>
    </a>
  );
}

export function HomePage({ profile }) {
  useJudul("Beranda");
  const news = useApi("/api/berita/");
  const services = useApi("/api/layanan/");
  const agenda = useApi("/api/agenda/?waktu=akan-datang");

  return (
    <>
      <section className="hero">
        <img
          className="hero-bg"
          src={
            profile.gambar_hero && profile.gambar_hero.startsWith("http")
              ? mediaUrl(profile.gambar_hero)
              : fallbackHero
          }
          alt="Suasana belajar di MTs Muhammadiyah Waru"
        />
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-text">
            <span className="hero-kicker">
              <span />
              MTs MUHAMMADIYAH WARU · SUKOHARJO
            </span>
            <h1>
              Membentuk generasi
              <br />
              <em>berilmu, berakhlak,</em>
              <br />
              dan berkemajuan.
            </h1>
            <p>
              {profile.tagline ||
                "Bertaqwa, Cerdas, Trampil, Disiplin, Sehat, Berwawasan Lingkungan dan Cinta Tanah Air"}
            </p>
            <div className="hero-actions">
              <a className="btn btn-light" href="/profil">
                Kenali madrasah <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="hero-signature">
            <span className="hero-mark"></span>
            <span>
              Terakreditasi B (Baik).
              <br />
              <b>Muhammadiyah.</b>
            </span>
          </div>
        </div>
        <div className="hero-index">
          01 <span /> 04
        </div>
      </section>

      <section className="stats-strip">
        <div className="wrap stats-inner">
          {[1, 2, 3].map((n) => (
            <div className="stat" key={n}>
              <strong>
                {profile[`angka${n}_nilai`] || ["204", "24", "1968"][n - 1]}
              </strong>
              <span>
                {profile[`angka${n}_label`] ||
                  [
                    "Peserta didik",
                    "Guru & tenaga kependidikan",
                    "Berdiri sejak",
                  ][n - 1]}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="section soft-section">
        <div className="wrap">
          <SectionHeading
            title="Program kelas"
            text="MTs Muhammadiyah Waru memiliki program yang dapat menunjang kemajuan siswa. Program ini dibentuk bertujuan untuk menambah bakat dan meningkatkan skill dalam kemajuan teknologi kedepan. Program ini diantaranya :"
            href="/layanan"
          />
          <div className="service-grid">
            {services.loading ? (
              <Loading />
            ) : (
              contentOf(services.data)
                .slice(0, 3)
                .map((s, i) => (
                  <a
                    href={`/layanan/${s.slug}`}
                    className="service-card"
                    key={s.id}
                  >
                    <span className="service-num">0{i + 1}</span>
                    <span className="service-icon">
                      {i === 0 ? (
                        <BookOpen />
                      ) : i === 1 ? (
                        <Users />
                      ) : (
                        <Sparkles />
                      )}
                    </span>
                    <h3>{s.nama}</h3>
                    <p>{s.ringkasan}</p>
                    <span className="round-arrow">
                      <ArrowRight />
                    </span>
                  </a>
                ))
            )}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SectionHeading
          title="Berita"
          text="berita terbaru dari MTs Muhammadiyah Waru."
          href="/berita"
        />
        <div className="news-grid">
          {news.loading ? (
            <Loading />
          ) : (
            contentOf(news.data)
              .slice(0, 3)
              .map((item) => <NewsCard key={item.id} item={item} />)
          )}
        </div>
        {news.error && <ErrorBox message={news.error} />}
      </section>

      <section className="cta-band">
        <div className="wrap">
          <div className="section-heading agenda-band-heading">
            <div>
              <span className="eyebrow">AGENDA MADRASAH</span>
              <h2>Agenda Terdekat</h2>
              <p>Kegiatan dan acara terbaru di MTs Muhammadiyah Waru.</p>
            </div>
            <a className="btn btn-light" href="/agenda">
              Lihat semua agenda <ArrowRight size={16} />
            </a>
          </div>

          {agenda.loading ? (
            <Loading />
          ) : contentOf(agenda.data).length > 0 ? (
            <div className="agenda-home-grid">
              {contentOf(agenda.data)
                .slice(0, 3)
                .map((item) => (
                  <a href="/agenda" className="agenda-home-card" key={item.id}>
                    <div className="agenda-home-date">
                      <CalendarDays size={15} />
                      <span>{dateFormat(item.waktu_mulai)}</span>
                    </div>
                    <h3>{item.nama_kegiatan}</h3>
                    {item.tempat && (
                      <p className="agenda-home-loc">
                        <MapPin size={14} />
                        <span>{item.tempat}</span>
                      </p>
                    )}
                    <span className="agenda-home-link">
                      Lihat detail <ArrowRight size={14} />
                    </span>
                  </a>
                ))}
            </div>
          ) : (
            <p className="agenda-home-empty">
              Belum ada agenda terbaru saat ini.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

export function ProfilePage({ profile }) {
  useJudul("Profil");
  const pengurus = useApi("/api/pengurus/");
  const items = contentOf(pengurus.data);

  // Pisahkan Kepala Madrasah Tsanawiyah (juga tetap membaca jabatan "Ketua" jika belum diubah di admin)
  const isKepalaMadrasah = (jabatan) => {
    const j = (jabatan || "").toLowerCase();
    return j.includes("kepala") || j.includes("ketua");
  };

  const kepalaMadrasah = items.filter((item) => isKepalaMadrasah(item.jabatan));
  const lainnya = items.filter((item) => !isKepalaMadrasah(item.jabatan));

  return (
    <>
      <section className="section wrap profile-layout">
        <div className="profile-image">
          <img
            src={
              profile.gambar_hero && profile.gambar_hero.startsWith("http")
                ? mediaUrl(profile.gambar_hero)
                : fallbackHero
            }
            alt={profile.nama}
          />
          <span>Belajar · Bertumbuh · Berkemajuan</span>
        </div>
        <div className="profile-copy">
          <span className="eyebrow">CERITA KAMI</span>
          <h2>{profile.nama}</h2>
          <p>{profile.tentang}</p>
          {profile.sejarah && (
            <>
              <h3>Sejarah</h3>
              <p>{profile.sejarah}</p>
            </>
          )}
          <h3>Visi</h3>
          <p>{profile.visi}</p>
          <h3>Misi</h3>
          <ol style={{ listStyle: "decimal", paddingLeft: "1.5rem" }}>
            {(profile.misi || "")
              .split("\n")
              .filter(Boolean)
              .map((line, i) => (
                <li key={i}>{line}</li>
              ))}
          </ol>
        </div>
      </section>

      <section className="section soft-section">
        <div className="wrap">
          {pengurus.loading ? (
            <Loading />
          ) : pengurus.error ? (
            <ErrorBox message={pengurus.error} />
          ) : items.length === 0 ? (
            <div className="empty-state">Data pengurus belum tersedia.</div>
          ) : (
            <>
              {/* BAGIAN PIMPINAN UTAMA / KEPALA MADRASAH TSANAWIYAH */}
              {kepalaMadrasah.length > 0 && (
                <div className="pimpinan-section">
                  <div className="section-heading">
                    <div>
                      <span className="eyebrow">PIMPINAN UTAMA</span>
                      <h2>Kepala Madrasah Tsanawiyah</h2>
                      {kepalaMadrasah[0].periode && (
                        <p>Periode {kepalaMadrasah[0].periode}</p>
                      )}
                    </div>
                  </div>

                  <div className="ketua-list">
                    {kepalaMadrasah.map((item) => (
                      <article className="ketua-card" key={item.id}>
                        <div className="ketua-photo">
                          {item.foto ? (
                            <img
                              src={mediaUrl(item.foto)}
                              alt={item.nama}
                              loading="lazy"
                            />
                          ) : (
                            <div className="pengurus-avatar-fallback">
                              <Users size={48} />
                            </div>
                          )}
                        </div>
                        <div className="ketua-info">
                          <span className="ketua-label">
                            KEPALA MADRASAH TSANAWIYAH
                          </span>
                          <h3>{item.nama}</h3>
                          {item.periode && (
                            <span className="periode-badge">
                              Periode {item.periode}
                            </span>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* BAGIAN PENGURUS & WAKIL KEPALA */}
              {lainnya.length > 0 && (
                <div className="pengurus-lain-section">
                  <SectionHeading
                    eyebrow="JAJARAN PENGURUS"
                    title="Pengurus & Wakil Kepala Madrasah"
                    text="Mengenal jajaran wakil kepala dan pengurus MTs Muhammadiyah Waru."
                  />
                  <div className="pengurus-grid">
                    {lainnya.map((item) => (
                      <article className="pengurus-card" key={item.id}>
                        <div className="pengurus-photo">
                          {item.foto ? (
                            <img
                              src={mediaUrl(item.foto)}
                              alt={item.nama}
                              loading="lazy"
                            />
                          ) : (
                            <div className="pengurus-avatar-fallback">
                              <Users size={38} />
                            </div>
                          )}
                        </div>
                        <div className="pengurus-info">
                          <h3>{item.nama}</h3>
                          <span className="pengurus-jabatan">
                            {item.jabatan}
                          </span>
                          {item.periode && (
                            <span className="pengurus-periode">
                              Periode {item.periode}
                            </span>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

export function ServicesPage() {
  useJudul("Layanan");
  const q = useApi("/api/layanan/");

  return (
    <>
      <PageIntro
        eyebrow="LAYANAN MADRASAH"
        title="Program kelas."
        text="MTs Muhammadiyah Waru memiliki program yang dapat menunjang kemajuan siswa. Program ini dibentuk bertujuan untuk menambah bakat dan meningkatkan skill dalam kemajuan teknologi kedepan. Program ini diantaranya :"
      />
      <section className="section wrap">
        <div className="service-grid service-grid-page">
          {q.loading ? (
            <Loading />
          ) : (
            contentOf(q.data).map((s, i) => (
              <a
                href={`/layanan/${s.slug}`}
                className="service-card"
                key={s.id}
              >
                <span className="service-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.gambar && (
                  <img
                    className="service-thumb"
                    src={mediaUrl(s.gambar)}
                    alt=""
                  />
                )}
                <h3>{s.nama}</h3>
                <p>{s.ringkasan}</p>
                <span className="read-link">
                  Pelajari layanan <ArrowRight size={15} />
                </span>
              </a>
            ))
          )}
        </div>
        {q.error && <ErrorBox message={q.error} />}
      </section>
    </>
  );
}

export function ServiceDetailPage({ slug }) {
  const q = useApi(`/api/layanan/${encodeURIComponent(slug)}/`);
  useJudul(q.data?.nama || "Layanan");

  if (q.loading) return <Loading />;
  if (q.error) return <ErrorBox message={q.error} />;

  return (
    <>
      <PageIntro
        eyebrow="LAYANAN MADRASAH"
        title={q.data.nama}
        text={q.data.ringkasan}
      />
      <article className="article wrap">
        {q.data.gambar && (
          <img
            className="article-cover"
            src={mediaUrl(q.data.gambar)}
            alt={q.data.nama}
          />
        )}
        <div className="prose">
          {(q.data.deskripsi || q.data.ringkasan).split("\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <a href="/layanan" className="text-link">
          ← Kembali ke layanan
        </a>
      </article>
    </>
  );
}

export function NewsPage() {
  const [term, setTerm] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  useJudul("Berita");

  const q = useApi(
    `/api/berita/?page=${page}${
      query ? `&search=${encodeURIComponent(query)}` : ""
    }`
  );
  const items = contentOf(q.data);

  return (
    <>
      <PageIntro
        eyebrow="Berita Madrasah"
        title="Portal Berita."
        text="berita terbaru dari MTs Muhammadiyah Waru."
      />
      <section className="section wrap">
        <form
          className="search-form"
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            setQuery(term.trim());
          }}
        >
          <Search size={19} />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Cari berita…"
            aria-label="Cari berita"
          />
          <button className="btn btn-green">Cari</button>
        </form>

        {q.loading ? (
          <Loading />
        ) : q.error ? (
          <ErrorBox message={q.error} />
        ) : (
          <>
            <div className="news-grid news-grid-page">
              {items.map((item) => (
                <NewsCard key={item.id} item={item} />
              ))}
            </div>
            {!items.length && (
              <div className="empty-state">
                Belum ada berita yang cocok dengan pencarian ini.
              </div>
            )}
            <div className="pagination">
              <span>
                Halaman {page}
                {q.data?.count != null ? ` · ${q.data.count} berita` : ""}
              </span>
              <div>
                <button
                  disabled={!q.data?.previous || q.loading}
                  aria-label="Halaman sebelumnya"
                  onClick={() => setPage(page - 1)}
                >
                  <ChevronLeft />
                </button>
                <button
                  disabled={!q.data?.next || q.loading}
                  aria-label="Halaman berikutnya"
                  onClick={() => setPage(page + 1)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </>
  );
}

export function NewsDetailPage({ slug }) {
  const q = useApi(`/api/berita/${encodeURIComponent(slug)}/`);
  useJudul(q.data?.judul || "Berita");

  if (q.loading) return <Loading />;
  if (q.error) return <ErrorBox message={q.error} />;

  return (
    <section className="news-detail-wrap">
      <article className="news-detail-card">
        <span className="news-detail-eyebrow">
          BERITA · {dateFormat(q.data.tanggal_terbit).toUpperCase()}
        </span>

        <h1 className="news-detail-title">{q.data.judul}</h1>

        {q.data.ringkasan && (
          <p className="news-detail-summary">{q.data.ringkasan}</p>
        )}

        {q.data.gambar_sampul && (
          <img
            className="news-detail-cover"
            src={mediaUrl(q.data.gambar_sampul)}
            alt={q.data.judul}
          />
        )}

        <div className="prose news-detail-body">
          {(q.data.isi || "").split("\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    </section>
  );
}

export function AgendaPage() {
  useJudul("Agenda");
  const q = useApi("/api/agenda/");

  const now = new Date();
  const items = contentOf(q.data);

  // Pisahkan agenda berdasarkan waktu sekarang
  const agendaAkanDatang = items.filter(
    (item) => new Date(item.waktu_mulai) >= now
  );
  const agendaTerlaksana = items.filter(
    (item) => new Date(item.waktu_mulai) < now
  );

  const renderAgendaItem = (item, isPast = false) => (
    <article
      className={`agenda-item ${isPast ? "agenda-past" : ""}`}
      key={item.id}
    >
      <div className="agenda-date">
        <strong>
          {new Date(item.waktu_mulai).toLocaleDateString("id-ID", {
            day: "2-digit",
          })}
        </strong>
        <span>
          {new Date(item.waktu_mulai).toLocaleDateString("id-ID", {
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>
      <div className="agenda-info">
        <div className="agenda-title-row">
          <h2>{item.nama_kegiatan}</h2>
          <span
            className={`agenda-badge ${isPast ? "past" : "upcoming"}`}
          >
            {isPast ? "Sudah terlaksana" : "Akan datang"}
          </span>
        </div>
        {item.keterangan && <p>{item.keterangan}</p>}
        {item.tempat && (
          <span>
            <MapPin size={15} />
            {item.tempat}
          </span>
        )}
      </div>
      <CalendarDays className="agenda-icon" />
    </article>
  );

  return (
    <>
      <PageIntro
        eyebrow="AGENDA MADRASAH"
        title="Portal Agenda."
        text="Jadwal kegiatan yang akan datang dan yang telah terlaksana di MTs Muhammadiyah Waru."
      />
      <section className="section wrap">
        {q.loading ? (
          <Loading />
        ) : q.error ? (
          <ErrorBox message={q.error} />
        ) : (
          <div className="agenda-sections">
            {/* Bagian 1: Akan Datang */}
            <div className="agenda-group">
              <div className="agenda-group-header">
                <h2>Agenda Akan Datang</h2>
                <span className="agenda-count">{agendaAkanDatang.length}</span>
              </div>
              {agendaAkanDatang.length > 0 ? (
                <div className="agenda-list">
                  {agendaAkanDatang.map((item) => renderAgendaItem(item, false))}
                </div>
              ) : (
                <div className="empty-state">
                  Belum ada agenda yang akan datang.
                </div>
              )}
            </div>

            {/* Bagian 2: Sudah Terlaksana */}
            <div className="agenda-group">
              <div className="agenda-group-header">
                <h2>Agenda Sudah Terlaksana</h2>
                <span className="agenda-count">{agendaTerlaksana.length}</span>
              </div>
              {agendaTerlaksana.length > 0 ? (
                <div className="agenda-list">
                  {agendaTerlaksana.map((item) => renderAgendaItem(item, true))}
                </div>
              ) : (
                <div className="empty-state">
                  Belum ada riwayat agenda yang sudah terlaksana.
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export function ContactPage({ profile }) {
  useJudul("Kontak");
  const [form, setForm] = useState({
    nama: "",
    email: "",
    subjek: "",
    pesan: "",
  });
  const [state, setState] = useState({
    loading: false,
    error: "",
    success: false,
  });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState({ loading: true, error: "", success: false });
    try {
      await api("/api/pesan/", { method: "POST", body: form });
      setState({ loading: false, error: "", success: true });
      setForm({ nama: "", email: "", subjek: "", pesan: "" });
    } catch (error) {
      setState({ loading: false, error: error.message, success: false });
    }
  };

  return (
    <>
      <section className="section wrap contact-layout">
        <div className="contact-details">
          <span className="eyebrow">HUBUNGI KAMI</span>
          <h2>
            Silakan datang,
            <br />
            kami menyambut.
          </h2>
          <p>Tim kami siap membantu menjawab pertanyaan Anda.</p>
          {profile.alamat && (
            <div>
              <MapPin />
              <span>
                <b>Alamat</b>
                {profile.alamat}
              </span>
            </div>
          )}
          {profile.telepon && (
            <div>
              <span className="contact-symbol">↗</span>
              <span>
                <b>Telepon</b>
                <a href={`tel:${profile.telepon}`}>{profile.telepon}</a>
              </span>
            </div>
          )}
          {profile.email && (
            <div>
              <span className="contact-symbol">@</span>
              <span>
                <b>Email</b>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </span>
            </div>
          )}
          {profile.jam_layanan && (
            <div>
              <CalendarDays />
              <span>
                <b>Jam layanan</b>
                {profile.jam_layanan}
              </span>
            </div>
          )}
        </div>

        <form className="contact-form" onSubmit={submit}>
          <span className="eyebrow">KIRIM PESAN</span>
          <div className="form-two">
            <label>
              Nama
              <input
                required
                name="nama"
                value={form.nama}
                onChange={change}
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={change}
              />
            </label>
          </div>
          <label>
            Subjek
            <input
              required
              name="subjek"
              value={form.subjek}
              onChange={change}
            />
          </label>
          <label>
            Pesan
            <textarea
              required
              minLength="20"
              name="pesan"
              value={form.pesan}
              onChange={change}
              placeholder="Ceritakan apa yang ingin Anda tanyakan…"
            />
          </label>
          {state.error && <ErrorBox message={state.error} />}
          {state.success && (
            <div className="success-box">
              Pesan terkirim. Terima kasih telah menghubungi kami.
            </div>
          )}
          <button className="btn btn-green" disabled={state.loading}>
            {state.loading ? "Mengirim…" : "Kirim pesan"} <Send size={15} />
          </button>
        </form>
      </section>
    </>
  );
}