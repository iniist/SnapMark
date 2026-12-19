import { CONTACT_EMAIL } from '@/lib/constants'
import { TextPage } from '@/components/layout/TextPage'

function Heading({ children }: { children: string }) {
  return <h2 className="pt-2 text-base font-semibold text-foreground">{children}</h2>
}

export function DatenschutzPage() {
  return (
    <TextPage title="Datenschutzerklärung">
      <Heading>1. Verantwortlicher</Heading>
      <p className="not-italic">
        Daniel Scholz
        <br />
        Nelly-Sachs-Straße 1
        <br />
        79111 Freiburg im Breisgau
        <br />
        Deutschland
        <br />
        E-Mail:{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
          {CONTACT_EMAIL}
        </a>
      </p>

      <Heading>2. Grundsätzliches</Heading>
      <p>
        Der Schutz Ihrer personenbezogenen Daten ist mir wichtig. Orivo ist so gestaltet,
        dass so wenige Daten wie möglich verarbeitet werden. Das Bearbeiten von
        Screenshots (Hochladen, Markieren, Export als PNG) erfolgt vollständig lokal in
        Ihrem Browser – dabei werden keine Bilddaten an einen Server übertragen. Es gibt
        keine Konten und keine Anmeldung.
      </p>

      <Heading>3. Hosting (Netlify)</Heading>
      <p>
        Diese Website wird bei Netlify gehostet. Anbieter ist die Netlify, Inc., 512 2nd
        Street, Suite 200, San Francisco, CA 94107, USA. Beim Aufruf der Website werden
        durch den Anbieter technisch notwendige Zugriffsdaten (u. a. IP-Adresse,
        Datum/Uhrzeit, angeforderte Ressource, Browsertyp) verarbeitet, um die Website
        auszuliefern und ihre Sicherheit und Stabilität zu gewährleisten. Rechtsgrundlage
        ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren,
        effizienten Bereitstellung). Da es sich um einen US-Anbieter handelt, kann eine
        Übermittlung in die USA erfolgen; diese ist durch die Standardvertragsklauseln der
        EU-Kommission abgesichert. Mit dem Anbieter besteht ein Vertrag zur
        Auftragsverarbeitung.
      </p>

      <Heading>4. Nutzung ohne Konto</Heading>
      <p>
        Für das Bearbeiten von Screenshots benötigen Sie kein Konto. Ihre Einstellungen
        (heller/dunkler Modus) sowie eine Liste zuletzt geöffneter Projekte werden
        ausschließlich lokal im Speicher Ihres Browsers (localStorage) abgelegt. Diese
        Daten werden nicht an mich oder Dritte übertragen und können jederzeit durch
        Löschen der Browserdaten entfernt werden.
      </p>

      <Heading>5. Kontaktaufnahme</Heading>
      <p>
        Wenn Sie mich per E-Mail kontaktieren , werden
        Ihre Angaben zur Bearbeitung der Anfrage verarbeitet. Rechtsgrundlage ist Art. 6
        Abs. 1 lit. b bzw. lit. f DSGVO. Die Daten werden gelöscht, sobald sie für die
        Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen.
      </p>

      <Heading>6. Cookies und lokale Speicherung</Heading>
      <p>
        Orivo setzt keine Tracking- oder Marketing-Cookies ein und bindet keine Analyse-
        oder Werbedienste ein. Verwendet wird ausschließlich technisch notwendige lokale
        Speicherung (localStorage), etwa zum Speichern Ihrer Oberflächeneinstellungen. Hierfür ist nach § 25 Abs. 2 TDDDG keine
        Einwilligung erforderlich, weshalb kein Cookie-Banner angezeigt wird.
      </p>

      <Heading>7. Ihre Rechte</Heading>
      <p>
        Sie haben im Rahmen der gesetzlichen Vorgaben das Recht auf Auskunft (Art. 15
        DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung
        (Art. 18), Datenübertragbarkeit (Art. 20) sowie ein Widerspruchsrecht (Art. 21).
        Wenden Sie sich hierzu an die oben genannte Kontaktadresse.
      </p>

      <Heading>8. Beschwerderecht</Heading>
      <p>
        Ihnen steht ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu,
        insbesondere in dem Mitgliedstaat Ihres Aufenthaltsorts oder des mutmaßlichen
        Verstoßes. Für den Verantwortlichen zuständig ist der Landesbeauftragte für den
        Datenschutz und die Informationsfreiheit Baden-Württemberg.
      </p>

      <Heading>9. Speicherdauer</Heading>
      <p>
        Personenbezogene Daten werden nur so lange gespeichert, wie es für die genannten
        Zwecke erforderlich ist. Orivo selbst speichert keine Daten auf einem Server.
      </p>

      <Heading>10. Stand</Heading>
      <p>Diese Datenschutzerklärung wird bei Bedarf angepasst. Stand: Dezember 2026.</p>
    </TextPage>
  )
}
