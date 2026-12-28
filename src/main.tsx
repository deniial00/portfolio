import { createMemo, createSignal, For, onCleanup, onMount, Show } from 'solid-js'
import { render } from 'solid-js/web'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Award, Bike, Footprints, Github, LayoutGrid, List, MapPin, Menu, Moon, Mountain, Sun, Waves, X } from 'lucide-solid'
import '@fontsource-variable/geist/index.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './style.css'
import Terrain from './Terrain'
import PlanStudy from './PlanStudy'
import ParcelStudy from './ParcelStudy'
import ExchangeStudy from './ExchangeStudy'
import { github, linkedin, getProjects } from './work'
import { dark, language, t, usePreferences } from './preferences'

const credentials = [
  {
    title: 'Search Images with AI: A Hands-On Introduction to CLIP',
    issuer: 'AI Factory Austria AI:AT',
    issued: '2026-06',
    skill: 'Contrastive Language–Image Pre-Training',
  },
  {
    title: 'Certified Project Management Associate IPMA Level D',
    issuer: 'pma – Projekt Management Austria',
    issued: '2026-01',
    expires: '2031-01',
    get skill() { return t('Project management · Credential ID 30073', 'Projektmanagement · Zertifikatsnummer 30073') },
  },
  {
    title: 'Foundations of LLM Mastery: Fine-tuning on one GPU',
    issuer: 'AI Factory Austria AI:AT',
    issued: '2025-11',
    get skill() { return t('Fine-tuning', 'Feinabstimmung von Sprachmodellen') },
  },
  {
    title: 'Foundations of LLM Mastery: Retrieval Augmented Generation',
    issuer: 'Austrian Scientific Computing (ASC)',
    issued: '2025-08',
    skill: 'Retrieval-Augmented Generation (RAG)',
  },
]

