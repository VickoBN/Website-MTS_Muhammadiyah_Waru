import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  Eye,
  FileText,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { api, mediaUrl, token, useApi, useJudul } from "./api.jsx";

const rows = (value) => (Array.isArray(value) ? value : value?.results || []);

const dateText = (value) =>
  value
    ? new Date(value).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

export function LoginPage({ onLogin }) {
  useJudul("Masuk pengelola");
  const [form, setForm] = useState({ username: "", password: "" });
  const [state, setState] = useState({ loading: false, error: "" });

  const submit = async (event) => {
    event.preventDefault();
    setState({ loading: true, error: "" });
    try {
      const result = await api("/api/auth/token/", {
        method: "POST",
        body: form,
      });
      token.set(result.access, result.refresh);
      onLogin();
    } catch (error) {
      const message = String(error.message || "");
      const isCredentialError =
        /no active account|credentials|username|password/i.test(message);
      setState({
        loading: false,
        error: isCredentialError
          ? "Nama pengguna atau kata sandi tidak sesuai. Silakan periksa kembali." 
          : message || "Nama pengguna atau kata sandi tidak sesuai.",
      });
    }
  };

  return (
    <section className="login-page">
      <div className="login-decoration">
        <span className="login-orbit orbit-one" />
        <span className="login-orbit orbit-two" />
        <span className="login-big-mark">☾</span>
        <div>
          <span className="eyebrow">PORTAL PENGELOLA</span>
          <h1>
            Bertaqwa, Cerdas, Trampil, Disiplin
            <br />
            <em>Sehat, berwawasan Lingkungan</em>
            <br />
            Cinta tanah air.
          </h1>
          <p>Portal Pengelola MTs Muhammadiyah Waru.</p>
        </div>
        <span className="login-caption">MTs MUHAMMADIYAH WARU · SUKOHARJO</span>
      </div>

      <div className="login-side">
        <a href="/" className="back-home">
          <ArrowLeft size={16} /> Kembali ke website
        </a>

        <form className="login-form" onSubmit={submit}>
          <span className="eyebrow">SELAMAT DATANG KEMBALI</span>
          <h2>Masuk ke portal.</h2>
          <p>Gunakan akun pengelola madrasah untuk melanjutkan.</p>

          <label>
            Nama pengguna
            <input
              autoComplete="username"
              required
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </label>

          <label>
            Kata sandi
            <input
              autoComplete="current-password"
              required
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>

          {state.error && <div className="error-box">{state.error}</div>}

          <button
            className="btn btn-green login-submit"
            disabled={state.loading}
          >
            {state.loading ? "Memeriksa akun…" : "Masuk"}
            <ArrowRight size={16} />
          </button>

          <small className="login-hint">
            Akses portal hanya tersedia untuk pengelola yang berwenang.
          </small>
        </form>

        <span className="login-footer">
          © {new Date().getFullYear()} MTs Muhammadiyah Waru
        </span>
      </div>
    </section>
  );
}

