import React, { useEffect } from "react"
import { Link } from "gatsby"

// Thank-you page for the contact form (Formspree `_next` redirect target).
// Fires the Google Ads "Lead form" conversion once, on page load.
const AW_SEND_TO = "AW-852024281/FjvrCOiNocodENm3o5YD"

const AciuPage = () => {
  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: AW_SEND_TO,
        value: 1.0,
        currency: "EUR",
      })
    }
  }, [])

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        fontFamily: "Source Sans Pro, Roboto, system-ui, sans-serif",
        color: "#2b3137",
        background: "#edf0f3",
      }}
    >
      <div style={{ maxWidth: "34rem" }}>
        <h1
          style={{
            fontSize: "1.875rem",
            lineHeight: 1.25,
            fontWeight: 700,
            margin: "0 0 1rem",
          }}
        >
          Ačiū — užklausa gauta.
        </h1>
        <p style={{ fontSize: "1.125rem", lineHeight: 1.6, margin: "0 0 1.5rem" }}>
          Atsakysiu per vieną darbo dieną. Jei reikia skubiai —{" "}
          <a href="mailto:artur@arturmaslov.com" style={{ color: "#2781ed" }}>
            artur@arturmaslov.com
          </a>
          .
        </p>
        <p style={{ fontSize: "1rem", lineHeight: 1.6, margin: "0 0 2rem", opacity: 0.7 }}>
          Thank you — your enquiry is in. I reply within one business day.
        </p>
        <Link
          to="/"
          style={{
            display: "inline-block",
            background: "#2b3137",
            color: "#fff",
            padding: "0.75rem 1.5rem",
            textDecoration: "none",
            fontWeight: 600,
            textTransform: "uppercase",
            fontSize: "0.875rem",
          }}
        >
          Atgal į pradžią
        </Link>
      </div>
    </main>
  )
}

export default AciuPage

export const Head = () => (
  <>
    <title>Ačiū — Artur Maslov</title>
    <meta name="robots" content="noindex" />
  </>
)