function Portfolio() {
  const { toggleTheme, chooseLanguage } = usePreferences()
  const projects = createMemo(getProjects)
  const dateFormat = createMemo(() => new Intl.DateTimeFormat(t('en-GB', 'de-AT'), {
    month: 'short', year: 'numeric', timeZone: 'UTC',
  }))
  const themeLabel = () => dark() ? t('Switch to light mode', 'Hellen Modus aktivieren') : t('Switch to dark mode', 'Dunklen Modus aktivieren')
  const [list, setList] = createSignal(false)
  const [nav, setNav] = createSignal(false)
  const [selected, setSelected] = createSignal(0)
  const project = () => projects()[selected()]
  let dialog!: HTMLDialogElement
  let heading!: HTMLHeadingElement
  function openProject(index: number) {
    setSelected(index)
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    heading.focus({ preventScroll: true })
  }
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Vienna', hour: '2-digit', minute: '2-digit' })
  const [time, setTime] = createSignal(clock.format())
  onMount(() => {
    const timer = setInterval(() => setTime(clock.format()), 10000)
    onCleanup(() => clearInterval(timer))
  })

  return <>
    <header id="top" onKeyDown={e => { if (e.key === 'Escape') setNav(false) }}>
      <div class="wrap bar">
        <a class="brand" href="#top" onClick={() => setNav(false)}><img src="/mark.svg" alt="" width="40" height="40"/>Daniel Hofbauer</a>
        <nav classList={{ visible: nav() }} id="navigation" aria-label={t('Main', 'Hauptnavigation')} onClick={() => setNav(false)}>
          <a href="#work">{t('Work', 'Projekte')}</a>
          <a href="#engineering">Engineering</a>
          <a href="#research">{t('Research', 'Forschung')}</a>
          <a href="#about">{t('About', 'Über mich')}</a>
          <a class="nav-contact" href="#contact">{t('Get in touch', 'Kontakt')}</a>
        </nav>
        <div class="preferences">
          <div class="languages" role="group" aria-label={t('Language', 'Sprache')}>
            <button type="button" lang="en" aria-label="English" title="English" aria-pressed={language() === 'en'} onClick={() => chooseLanguage('en')}>EN</button>
            <button type="button" lang="de" aria-label="Deutsch" title="Deutsch" aria-pressed={language() === 'de'} onClick={() => chooseLanguage('de')}>DE</button>
          </div>
          <button type="button" class="theme" title={themeLabel()} aria-label={themeLabel()} onClick={toggleTheme}>
            {dark() ? <Sun size={19}/> : <Moon size={18}/>}
          </button>
        </div>
        <a class="pill contact" href="#contact" onClick={() => setNav(false)}>{t('Get in touch', 'Kontakt')} <ArrowUpRight size={17}/></a>
        <button class="hamburger" aria-expanded={nav()} aria-controls="navigation" aria-label={nav() ? t('Close menu', 'Menü schließen') : t('Open menu', 'Menü öffnen')} onClick={() => setNav(!nav())}>{nav() ? <X/> : <Menu/>}</button>
      </div>
    </header>
    <main>
      <section class="hero" aria-label={t('Introduction', 'Vorstellung')}>
        <div class="wrap intro">
          <div class="location mono"><MapPin size={16}/>{t('Vienna, Austria', 'Wien, Österreich')} <span/> {time()} {t('local time', 'Ortszeit')}</div>
          <h1>Daniel<br/>Hofbauer<span>.</span></h1>
          <p>{t('Geospatial engineer at', 'Geoinformatiker bei der')} <strong>Austrian Power Grid AG</strong>. {t('I build open-source GIS tools with AI agents.', 'Mit KI-Agenten entwickle ich Open-Source-GIS-Werkzeuge.')}</p>
          <div class="actions">
            <a class="pill" href="#work">{t('Explore work', 'Zu den Projekten')} <ArrowDown size={18}/></a>
            <a class="plain-link" href={github} target="_blank" rel="noopener"><Github size={20}/> GitHub <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <Terrain openProject={openProject} projects={projects()}/>
      </section>

      <section class="wrap section work" id="work">
        <div class="section-head">
          <h2>{t('Selected work', 'Projekte')}<sup>03</sup></h2>
          <div class="mode" role="group" aria-label={t('Project layout', 'Projektansicht')}>
            <button aria-pressed={!list()} onClick={() => setList(false)} aria-label={t('Grid view', 'Rasteransicht')}><LayoutGrid size={16}/><span>{t('Grid', 'Raster')}</span></button>
            <button aria-pressed={list()} onClick={() => setList(true)} aria-label={t('List view', 'Listenansicht')}><List size={18}/><span>{t('List', 'Liste')}</span></button>
          </div>
        </div>
        <div class="maintainer">
          <div>
            <h3>OpenGeos <span>{t('Member & maintainer', 'Mitglied und Maintainer')}</span></h3>
            <p>{t(
              'I started with GeoLibre, then joined RustGIS. I also work on project sharing, deployment tools, MapLibre layer controls and raster processing in terrio.',
              'Angefangen habe ich bei GeoLibre, später kam RustGIS dazu. Außerdem arbeite ich an der Projektfreigabe, an Deployment-Werkzeugen, der Layerverwaltung in MapLibre und der Rasterverarbeitung in terrio.',
            )}</p>
          </div>
          <div class="pr-total">
            <strong>{t('150+ merged PRs', '150+ gemergte Pull Requests')}</strong>
            <a href="https://github.com/search?q=org%3Aopengeos+author%3Adeniial00+is%3Apr+is%3Amerged+is%3Apublic&amp;type=pullrequests" target="_blank" rel="noopener">
              <Github size={17}/>{t('See public contributions', 'Öffentliche Beiträge ansehen')} <ArrowUpRight size={16}/>
            </a>
          </div>
        </div>
        <div class="projects" classList={{ list: list() }}>
          <For each={projects()}>{(item, index) => <button class="project" onClick={() => openProject(index())}>
            <span class="cover"><img src={item.cover} alt=""/><span class="cover-id mono">0{index() + 1}</span></span>
            <span class="project-body">
              <span class="category mono">{item.area}</span>
              <span class="project-name">{item.name}<ArrowUpRight size={23}/></span>
              <span class="project-desc">{item.summary}</span>
            </span>
          </button>}</For>
        </div>
      </section>

      <section class="agents wrap section" id="engineering">
        <div>
          <div class="kicker mono">{t('How I work', 'So arbeite ich')}</div>
          <h2>{t('Agentic engineering', 'Agentic Engineering')}</h2>
          <div class="tools mono">{t('Current tools', 'Meine Tools')}
            <a href="https://omp.sh" aria-label="omp — Oh My Pi">omp <ArrowUpRight size={14}/></a>
            <a href="https://orca.dev" aria-label="orca-ide — Orca">orca-ide <ArrowUpRight size={14}/></a>
          </div>
        </div>
        <div class="agent-story">
          <p>{t(
            'I use Oh My Pi inside Orca to run coding agents in parallel. Each gets a small task and a way to check its work. On Betongold, that means running entire games with bots before I sit down to play a round myself.',
            'Mit Oh My Pi in Orca lasse ich mehrere Coding-Agenten parallel arbeiten. Jeder bekommt eine überschaubare Aufgabe und eine Möglichkeit, das Ergebnis zu prüfen. Bei Betongold spielen zum Beispiel Bots ganze Partien durch, bevor ich selbst eine Runde spiele.',
          )}</p>
          <p>{t(
            'I also build the tools behind those workflows. I wrote a Python loop that lets a model propose one action at a time, see what happened and decide what to do next. My experimental Oh My Pi extension lets me annotate and approve an agent’s draft without publishing it.',
            'Einige Werkzeuge dafür entwickle ich selbst. In einer Python-Schleife schlägt ein Modell jeweils eine Aktion vor, wertet das Ergebnis aus und entscheidet über den nächsten Schritt. Mit meiner experimentellen Erweiterung für Oh My Pi kann ich Entwürfe eines Agenten kommentieren und freigeben, ohne sie zu veröffentlichen.',
          )}</p>
          <div class="links"><a href={`${github}/ai-assisted-dev-ollama-lab/tree/main/my-agent/student_agent`}>{t('Agent loop', 'Agentenschleife')} <ArrowUpRight/></a><a href={`${github}/omp-propose-draft`}>{t('Draft extension', 'Erweiterung für Entwürfe')} <ArrowUpRight/></a></div>
        </div>
      </section>

      <section class="wrap section" id="research">
        <div class="section-head"><h2>{t('Research', 'Forschung')}</h2><span class="mono university">FH Technikum Wien</span></div>
        <div class="studies">
          <article>
            <PlanStudy/>
            <div class="category mono">{t('Master’s thesis · In progress', 'Masterarbeit · In Arbeit')}</div>
            <h3>{t('Reconstructing historical parcels', 'Historische Grundstücke rekonstruieren')}</h3>
            <p>{t(
              'My master’s focuses on using AI for engineering. I’m studying how to turn scanned utility plans into GIS data. A parcel number can sit outside its own boundary, so reading the number alone won’t tell you which parcel it belongs to.',
              'Im Masterstudium beschäftige ich mich mit KI im Ingenieurwesen. Ich untersuche, wie sich aus gescannten Leitungsplänen Geodaten gewinnen lassen. Im Plan kann eine Grundstücksnummer außerhalb der zugehörigen Fläche stehen. Texterkennung allein reicht dann nicht aus.',
            )}</p>
            <p>{t(
              'I’m designing a study to test whether land registers and utility pole references can resolve those matches, and when the system should ask a person to check. Toggle the sketch to compare the plan with the proposed output.',
              'Ich plane eine Studie dazu, wie Grundstücksverzeichnisse und Mastnummern bei der Zuordnung helfen und wann ein Mensch nachprüfen sollte. In der Skizze kannst du zwischen Scan und geplanter Auswertung wechseln.',
            )}</p>
          </article>
          <article>
            <ParcelStudy/>
            <div class="category mono">{t('Bachelor’s thesis · 2024', 'Bachelorarbeit · 2024')}</div>
            <h3>{t('Redesigning EXPLOREAL search', 'EXPLOREAL search neu gestalten')}</h3>
            <p>{t(
              'How should a property appear on a map? For our real estate case study, Mario Gussnig and I interviewed users and tested two prototypes. I focused on how to display property data. People preferred seeing parcel boundaries to a pin.',
              'Wie stellt man ein Grundstück auf einer Karte dar? Für unsere Fallstudie haben Mario Gussnig und ich Nutzerinnen und Nutzer befragt und zwei Prototypen getestet. Mein Schwerpunkt war die Darstellung von Immobiliendaten. Die Befragten bevorzugten Grundstücksgrenzen statt einzelner Punkte.',
            )}</p>
            <p>{t(
              'Testing also changed how we applied filters. All but one participant needed help to confirm a selection by clicking outside the menu, so we added an explicit Apply button.',
              'Die Tests haben auch die Bedienung der Filter verändert. Nur eine Person fand ohne Hilfe heraus, dass ein Klick außerhalb des Menüs die Auswahl bestätigt. Deshalb haben wir eine Schaltfläche „Anwenden“ ergänzt.',
            )}</p>
          </article>
        </div>
      </section>

      <ExchangeStudy/>

      <section class="wrap section profile" id="about">
        <img src="/thats-me.webp" width="400" height="400" alt="Daniel Hofbauer" loading="lazy"/>
        <div><h2>{t('About me', 'Über mich')}</h2>
          <p>{t(
            'I’m Daniel, a geospatial engineer at Austrian Power Grid AG in Vienna and a member and maintainer of',
            'Ich bin Daniel, Geoinformatiker bei der Austrian Power Grid AG in Wien und Mitglied und Maintainer bei',
          )} <a href="https://github.com/opengeos">OpenGeos</a>. {t(
            'I’m also pursuing a master’s in software engineering at FH Technikum Wien, where I focus on applying AI to engineering problems.',
            'An der FH Technikum Wien studiere ich Software Engineering im Master mit Schwerpunkt auf dem Einsatz von KI im Ingenieurwesen.',
          )}</p>
          <p>{t(
            'My work at rath-it.solutions has included land registry databases and spatial data preparation in GeoServer. I led the redesign of a mapping application, from stakeholder interviews to testing prototypes with customers.',
            'Bei rath-it.solutions habe ich mit Grundbuchdatenbanken gearbeitet und Geodaten in GeoServer aufbereitet. Ich habe die Neugestaltung einer Kartenanwendung geleitet, von den ersten Gesprächen mit den Beteiligten bis zu Prototypentests mit Kundinnen und Kunden.',
          )}</p>
          <p>{t(
            'Outside work, I’m into triathlon: swimming, cycling and running. I also love hiking in the Alps, which is why I chose the Grossglockner for the map on this page.',
            'In meiner Freizeit begeistert mich der Triathlon: Schwimmen, Radfahren und Laufen. Außerdem wandere ich gerne in den Alpen. Deshalb habe ich für die Karte auf dieser Seite den Großglockner gewählt.',
          )}</p>
          <div class="activities mono"><span><Waves/>{t('Swimming', 'Schwimmen')}</span><span><Bike/>{t('Cycling', 'Radfahren')}</span><span><Footprints/>{t('Running', 'Laufen')}</span><span><Mountain/>{t('Hiking', 'Wandern')}</span></div>
        </div>
      </section>
      <section class="wrap section credentials" id="certifications">
        <h2>{t('Certifications', 'Zertifikate')}</h2>
        <ul>
          <For each={credentials}>{item => <li>
            <Award size={25} aria-hidden="true"/>
            <div class="qualification">
              <h3 lang="en">{item.title}</h3>
              <span>{item.skill}</span>
            </div>
            <div class="issuer">
              {item.issuer}
              <span class="mono">{t('Issued', 'Ausgestellt')} {dateFormat().format(new Date(item.issued))}
                {item.expires && ` · ${t('Expires', 'Gültig bis')} ${dateFormat().format(new Date(item.expires))}`}
              </span>
            </div>
          </li>}</For>
        </ul>
      </section>
    </main>
    <footer id="contact"><div class="wrap">
      <h2>{t('Get in touch', 'Kontakt')}<span>.</span></h2>
      <div class="links"><a href={linkedin}>{t('Message me on LinkedIn', 'Schreib mir auf LinkedIn')} <ArrowUpRight/></a><a href={github}>GitHub <ArrowUpRight/></a></div>
      <div class="baseline mono">© {new Date().getFullYear()} Daniel Hofbauer <a href="#top">{t('Back to top', 'Nach oben')} <ArrowUp size={15}/></a></div>
    </div></footer>
    <dialog ref={dialog} aria-labelledby="project-title" onClick={e => { if (e.target === dialog) dialog.close() }}>
      <div class="case">
        <div class="case-head"><span class="mono">0{selected() + 1} &nbsp; / &nbsp; {project().area}</span><button aria-label={t('Close project', 'Projekt schließen')} onClick={() => dialog.close()}><X size={20}/></button></div>
        <div class="case-content">
          <h2 id="project-title" tabindex="-1" ref={heading}>{project().name}</h2>
          <span class="role">{project().role}</span>
          <Show when={project().pullRequests}>{pulls =>
            <a class="pr-link" href={pulls().url} target="_blank" rel="noopener">
              <Github size={18}/>{pulls().count}+ {t('merged pull requests', 'gemergte Pull Requests')} <ArrowUpRight size={16}/>
            </a>
          }</Show>
          <div class="tags"><For each={project().tech}>{tag => <span class="mono">{tag}</span>}</For></div>
          <h3>{project().title}</h3>
          <p>{project().story[0]}</p>
          <img class="example" loading="lazy" src={project().image} alt={project().alt}/>
          <p>{project().story[1]}</p>
          <Show when={project().contributions.length}>
            <h4 class="category mono">{t('Selected contributions', 'Ausgewählte Beiträge')}</h4>
            <For each={project().contributions}>{entry =>
              <div class="contribution">
                <strong>{entry.title}</strong>
                {entry.text}
              </div>
            }</For>
          </Show>
          <div class="links"><For each={project().links}>{link => <a href={link.url} target="_blank" rel="noopener">{link.label} <ArrowUpRight/></a>}</For></div>
          <button class="next" onClick={() => openProject((selected() + 1) % projects().length)}>{t('Next', 'Weiter')}: {projects()[(selected() + 1) % projects().length].name}<ArrowRight size={18}/></button>
        </div>
      </div>
    </dialog>
  </>
}

render(Portfolio, document.getElementById('app')!)
