import { t } from './preferences'

export const github = 'https://github.com/deniial00'
export const linkedin = 'https://www.linkedin.com/in/daniel-hofbauer-03bb59189'

const opengeos = 'https://github.com/opengeos'
const merged = 'pulls?q=is%3Apr+author%3Adeniial00+is%3Amerged'

export function getProjects() {
  return [
    {
      name: 'GeoLibre',
      role: t('OpenGeos maintainer · GeoLibre co-author', 'Maintainer bei OpenGeos · Mitautor von GeoLibre'),
      area: t('Cloud-native GIS', 'Cloud-natives GIS'),
      cover: '/geo-cover.webp',
      image: '/geo.webp',
      alt: t('A GeoLibre map of Vienna displayed directly in an AI conversation', 'Eine GeoLibre-Karte von Wien direkt im Chat mit einer KI'),
      title: t('What if an agent could answer with a map?', 'Was wäre, wenn ein KI-Agent mit einer Karte antworten könnte?'),
      summary: t('Interactive maps in AI clients, editable spatial databases and self-hosted GIS for teams.', 'Interaktive Karten in KI-Clients, Geodatenbanken zum direkten Bearbeiten und GIS für Teams auf eigenen Servern.'),
      story: [
        t('GeoLibre was my first project at OpenGeos. I started with a way for organisations to give everyone the same catalogue of map services without rebuilding the app. Later, I brought the map itself into AI conversations.', 'GeoLibre war mein erstes Projekt bei OpenGeos. Zuerst habe ich eine Möglichkeit geschaffen, allen in einer Organisation denselben Katalog an Kartendiensten bereitzustellen, ohne die App neu kompilieren zu müssen. Später habe ich die Karte selbst in den KI-Chat gebracht.'),
        t('I built GeoLibre’s first MCP Apps preview. In a compatible AI client you can pan across Vienna, zoom in and inspect a feature without leaving the conversation. The preview is read-only and asks before contacting external map services.', 'Ich habe die erste Kartenvorschau für GeoLibre mit MCP Apps entwickelt. In einem kompatiblen KI-Client kannst du im Chat den Kartenausschnitt über Wien verschieben, hineinzoomen und die Daten einzelner Objekte abrufen. Die Vorschau hat nur Lesezugriff und fragt dich, bevor sie externe Kartendienste kontaktiert.'),
      ],
      tech: ['TypeScript', 'MapLibre', 'Python', 'MCP'],
      contributions: [
        { title: t('Spatial editing', 'Geodaten bearbeiten'), text: t('I connected the desktop app to SQL Server and Azure SQL. Users can browse spatial tables, edit features and write just the changed columns back to the source.', 'Ich habe die Desktop-App an SQL Server und Azure SQL angebunden. Du kannst Tabellen mit Geodaten durchsuchen, Objekte bearbeiten und gezielt die geänderten Spalten in die Datenbank zurückschreiben.'), url: `${opengeos}/GeoLibre/pull/2928` },
        { title: t('Self-hosted deployments', 'Betrieb auf eigenen Servern'), text: t('I gave administrators control over services, plugins and AI features through a deployment file, with a companion interface for configuring and exporting those settings.', 'Ich habe eine Konfigurationsdatei eingeführt, über die die IT-Administration Dienste, Plugins und KI-Funktionen für die gesamte Installation steuern kann. Dazu habe ich eine Oberfläche entwickelt, um diese Einstellungen festzulegen und zu exportieren.'), url: `${opengeos}/GeoLibre/issues/2783` },
        { title: t('Identity and access', 'Anmeldung und Zugriffsrechte'), text: t('I added OAuth sign-in on web and desktop, organisation-specific single sign-on and automatic user and group provisioning through SCIM.', 'Ich habe die Anmeldung per OAuth im Browser und am Desktop ergänzt. Dazu kamen Single Sign-on für einzelne Organisationen und die automatische Bereitstellung von Benutzerkonten und Gruppen über SCIM.'), url: `${opengeos}/GeoLibre/pull/2810` },
        { title: t('Sharing projects', 'Projekte teilen'), text: t('I added ownership transfers and deletion safeguards so teams can hand a shared project to a colleague without taking it offline.', 'Ich habe die Übertragung von Eigentumsrechten und einen Schutz vor versehentlichem Löschen eingebaut. So kannst du ein geteiltes Projekt an jemanden im Team übergeben, während es online bleibt.'), url: `${opengeos}/share.geolibre.app/pull/46` },
        { title: t('Cartography', 'Kartografie'), text: t('In MapLibre Layer Control I added categorised legends, a pattern picker and previews that show what a fill will look like on the map.', 'In MapLibre Layer Control habe ich Legenden mit Kategorien, eine Musterauswahl und eine Vorschau ergänzt, die zeigt, wie die Flächenfüllung auf der Karte aussieht.'), url: `${opengeos}/maplibre-gl-layer-control/pull/86` },
      ],
      links: [
        { label: t('Try GeoLibre', 'GeoLibre ausprobieren'), url: 'https://web.geolibre.app/' },
        { label: t('MCP preview', 'MCP-Vorschau'), url: `${opengeos}/GeoLibre/pull/3097` },
        { label: t('My merged PRs', 'Meine gemergten Pull Requests'), url: `${opengeos}/GeoLibre/${merged}` },
        { label: t('Citation', 'Zitierhinweis'), url: 'https://geolibre.app/citation/' },
      ],
    },
    {
      name: 'RustGIS',
      role: t('OpenGeos maintainer · RustGIS contributor', 'Maintainer bei OpenGeos · Mitentwickler von RustGIS'),
      area: t('Desktop & web GIS', 'Desktop- und Web-GIS'),
      cover: '/rust-cover.webp',
      image: '/rust.webp',
      alt: t('A geological cross-section measured in local metres in the RustGIS engineering view', 'Ein geologischer Profilschnitt in der technischen Ansicht von RustGIS mit Messwerten in Metern im lokalen Koordinatensystem'),
      title: t('A drawing doesn’t need a place on Earth.', 'Eine Zeichnung braucht keinen geografischen Bezug.'),
      summary: t('Engineering coordinates, live data connections and mapping tools for a GIS written in Rust.', 'Lokale Ingenieurkoordinaten, direkte Datenanbindungen und Kartierungswerkzeuge für ein in Rust geschriebenes GIS.'),
      story: [
        t('After GeoLibre, I started contributing to RustGIS with live SQL Server layers. One of my favourite requests came from a user who wanted to measure a cross-section. The drawing had its own origin and units, but no latitude or longitude.', 'Nach GeoLibre bin ich bei RustGIS mit Layern eingestiegen, die Daten direkt aus SQL Server abrufen. Eine Anfrage ist mir besonders in Erinnerung geblieben: Ein Nutzer wollte in einem Profilschnitt Strecken messen. Die Zeichnung hatte einen eigenen Ursprung und eigene Maßeinheiten, aber keine Breiten- oder Längengrade.'),
        t('I added a flat coordinate system so the drawing stays in its own metres. That meant changing the map engine, reading and writing the coordinate system in GeoTIFF and GeoPackage files, and adding a projection picker and metre readout.', 'Ich habe ein ebenes Koordinatensystem eingebaut, damit die Zeichnung ihre lokalen Meterkoordinaten behält. Dafür habe ich die Kartendarstellung angepasst und das Lesen und Schreiben des Koordinatensystems in GeoTIFF- und GeoPackage-Dateien umgesetzt. Dazu kamen eine Projektionsauswahl und eine Anzeige der Messwerte in Metern.'),
      ],
      tech: ['Rust', 'GeoTIFF', 'GeoPackage', 'PMTiles'],
      contributions: [
        { title: t('Reusable connections', 'Gespeicherte Verbindungen'), text: t('I built a browser for saved connections so people can find datasets, reopen database layers and keep passwords in the operating system’s keychain.', 'Ich habe eine Übersicht für gespeicherte Verbindungen entwickelt. Dort kannst du Datensätze finden, Datenbanklayer erneut öffnen und Passwörter im Schlüsselbund des Betriebssystems hinterlegen.'), url: `${opengeos}/RustGIS/pull/708` },
        { title: t('Portable projects', 'Projekte verschieben'), text: t('I added relative file paths and a repair tool so moving a project folder doesn’t mean rebuilding every layer’s styling.', 'Ich habe relative Dateipfade und ein Werkzeug zum Reparieren defekter Verknüpfungen ergänzt. Wenn du einen Projektordner verschiebst, musst du so die Darstellung der einzelnen Layer nicht neu einrichten.'), url: `${opengeos}/RustGIS/pull/886` },
        { title: t('Editing and selection', 'Bearbeiten und auswählen'), text: t('I added polygon, lasso and radius selection with live previews, plus conflict detection when saving edits back to a GeoPackage.', 'Ich habe die Auswahl per Polygon, Lasso und Radius mit Live-Vorschau eingebaut. Beim Zurückschreiben von Änderungen in ein GeoPackage erkennt RustGIS jetzt auch Bearbeitungskonflikte.'), url: `${opengeos}/RustGIS/pull/1045` },
        { title: t('Layer management', 'Layer verwalten'), text: t('I built nested groups with drag-and-drop ordering and inherited visibility. When a linked file changes on disk, the desktop app offers to reload it.', 'Ich habe verschachtelte Gruppen entwickelt, die ihre Sichtbarkeit an untergeordnete Layer vererben und sich per Drag-and-drop umsortieren lassen. Ändert sich eine verknüpfte Datei auf dem Datenträger, bietet die Desktop-App an, sie neu zu laden.'), url: `${opengeos}/RustGIS/pull/1102` },
        { title: t('Vector tiles', 'Vektorkacheln'), text: t('I built PMTiles export for whole layers or selected features on desktop and in the browser, including geometries that cross the antimeridian.', 'Ich habe den PMTiles-Export für ganze Layer und ausgewählte Objekte am Desktop und im Browser umgesetzt. Das funktioniert auch bei Geometrien, die den 180. Längengrad überschreiten.'), url: `${opengeos}/RustGIS/pull/1006` },
      ],
      links: [
        { label: t('Try RustGIS', 'RustGIS ausprobieren'), url: 'https://web.rustgis.app/' },
        { label: t('Engineering coordinates', 'Ingenieurkoordinaten'), url: `${opengeos}/RustGIS/pull/4858` },
        { label: t('My merged PRs', 'Meine gemergten Pull Requests'), url: `${opengeos}/RustGIS/${merged}` },
      ],
    },
    {
      name: 'Betongold Austria',
      role: t('Personal project · Browser game', 'Eigenes Projekt · Browserspiel'),
      area: t('Strategy game', 'Strategiespiel'),
      cover: '/betongold-board.webp',
      image: '/betongold.png',
      alt: t('Betongold Austria’s crowned eagle holding a crane and a briefcase above an approval stamp', 'Der gekrönte Adler von Betongold Austria mit Baukran, Aktentasche und dem Stempel „Genehmigt“'),
      title: t('Property, favours and Austrian politics.', 'Immobilien, Freunderlwirtschaft und österreichische Politik.'),
      summary: t('A satirical browser strategy game built with a team of coding agents.', 'Ein satirisches Strategiespiel für den Browser, das ich mit einem Team von KI-Agenten entwickelt habe.'),
      story: [
        t('I turned Austria into a game board. Over twelve rounds you compete with three computer rivals for 49 districts. Each miniature, from a ski resort to a construction crane, helps tell the story of the place you’re bidding on.', 'Ich habe Österreich zum Spielbrett gemacht. In zwölf Runden trittst du gegen drei Computergegner an und kämpfst um 49 Bezirke. Vom Skigebiet bis zum Baukran erzählt jede Miniatur etwas über den Ort, für den du gerade bietest.'),
        t('I directed a small team of coding agents in Oh My Pi and Orca. To check changes to the rules, I use repeatable bot matches that flag games that never finish or accounts that don’t balance. Browser playtests catch the things a simulation can’t, like whether the next move is clear.', 'In Oh My Pi und Orca habe ich ein kleines Team von Programmieragenten geleitet. Wenn ich die Spielregeln ändere, lasse ich Bots unter denselben Bedingungen gegeneinander antreten. So fallen Partien auf, die nie enden oder bei denen die Kontostände nicht aufgehen. Beim Probespielen im Browser prüfe ich, was die Simulation nicht erfassen kann: etwa, ob klar ist, was du als Nächstes tun kannst.'),
      ],
      tech: ['TypeScript', 'React', 'Blender', 'Orca'],
      contributions: [],
      links: [
        { label: t('Play Betongold', 'Betongold spielen'), url: 'https://betongold.hofbauer.cloud/' },
      ],
    },
  ]
}