function NewsEditor({ item, close, saved }) {
  const [form, setForm] = useState({
    judul: item?.judul || "",
    ringkasan: item?.ringkasan || "",
    isi: item?.isi || "",
    tanggal_terbit: item?.tanggal_terbit
      ? new Date(item.tanggal_terbit).toISOString().slice(0, 16)
      : new Date().toISOString().slice(0, 16),
    status: item?.status || "draf",
  });
  const [image, setImage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const field = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    const body = new FormData();
    Object.entries(form).forEach(([key, value]) =>
      body.append(
        key,
        key === "tanggal_terbit" ? new Date(value).toISOString() : value,
      ),
    );
    if (image) body.append("gambar_sampul", image);

    try {
      await api(
        item ? `/api/kelola/berita/${item.id}/` : "/api/kelola/berita/",
        {
          method: item ? "PATCH" : "POST",
          auth: true,
          body,
        },
      );
      saved();
    } catch (err) {
      setBusy(false);
      setError(err.message);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <form className="editor-modal" onSubmit={submit}>
        <div className="modal-title">
          <div>
            <span className="eyebrow">RUANG REDAKSI</span>
            <h2>{item ? "Sunting berita" : "Tulis berita baru"}</h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Tutup"
            onClick={close}
          >
            <X />
          </button>
        </div>

        <label>
          Judul berita
          <input
            required
            maxLength="200"
            name="judul"
            value={form.judul}
            onChange={field}
          />
        </label>

        <label>
          Ringkasan
          <textarea
            required
            maxLength="300"
            rows="2"
            name="ringkasan"
            value={form.ringkasan}
            onChange={field}
          />
          <small>
            Ringkasan singkat yang tampil pada kartu berita (maks. 300
            karakter).
          </small>
        </label>

        <label>
          Isi berita
          <textarea
            required
            rows="7"
            name="isi"
            value={form.isi}
            onChange={field}
          />
        </label>

        <div className="form-two">
          <label>
            Tanggal terbit
            <input
              required
              type="datetime-local"
              name="tanggal_terbit"
              value={form.tanggal_terbit}
              onChange={field}
            />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={field}>
              <option value="draf">Draf</option>
              <option value="terbit">Terbit</option>
            </select>
          </label>
        </div>

        <label className="image-picker">
          <ImagePlus size={20} />
          <span>
            <b>
              {image?.name ||
                (item?.gambar_sampul
                  ? "Pilih gambar untuk mengganti sampul"
                  : "Pilih gambar sampul")}
            </b>
            <small>JPG, PNG, atau WebP</small>
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0] || null)}
          />
        </label>

        {item?.gambar_sampul && !image && (
          <img
            className="editor-preview"
            src={mediaUrl(item.gambar_sampul)}
            alt="Sampul saat ini"
          />
        )}

        {error && <div className="error-box">{error}</div>}

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={close}>
            Batal
          </button>
          <button className="btn btn-green" disabled={busy}>
            {busy ? "Menyimpan…" : "Simpan berita"}
            <ArrowRight size={15} />
          </button>
        </div>
      </form>
    </div>
  );
}

