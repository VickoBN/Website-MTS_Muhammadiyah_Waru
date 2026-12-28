import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Instagram,
  Facebook,
  Youtube,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";
import { api } from "./api.jsx";
import {
  HomePage,
  ProfilePage,
  ServicesPage,
  ServiceDetailPage,
  NewsPage,
  NewsDetailPage,
  AgendaPage,
  ContactPage,
} from "./publik.jsx";
import { LoginPage, DashboardPage } from "./kelola.jsx";
import "./style.css";

export const defaults = {
  nama: "MTs Muhammadiyah Waru Baki Sukoharjo",
  nama_singkat: "MTs Muhammadiyah Waru",
  organisasi_induk: "Yayasan Muhammadiyah",
  tagline: "Bertaqwa, Cerdas, Trampil, Disiplin, Sehat, Berwawasan Lingkungan dan Cinta Tanah Air",
  tentang:
    "Madrasah Tsanawiyah Muhammadiyah Waru berdiri di tanah milik Yayasan Muhammadiyah seluas 790 m² di Dukuh Waru, Kecamatan Baki, Sukoharjo. Didirikan untuk mencerdaskan putra bangsa yang terampil, cerdas, dan bertaqwa serta menghasilkan kader muslim yang tangguh dan ulet.",
  sejarah:
    "Didirikan oleh Yayasan Muhammadiyah pada Januari 1968 dan mulai beroperasi pada tahun 1974. Memperoleh status 'Disamakan' berdasarkan Keputusan Kepala Kantor Wilayah Departemen Agama Provinsi Jawa Tengah Nomor: Wk/5a/PP.005/840/2000 pada tanggal 12 Maret 2000.",
  visi: "Bertaqwa, Cerdas, Trampil, Disiplin, Sehat, Berwawasan Lingkungan dan Cinta Tanah Air",
  misi: "Meningkatkan ketaqwaan serta terbentuknya jiwa dan perilaku islami.\nMengembangkan Pembelajaran Aktif, Inovatif, Kreatif, Menyenangkan dan Islami (PAIKEMI)\nMeningkatkan mutu pendidikan di bidang akademik dan non akademik\nMelestarikan dan mengembangkan olah raga, seni, dan budaya\nMeningkatkan keterampilan dalam IPTEK\nMenanamkan sikap disiplin dalam kehidupan sehari-hari\nMewujudkan lingkungan sekolah yang aman, asri, indah, produktif, dan inovatif\nMampu mengembangkan sikap dan kepribadian untuk bangsa dan negara",
  alamat: "Waru RT 04/V, Baki, Sukoharjo",
  telepon: "(0271) 7890679",
  email: "mts.waru@yahoo.com",
  jam_layanan: "Senin - Jumat, 07.00 - 15.00",
  gambar_hero: "/hero.jpeg",
  angka1_label: "Peserta didik",
  angka1_nilai: "204",
  angka2_label: "Guru & tenaga kependidikan",
  angka2_nilai: "24",
  angka3_label: "Berdiri sejak",
  angka3_nilai: "1968",
};

const links = [
  ["Beranda", "/"],
  ["Profil", "/profil"],
  ["Layanan", "/layanan"],
  ["Berita", "/berita"],
  ["Agenda", "/agenda"],
  ["Kontak", "/kontak"],
];

function Brand({ profile }) {
  return (
    <a className="brand" href="/" aria-label="Beranda MTs Muhammadiyah Waru">
      <img
        src="/Muhammadiyah.svg"
        alt="Logo Muhammadiyah"
        className="brand-logo"
        style={{
          width: 44,
          height: 44,
          objectFit: "contain",
          display: "block",
          flexShrink: 0,
        }}
      />
      <span className="brand-copy">
        <strong>{profile.nama_singkat || "MTs MUWARU"}</strong>
        <small>{profile.nama || defaults.nama}</small>
      </span>
    </a>
  );
}

