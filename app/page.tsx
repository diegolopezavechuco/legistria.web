import Image from 'next/image';

const primaryWhatsApp = '526621861155';
const whatsappMessage = 'Hola, vi la página de LEGISTRÍA CONSULTORÍA. Me interesa recibir información y agendar una cita. ¿Podrían orientarme?';
const mapUrl = 'https://www.google.com/maps/place/Alberto+Guti%C3%A9rrez+%23357,+Olivares,+83180+Hermosillo,+Son./@29.1031407,-110.9794436,733m/data=!3m2!1e3!4b1!4m6!3m5!1s0x86ce841fb7bb06f5:0x4f8056c261adfe4f!8m2!3d29.103136!4d-110.9768687!16s%2Fg%2F11xs_s5ydn';
const getWhatsAppHref = (phone = primaryWhatsApp) => `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;

const services = ['Divorcios', 'Asesoría jurídica', 'Trámites notariales', 'Pensión alimenticia', 'Cancelación de hipoteca', 'Permisos y licencias de negocios', 'Trámites en INFONAVIT y FOVISSSTE'];
const contacts = [
  { value: '(662) 186 1155', phone: '526621861155', primary: true },
  { value: '(662) 138 5693', phone: '526621385693', primary: false },
  { value: '(662) 371 4201', phone: '526623714201', primary: false },
];
const stats = [{ label: 'Respuesta', value: 'Ágil' }, { label: 'Atención', value: 'Personal' }, { label: 'Enfoque', value: 'Legal y estratégico' }];
const benefits = ['Atención directa por WhatsApp para resolver dudas sin rodeos.', 'Comunicación formal, clara y con enfoque en resultados.', 'Servicios pensados para personas, familias y negocios.'];
const faqs = [
  { q: '¿Cómo puedo agendar una cita?', a: 'Puedes escribir directamente por WhatsApp a cualquiera de los números disponibles y recibirás atención para cotizar, resolver dudas y apartar tu cita.' },
  { q: '¿Atienden asuntos familiares y trámites administrativos?', a: 'Sí. La consultoría está orientada a asuntos legales de familia, asesoría jurídica general y diversos trámites notariales, patrimoniales y administrativos.' },
  { q: '¿Dónde están ubicados?', a: 'En Calle Alberto Gutiérrez No. 357, Col. Olivares, Hermosillo, Sonora. La página incluye acceso directo a Google Maps.' },
];

export default function Page() {
  return (
    <main>
      <a href={getWhatsAppHref()} aria-label="Abrir WhatsApp" className="floatWa">
        <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.16 1.6 5.98L0 24l6.28-1.64a11.9 11.9 0 0 0 5.79 1.48h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.16-3.47-8.45ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.27c0-5.46 4.45-9.91 9.92-9.91 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.89 7c0 5.47-4.45 9.91-9.91 9.91Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.46-.15-.66.15-.19.3-.75.97-.92 1.16-.17.2-.34.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.66-1.6-.9-2.18-.24-.58-.49-.5-.66-.5h-.56c-.2 0-.52.08-.8.38-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z" /></svg>
      </a>

      <section className="hero">
        <div className="container">
          <div className="topbar">
            <div className="brandBox">
              <Image src="/logo-legistria.png" alt="Legistría Consultoría" width={240} height={72} />
              <div className="brandMeta"><small>Consultoría legal</small><div>Atención inmediata por WhatsApp</div></div>
            </div>
            <a href={getWhatsAppHref()} className="topCta">Agenda ahora</a>
          </div>

          <div className="heroGrid">
            <div>
              <span className="kicker">Despacho con respuesta rápida</span>
              <h1>¿Necesitas asesoría?<br />Agenda tu cita en minutos.</h1>
              <p className="lead">En <strong>LEGISTRÍA CONSULTORÍA</strong> resolvemos trámites y asuntos legales con imagen profesional, trato serio y contacto directo para convertir dudas en acción inmediata.</p>
              <div className="heroActions">
                <a href={getWhatsAppHref()} className="primaryBtn">Enviar WhatsApp</a>
                <a href="tel:+526621861155" className="secondaryBtn">Llamar ahora</a>
              </div>
              <div className="stats">{stats.map((item) => <div className="stat" key={item.label}><small>{item.label}</small><strong>{item.value}</strong></div>)}</div>
            </div>

            <div className="contactCard">
              <div className="cardKicker" style={{ color: '#031d63' }}>Conversión inmediata</div>
              <h2 style={{ marginTop: 12, marginBottom: 6, fontSize: 38 }}>Agenda tu cita</h2>
              {contacts.map((contact, index) => (
                <a key={contact.value} href={getWhatsAppHref(contact.phone)} className={`contactRow ${contact.primary ? 'primary' : ''}`}>
                  <div><div style={{ fontSize: 12, opacity: contact.primary ? 0.72 : 0.55, textTransform: 'uppercase', letterSpacing: '.18em', fontWeight: 700 }}>WhatsApp {index + 1}</div><div style={{ marginTop: 6, fontWeight: 800, fontSize: 28 }}>{contact.value}</div></div>
                  <span className="badge">Abrir chat</span>
                </a>
              ))}
              <div className="locationBox"><div className="cardKicker" style={{ color: '#64748b' }}>Ubicación</div><div style={{ marginTop: 8, fontWeight: 800, fontSize: 22, lineHeight: 1.4 }}>Calle Alberto Gutiérrez No. 357, Col. Olivares.</div></div>
              <div className="mapMini"><div className="cardKicker" style={{ color: '#64748b' }}>Mapa y referencia</div><p style={{ marginTop: 8, marginBottom: 0 }}>Abre la ubicación en Google Maps para ver la ruta exacta y cómo llegar.</p><a href={mapUrl} target="_blank" rel="noreferrer" className="mapBtn" style={{ marginTop: 16 }}>Ver ubicación exacta</a></div>
              <div className="noticeBox">Atención por mensaje directo para cotizar, resolver dudas y agendar de forma inmediata.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="servicios"><div className="container"><div className="sectionHeader"><div><div className="sectionKicker" style={{ color: '#031d63' }}>Servicios</div><h2>Servicios diseñados para resolver y avanzar.</h2></div><p style={{ maxWidth: 500, color: '#64748b' }}>Página enfocada en conversión: servicios visibles, mensajes directos y múltiples accesos a WhatsApp.</p></div><div className="services">{services.map((service, index) => <div className="serviceCard" key={service}><div className="serviceTop"><strong style={{ color: '#94a3b8' }}>{String(index + 1).padStart(2, '0')}</strong><span className="dot" /></div><h3 style={{ margin: 0, fontSize: 30 }}>{service}</h3><p style={{ color: '#64748b' }}>Atención estratégica y acompañamiento profesional para resolver cada asunto con seriedad, orden y seguimiento.</p><a href={getWhatsAppHref()} style={{ color: '#031d63', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.12em', fontSize: 13 }}>Solicitar información</a></div>)}</div></div></section>

      <section className="section" style={{ background: '#f8fafc' }}><div className="container split"><div className="panel"><div className="sectionKicker" style={{ color: '#031d63' }}>Por qué elegirnos</div><h2>Seriedad jurídica con una experiencia clara y cercana.</h2>{benefits.map((benefit) => <div className="benefit" key={benefit}><span className="bullet" /><p>{benefit}</p></div>)}</div><div className="darkPanel"><div className="sectionKicker" style={{ color: 'rgba(255,255,255,.62)' }}>Cierre</div><h2>Asesoría confiable para tomar decisiones con respaldo.</h2><p>Esta versión equilibra presencia formal y enfoque comercial: comunica confianza, muestra tus servicios con claridad y empuja al cliente a contactarte de inmediato.</p><div className="ctaRow"><a href={getWhatsAppHref()} className="lightBtn">Quiero mi cita</a><a href="#servicios" className="secondaryBtn">Ver servicios</a></div></div></div></section>

      <section className="section"><div className="container dual"><div className="panel"><div className="sectionKicker" style={{ color: '#031d63' }}>Ubicación</div><h2>Encuéntranos fácilmente</h2><p>Estamos en Calle Alberto Gutiérrez No. 357, Col. Olivares. También puedes escribir por WhatsApp antes de acudir para recibir orientación previa y confirmar tu atención.</p><div className="infoList"><p><strong>Dirección:</strong> Calle Alberto Gutiérrez No. 357, Col. Olivares.</p><p><strong>WhatsApp principal:</strong> (662) 186 1155</p><p><strong>Atención:</strong> Directa, clara y con seguimiento.</p></div><a href={mapUrl} target="_blank" rel="noreferrer" className="darkBtn" style={{ marginTop: 20 }}>Abrir en Google Maps</a></div><div className="mapPanel"><div className="sectionKicker" style={{ color: 'rgba(255,255,255,.65)' }}>Cómo llegar</div><h2>Abre la ruta en Google Maps</h2><p>Para evitar bloqueos en la vista previa, la página muestra la ubicación de forma limpia y dirige al usuario al mapa real con un solo clic.</p><div className="mapPanelCard"><div className="sectionKicker" style={{ color: 'rgba(255,255,255,.6)' }}>Referencia</div><div style={{ marginTop: 10, fontWeight: 800, fontSize: 26 }}>Alberto Gutiérrez #357, Col. Olivares, Hermosillo, Sonora</div><a href={mapUrl} target="_blank" rel="noreferrer" className="lightBtn" style={{ marginTop: 20 }}>Abrir en Google Maps</a></div></div></div></section>

      <section className="section" style={{ background: '#f8fafc' }}><div className="container"><div style={{ maxWidth: 760, marginBottom: 22 }}><div className="sectionKicker" style={{ color: '#031d63' }}>Preguntas frecuentes</div><h2 style={{ marginTop: 12, fontSize: 46 }}>Respuestas rápidas para facilitar el primer contacto.</h2></div><div className="faqGrid">{faqs.map((item) => <div className="faqItem" key={item.q}><h3 style={{ marginTop: 0, fontSize: 28 }}>{item.q}</h3><p style={{ color: '#64748b' }}>{item.a}</p></div>)}</div></div></section>

      <section className="section deploySection"><div className="container deployGrid"><div className="deployCard"><div className="sectionKicker" style={{ color: 'rgba(255,255,255,.65)' }}>Siguiente paso</div><h2 style={{ marginTop: 12, fontSize: 44 }}>Esta landing ya está lista para publicarse.</h2><p>Todos los botones de WhatsApp ya incluyen un mensaje precargado para facilitar el primer contacto y acelerar la conversión desde el primer clic.</p><div className="quoteBox"><div className="sectionKicker" style={{ color: 'rgba(255,255,255,.65)' }}>Mensaje automático actual</div><p style={{ marginBottom: 0 }}>“{whatsappMessage}”</p></div></div><div className="deployCard light"><div className="sectionKicker" style={{ color: '#031d63' }}>Publicación</div><h3 style={{ marginTop: 12, fontSize: 34 }}>Checklist de salida</h3><div className="infoList"><p>• Definir dominio oficial de LEGISTRÍA CONSULTORÍA.</p><p>• Subir el proyecto a Vercel para publicarlo en internet.</p><p>• Conectar el dominio y probar todos los botones de contacto.</p></div><a href={getWhatsAppHref()} className="darkBtn" style={{ marginTop: 18 }}>Probar mensaje de WhatsApp</a></div></div></section>

      <footer className="footer"><div className="container footerWrap"><div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Image src="/logo-legistria.png" alt="Legistría Consultoría" width={180} height={54} /><div><div style={{ fontWeight: 800, color: '#031d63' }}>LEGISTRÍA CONSULTORÍA</div><div style={{ color: '#64748b' }}>Asesoría legal y trámites con enfoque profesional.</div></div></div><div style={{ color: '#64748b' }}><div>Calle Alberto Gutiérrez No. 357, Col. Olivares.</div><div>WhatsApp: (662) 186 1155 · (662) 138 5693 · (662) 371 4201</div></div></div></footer>
    </main>
  );
}
