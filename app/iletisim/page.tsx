import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CONFIG from "@/lib/config";

/* ─── Bilgi satırı ─── */
function Satir({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <p style={{
        fontFamily: "var(--font-sans)",
        fontSize: "0.6rem",
        fontWeight: 700,
        letterSpacing: "0.45em",
        textTransform: "uppercase",
        color: "rgba(190,26,26,0.4)",
        margin: 0,
      }}>
        {label}
      </p>
      <div style={{
        fontFamily: "var(--font-sans)",
        fontSize: "0.95rem",
        color: "rgba(190,26,26,0.85)",
        lineHeight: 1.6,
      }}>
        {children}
      </div>
    </div>
  );
}

/* ─── Harita ─── */
function Harita() {
  const hasSrc = Boolean(CONFIG.googleMapsEmbed);

  return (
    <div style={{
      position: "relative",
      borderRadius: "1.5rem",
      overflow: "hidden",
      minHeight: "clamp(320px, 45vw, 560px)",
      height: "100%",
      backgroundColor: "#C8C0B4",
    }}>
      {hasSrc ? (
        <iframe
          src={CONFIG.googleMapsEmbed}
          title="Konum"
          width="100%"
          height="100%"
          style={{
            border: 0,
            display: "block",
            minHeight: "clamp(320px, 45vw, 560px)",
            filter: "saturate(0.8) contrast(0.95)",
          }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        /* Placeholder — googleMapsEmbed doldurunca iframe görünür */
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(145deg, #C8C0B4 0%, #B8AFA4 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.6rem",
            fontWeight: 600,
            letterSpacing: "0.45em",
            textTransform: "uppercase",
            color: "rgba(26,25,23,0.3)",
            border: "1px solid rgba(26,25,23,0.12)",
            padding: "8px 18px",
            borderRadius: 999,
          }}>
            Google Maps Embed
          </span>
        </div>
      )}

      {/* Yol tarifi al — overlay pill */}
      <a
        href={CONFIG.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "absolute",
          top: 14, right: 14,
          fontFamily: "var(--font-sans)",
          fontSize: "0.6rem",
          fontWeight: 600,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "var(--accent-2)",
          textDecoration: "none",
          backgroundColor: "rgba(251,246,238,0.94)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          padding: "9px 16px",
          borderRadius: 999,
          boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
          transition: "opacity 0.2s",
        }}
      >
        Yol Tarifi Al →
      </a>
    </div>
  );
}

/* ─── Sayfa ─── */
export default function IletisimPage() {
  return (
    <>
      <Navbar />
      <main
        style={{
          minHeight: "100svh",
          backgroundImage: "url(/karsilama/arkaplan.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          paddingTop: 80,
        }}
      >
        <div style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "clamp(4rem,8vw,7rem) clamp(1.5rem,5vw,3rem) clamp(5rem,10vw,8rem)",
        }}>

          {/* Başlık */}
          <div style={{ marginBottom: "clamp(3rem,6vw,5rem)" }}>
            <p style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.5em",
              textTransform: "uppercase",
              color: "var(--accent-2)",
              marginBottom: "1rem",
            }}>
              Bize Ulaşın
            </p>
            <h1 style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontStyle: "italic",
              lineHeight: 1.02,
              color: "var(--ink)",
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              letterSpacing: "-0.02em",
              margin: 0,
            }}>
              Köşemize{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent-2)" }}>bekleriz.</em>
            </h1>
            <p style={{
              fontFamily: "var(--font-sans)",
              color: "var(--muted)",
              fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)",
              lineHeight: 1.7,
              maxWidth: 520,
              marginTop: "1.25rem",
            }}>
              Sıcak bir köşe, hızlı paket servis ve telefonun ucunda bir ekip — adres, saat ve harita aşağıda.
            </p>
          </div>

          {/* Ana grid: bilgi kartı + harita */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "clamp(12px, 2vw, 20px)",
            alignItems: "stretch",
          }}>

            {/* Sol: iletişim bilgi kartı */}
            <div style={{
              backgroundColor: "var(--accent-3)",
              borderRadius: "1.5rem",
              padding: "clamp(2rem,4vw,3rem)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "2rem",
            }}>

              {/* Bilgiler */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>

                {/* Marka başlığı */}
                <div>
                  <p style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontWeight: 300,
                    fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                    color: "rgba(190,26,26,0.9)",
                    lineHeight: 1.1,
                    margin: 0,
                  }}>
                    {CONFIG.marka}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.8rem",
                    color: "rgba(190,26,26,0.45)",
                    marginTop: "0.4rem",
                  }}>
                    {CONFIG.slogan}
                  </p>
                </div>

                <Satir label="Adres">
                  {CONFIG.adres}
                </Satir>

                <Satir label="Çalışma Saatleri">
                  {CONFIG.saat}
                </Satir>

                <Satir label="Telefon">
                  <a
                    href={`tel:${CONFIG.telefon}`}
                    style={{ color: "rgba(190,26,26,0.85)", textDecoration: "none" }}
                  >
                    {CONFIG.telefon}
                  </a>
                </Satir>

                <Satir label="Instagram">
                  <a
                    href={CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "rgba(190,26,26,0.85)", textDecoration: "none" }}
                  >
                    {CONFIG.sosyalMedya.instagramHandle} →
                  </a>
                </Satir>
              </div>

              {/* CTA butonları */}
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <a
                  href={`https://wa.me/${CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: "var(--light)",
                    backgroundColor: "var(--accent-2)",
                    padding: "12px 22px",
                    borderRadius: 999,
                  }}
                >
                  WhatsApp
                </a>
                <a
                  href={CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: "rgba(190,26,26,0.85)",
                    border: "1.5px solid rgba(190,26,26,0.25)",
                    padding: "12px 22px",
                    borderRadius: 999,
                  }}
                >
                  Instagram
                </a>
              </div>

            </div>

            {/* Sağ: harita */}
            <Harita />

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