function App() {
  const [profile, setProfile] = useState(defaults);
  const [path, setPath] = useState(location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    api("/api/profil/")
      .then((value) => value && setProfile({ ...defaults, ...value }))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const pop = () => {
      setPath(location.pathname);
      setMenuOpen(false);
    };

    addEventListener("popstate", pop);
    return () => removeEventListener("popstate", pop);
  }, []);

  useEffect(() => {
    const click = (event) => {
      const link = event.target.closest("a[href]");
      if (
        !link ||
        link.origin !== location.origin ||
        link.target === "_blank"
      ) {
        return;
      }

      event.preventDefault();
      history.pushState({}, "", link.href);
      setPath(location.pathname);
      setMenuOpen(false);
      scrollTo({ top: 0, behavior: "instant" });
    };

    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);

  const navigate = (next) => {
    history.pushState({}, "", next);
    setPath(next);
    scrollTo({ top: 0, behavior: "instant" });
  };

  const isAdmin = path === "/masuk" || path.startsWith("/kelola");
  let page;
  if (path === "/masuk")
    page = <LoginPage onLogin={() => navigate("/kelola")} />;
  else if (path.startsWith("/kelola")) page = <DashboardPage />;
  else if (path === "/profil") page = <ProfilePage profile={profile} />;
  else if (path === "/layanan") page = <ServicesPage />;
  else if (path.startsWith("/layanan/"))
    page = (
      <ServiceDetailPage slug={decodeURIComponent(path.split("/").pop())} />
    );
  else if (path === "/berita") page = <NewsPage />;
  else if (path.startsWith("/berita/"))
    page = <NewsDetailPage slug={decodeURIComponent(path.split("/").pop())} />;
  else if (path === "/agenda") page = <AgendaPage />;
  else if (path === "/kontak") page = <ContactPage profile={profile} />;
  else page = <HomePage profile={profile} />;

  return (
    <>
      {!isAdmin && (
        <header className="site-header">
          <div className="header-inner">
            <Brand profile={profile} />
            <nav
              className={`main-nav ${menuOpen ? "open" : ""}`}
              aria-label="Navigasi utama"
            >
              {links.map(([label, href]) => (
                <a
                  key={href}
                  className={path === href ? "active" : ""}
                  href={href}
                >
                  {label}
                </a>
              ))}
            </nav>
            <a className="header-cta" href="/kontak">
              Hubungi Kami <ArrowRight size={15} />
            </a>
            <button
              className="menu-toggle"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>
      )}
      <main>{page}</main>
      {!isAdmin && <Footer profile={profile} />}
    </>
  );
}

function TikTokIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function Footer({ profile }) {
  return (
    <footer className="footer">
      <div className="footer-main wrap">
        <div className="footer-brand">
          <Brand profile={profile} />
          <p>{profile.tagline}</p>
          <div className="socials">
            <a
              aria-label="Instagram"
              href="https://www.instagram.com/mtsmuhwaru/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram />
            </a>
            <a
              aria-label="Facebook"
              href="https://www.facebook.com/mtsmuhwaru"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook />
            </a>
            <a
              aria-label="YouTube"
              href="https://www.youtube.com/@matmuwa"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube />
            </a>
            <a
              aria-label="TikTok"
              href="https://www.tiktok.com/@matmuwa"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TikTokIcon />
            </a>
          </div>
        </div>

        {/* Alamat */}
        <div>
          <h3>Alamat</h3>
          <p className="foot-contact">
            <MapPin size={16} />
            <span>{profile.alamat}</span>
          </p>
        </div>

        {/* Hubungi kami */}
        <div>
          <h3>Hubungi kami</h3>
          {profile.telepon && (
            <a className="foot-contact" href={`tel:${profile.telepon}`}>
              <Phone size={16} />
              <span>{profile.telepon}</span>
            </a>
          )}
          {profile.email && (
            <a className="foot-contact" href={`mailto:${profile.email}`}>
              <Mail size={16} />
              <span>{profile.email}</span>
            </a>
          )}
        </div>

        {/* Informasi tugas kuliah + Tombol Portal Pengelola */}
        <div className="footer-note">
          <h3>Informasi</h3>
          <p className="footer-info-text">
            Website ini dibuat untuk tugas kuliah Pemograman Web berbasis
            Framework, bukan website resmi PCM.
          </p>
          <a href="/masuk" className="footer-portal-btn">
            <span>Portal Pengelola</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <div className="footer-bottom wrap">
        <span>
          © {new Date().getFullYear()} {profile.nama}. Hak cipta dilindungi.
        </span>
        <span>Terakreditasi B (Baik)</span>
      </div>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);