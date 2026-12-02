import { useEffect, useState } from "react";
import Icon from "./Icon";
import Rich from "./Rich";
import { useContent, useMode } from "../hooks/useMode";

export default function Contact() {
  const { contact } = useContent();
  const { mode } = useMode();

  /* nilai awal stabil; topik default ikut data mode */
  const makeInitial = () => ({ nama: "", kontak: "", topik: contact.topics[0], pesan: "" });

  const [form, setForm] = useState(makeInitial);
  const [note, setNote] = useState({ kind: "", text: "" });
  const [busy, setBusy] = useState(false);

  const set = name => e => setForm(f => ({ ...f, [name]: e.target.value }));

  /* mode berganti -> isi form & pesan status dibersihkan agar tidak tertukar */
  useEffect(() => {
    setForm({ nama: "", kontak: "", topik: contact.topics[0], pesan: "" });
    setNote({ kind: "", text: "" });
  }, [mode, contact.topics]);

  const channels = [
    {
      icon: "mail",
      label: "Email",
      node: <a href={`mailto:${contact.email}`}>{contact.email}</a>
    },
    {
      icon: "chat",
      label: "WhatsApp",
      node: (
        <a href={`https://wa.me/${contact.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
          {contact.whatsapp}
        </a>
      )
    },
    { icon: "pin", label: "Alamat", node: contact.address },
    { icon: "clock", label: "Jam Layanan", node: contact.hours }
  ];

  async function onSubmit(e) {
    e.preventDefault();
    const nama = form.nama.trim();
    const kontak = form.kontak.trim();
    const pesan = form.pesan.trim();

    if (!nama || !kontak || !pesan) {
      setNote({ kind: "err", text: contact.messages.incomplete });
      return;
    }

    const endpoint = contact.formEndpoint;
    if (!endpoint) {
      setNote({ kind: "ok", text: contact.messages.demo(nama) });
      setForm(makeInitial());
      return;
    }

    setBusy(true);
    setNote({ kind: "", text: contact.messages.sending });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, nama, kontak, pesan })
      });
      if (!res.ok) throw new Error("Gagal mengirim");
      setNote({ kind: "ok", text: contact.messages.sent(nama) });
      setForm(makeInitial());
    } catch {
      setNote({ kind: "err", text: contact.messages.failed });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section section-alt" id="kontak">
      <div className="wrap contact-grid">
        <div className="reveal">
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2>
            {contact.title[0]}
            <br />
            {contact.title[1]}
          </h2>
          <p>{contact.lead}</p>

          <ul className="contact-list">
            {channels.map(c => (
              <li key={c.label}>
                <span>
                  <Icon name={c.icon} />
                </span>
                <div>
                  <strong>{c.label}</strong>
                  <br />
                  {c.node}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact-form reveal" onSubmit={onSubmit} noValidate>
          {contact.fields.map(f => (
            <label key={f.name}>
              {f.label}
              {f.type === "select" ? (
                <select name={f.name} value={form[f.name]} onChange={set(f.name)}>
                  {contact.topics.map(t => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea
                  name={f.name}
                  rows={f.rows || 5}
                  placeholder={f.placeholder}
                  value={form[f.name]}
                  onChange={set(f.name)}
                  required={f.required}
                />
              ) : (
                <input
                  type={f.type || "text"}
                  name={f.name}
                  placeholder={f.placeholder}
                  value={form[f.name]}
                  onChange={set(f.name)}
                  required={f.required}
                />
              )}
            </label>
          ))}

          <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
            {busy ? "Mengirim..." : contact.submit}
          </button>

          <p className={"form-note" + (note.kind ? " " + note.kind : "")} role="status" aria-live="polite">
            {note.text}
          </p>

          {/* catatan "mode demo" hanya tampil bila formEndpoint belum diisi */}
          {!contact.formEndpoint && (
            <p className="muted small center">
              <Rich text={contact.demoNote} />
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