export function DashboardPage() {
  useJudul("Dashboard pengelola");
  const [tab, setTab] = useState("berita");
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [editor, setEditor] = useState(null);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  const news = useApi("/api/kelola/berita/", { auth: true });
  const messages = useApi("/api/kelola/pesan/", { auth: true });

  const logout = () => {
    token.clear();
    location.assign("/masuk");
  };

  const saveDone = async () => {
    setEditor(null);
    setNotice("Perubahan berita tersimpan.");
    await news.refresh();
  };

  const remove = async (item) => {
    if (!window.confirm(`Hapus berita “${item.judul}”?`)) return;
    try {
      await api(`/api/kelola/berita/${item.id}/`, {
        method: "DELETE",
        auth: true,
      });
      setNotice("Berita berhasil dihapus.");
      news.refresh();
    } catch (error) {
      setNotice(error.message);
    }
  };

  const markRead = async (message) => {
    try {
      await api(`/api/kelola/pesan/${message.id}/`, {
        method: "PATCH",
        auth: true,
        body: { sudah_dibaca: true },
      });
      messages.refresh();
    } catch (error) {
      setNotice(error.message);
    }
  };

  const allNews = rows(news.data).filter((item) =>
    `${item.judul} ${item.ringkasan}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const allMessages = rows(messages.data);
  const unread = allMessages.filter((m) => !m.sudah_dibaca).length;

  useEffect(() => {
    if (!token.get()) {
      location.replace("/masuk");
      return;
    }

    if ((news.error || messages.error || "").toLowerCase().includes("token")) {
      token.clear();
      location.replace("/masuk");
    }
  }, [news.error, messages.error]);

  return (
    <div className="dashboard">
        <aside
          id="mobile-workspace-menu"
          className={`dash-sidebar ${workspaceOpen ? "workspace-open" : ""}`}
        >
        <a href="/" className="dash-brand">
          <img
            src="/Muhammadiyah.svg"
            alt="Logo Muhammadiyah"
            style={{
              width: 40,
              height: 40,
              objectFit: "contain",
              display: "block",
              flexShrink: 0,
            }}
          />
          <span className="brand-copy">
            <strong>MTs Muhammadiyah Waru</strong>
            <small>MTs Muhammadiyah Waru Baki Sukoharjo</small>
          </span>
        </a>
        <div className="mobile-workspace-note">
          <span className="online-dot" /> Mode pengelola
        </div>
        <div className="dash-menu-label">RUANG KERJA</div>
        <button
          className={tab === "berita" ? "selected" : ""}
          onClick={() => {
            setTab("berita");
            setWorkspaceOpen(false);
          }}
        >
          <FileText />
          Berita
        </button>
        <button
          className={tab === "pesan" ? "selected" : ""}
          onClick={() => {
            setTab("pesan");
            setWorkspaceOpen(false);
          }}
        >
          <Mail />
          Pesan masuk
          {unread > 0 && <span className="nav-count">{unread}</span>}
        </button>

        <div className="dash-sidebar-bottom">
          <a href="/" target="_blank" rel="noreferrer">
            <ArrowUpRight size={16} /> Lihat website
          </a>
          <button onClick={logout} aria-label="Keluar dari portal">
            <LogOut />
            Keluar
          </button>
        </div>
      </aside>

      <section className="dash-main">
        <header className="dash-top">
          <div className="dash-mobile-brand">
            <img src="/Muhammadiyah.svg" alt="Logo MTs Muhammadiyah Waru" />
            <span className="dash-mobile-brand-copy">
              <strong>MTs Muhammadiyah Waru</strong>
              <small>MTs Muhammadiyah Waru Baki Sukoharjo</small>
            </span>

          </div>
          <span className="dash-top-note">
            <span className="online-dot" /> Mode pengelola
          </span>
          <button
            type="button"
            className="mobile-workspace-toggle"
            aria-label={workspaceOpen ? "Tutup ruang kerja" : "Buka ruang kerja"}
            aria-controls="mobile-workspace-menu"
            aria-expanded={workspaceOpen}
            onClick={() => setWorkspaceOpen((open) => !open)}
          >
            {workspaceOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        <div className="dash-content">
          <div className="dash-heading">
            <div>
              <span className="eyebrow">DASHBOARD · MTs MUHAMMADIYAH WARU</span>
              <h1>
                {tab === "berita"
                  ? "Selamat bekerja."
                  : "Pesan dari pengunjung."}
              </h1>
              <p>
                {tab === "berita"
                  ? "Kelola kabar dan cerita yang dibagikan kepada pengunjung website."
                  : "Tanggapi pertanyaan dari pengunjung website madrasah."}
              </p>
            </div>
            {tab === "berita" && (
              <button className="btn btn-green" onClick={() => setEditor({})}>
                <Plus size={17} /> Tulis berita
              </button>
            )}
          </div>

          {notice && (
            <div className="notice">
              <Check size={17} />
              {notice}
              <button
                aria-label="Tutup notifikasi"
                onClick={() => setNotice("")}
              >
                <X size={16} />
              </button>
            </div>
          )}

          {tab === "berita" ? (
            <>
              <div className="dash-metrics">
                <div>
                  <span>
                    <FileText size={18} /> Total berita
                  </span>
                  <b>{news.loading ? "—" : rows(news.data).length}</b>
                  <small>Semua status</small>
                </div>
                <div>
                  <span>
                    <Bell size={18} /> Pesan belum dibaca
                  </span>
                  <b>{messages.loading ? "—" : unread}</b>
                  <small>Dari pengunjung website</small>
                </div>
                <div>
                  <span>
                    <LayoutDashboard size={18} /> Portal
                  </span>
                  <b>Aktif</b>
                  <small>Konten dikelola di sini</small>
                </div>
              </div>

              <div className="dash-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Daftar berita</h2>
                    <p>Draf dan berita yang sudah diterbitkan.</p>
                  </div>
                  <label className="table-search">
                    <Search size={16} />
                    <input
                      placeholder="Cari berita…"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </label>
                </div>

                {news.loading ? (
                  <div className="loading">Memuat berita…</div>
                ) : news.error ? (
                  <div className="error-box">{news.error}</div>
                ) : allNews.length ? (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>BERITA</th>
                          <th>TANGGAL</th>
                          <th>STATUS</th>
                          <th className="actions-head">AKSI</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allNews.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="table-story">
                                {item.gambar_sampul ? (
                                  <img
                                    src={mediaUrl(item.gambar_sampul)}
                                    alt=""
                                  />
                                ) : (
                                  <div className="table-image-empty">
                                    <ImagePlus size={17} />
                                  </div>
                                )}
                                <span>
                                  <b>{item.judul}</b>
                                  <small>{item.ringkasan}</small>
                                </span>
                              </div>
                            </td>
                            <td>{dateText(item.tanggal_terbit)}</td>
                            <td>
                              <span
                                className={`status-pill ${
                                  item.status === "terbit"
                                    ? "published"
                                    : "draft"
                                }`}
                              >
                                <i />
                                {item.status === "terbit" ? "Terbit" : "Draf"}
                              </span>
                            </td>
                            <td>
                              <div className="row-actions">
                                <a
                                  className="icon-btn"
                                  title="Lihat berita"
                                  href={`/berita/${item.slug}`}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <Eye size={16} />
                                </a>
                                <button
                                  className="icon-btn"
                                  title="Sunting berita"
                                  onClick={() => setEditor(item)}
                                >
                                  <FileText size={16} />
                                </button>
                                <button
                                  className="icon-btn danger"
                                  title="Hapus berita"
                                  onClick={() => remove(item)}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="empty-state">
                    Belum ada berita. Mulai dengan menulis cerita pertama.
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="dash-panel">
              <div className="panel-heading">
                <div>
                  <h2>
                    Pesan masuk{" "}
                    <span className="panel-count">{allMessages.length}</span>
                  </h2>
                  <p>Tandai sudah dibaca untuk menyelesaikan tindak lanjut.</p>
                </div>
              </div>

              {messages.loading ? (
                <div className="loading">Memuat pesan…</div>
              ) : messages.error ? (
                <div className="error-box">{messages.error}</div>
              ) : allMessages.length ? (
                <div className="messages-list">
                  {allMessages.map((message) => (
                    <article
                      className={`message-row ${
                        !message.sudah_dibaca ? "unread" : ""
                      }`}
                      key={message.id}
                    >
                      <div className="message-avatar">
                        {message.nama?.trim().charAt(0).toUpperCase()}
                      </div>
                      <div className="message-body">
                        <div className="message-meta">
                          <b>{message.nama}</b>
                          <span>{dateText(message.waktu_kirim)}</span>
                        </div>
                        <a
                          href={`mailto:${message.email}`}
                          className="message-email"
                        >
                          {message.email}
                        </a>
                        <h3>{message.subjek}</h3>
                        <p>{message.pesan}</p>
                      </div>
                      <div className="message-action">
                        {message.sudah_dibaca ? (
                          <span className="read-status">
                            <Check size={14} />
                            Sudah dibaca
                          </span>
                        ) : (
                          <button
                            className="btn btn-outline btn-small"
                            onClick={() => markRead(message)}
                          >
                            <Check size={14} />
                            Tandai dibaca
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty-state">Belum ada pesan masuk.</div>
              )}
            </div>
          )}
        </div>
      </section>

      {editor && (
        <NewsEditor
          item={editor.id ? editor : null}
          close={() => setEditor(null)}
          saved={saveDone}
        />
      )}
    </div>
  );
}
