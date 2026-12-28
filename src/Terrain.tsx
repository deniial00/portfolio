import { createMemo, createSignal, For, onCleanup, onMount, Show } from 'solid-js'
import { ArrowUpRight, Crosshair, Info, Layers, LocateFixed, Maximize, Minus, Minimize, Plus, X } from 'lucide-solid'
import { t } from './preferences'
import './terrain.css'

// The relief covers 8 × 7 Web Mercator tiles at z13, starting at tile 4381, 2875.
const tiles = 8192
function project(x: number, y: number) {
  const lon = (4381 + 8 * x) / tiles * 360 - 180
  const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * (2875 + 7 * y) / tiles))) * 180 / Math.PI
  return { lat, lon }
}
const points = [[39, 24], [61, 48], [28, 73]]
const trail = `M 940 -540 L 820 -140 765 -20 Q 746 22 693 44 L 644 55 606 78 582 75 539 112 486 109 461 125 452 150 420 166 390 192
  L 396 220 432 243 463 246 474 263 505 284 532 279 577 300 582 319 610 336 605 358 610 384
  L 583 395 564 422 513 430 492 424 465 432 453 447 420 455 413 473 377 493 340 522 307 531 312 550 280 584
  L 267 624 278 655 264 687 227 700 201 732 154 755 139 785 101 818 66 946 -170 1300`
const clamp = (x: number, bound: number) => Math.min(bound, Math.max(-bound, x))

function toolLabel(label: string) {
  return { title: label, 'aria-label': label }
}

export default function Terrain(props: { projects: readonly { name: string }[]; openProject: (index: number) => void }) {
  let frame!: HTMLDivElement
  let gesture: { x: number; y: number; id: number } | undefined
  const [size, setSize] = createSignal({ w: 0, h: 0 })
  const [view, setView] = createSignal({ x: 0, y: 0, k: 1 })
  const [pointer, setPointer] = createSignal<{ x: number; y: number }>()
  const [expanded, setExpanded] = createSignal(false)
  const [menu, setMenu] = createSignal<'layers' | 'info'>()
  const [relief, setRelief] = createSignal(true)
  const [contours, setContours] = createSignal(true)
  const [route, setRoute] = createSignal(true)
  const width = () => Math.max(size().w * 1.53, size().h * 1.63) * view().k
  const degrees = createMemo(() => new Intl.NumberFormat(t('en-US', 'de-AT'), {
    minimumFractionDigits: 4, maximumFractionDigits: 4,
  }))
  const coords = createMemo(() => {
    const p = pointer()
    return project(.5 + ((p?.x ?? 0) - view().x) / width(), .5 + ((p?.y ?? 0) - view().y) / (width() * 7 / 8))
  })
  const scale = () => {
    const pixels = width() / (40075 * Math.cos(coords().lat * Math.PI / 180) * 8 / tiles)
    const km = pixels < 30 ? 2 : pixels < 75 ? 1 : .5
    return { km, length: pixels * km }
  }
  function reset() {
    setView({ x: 0, y: 0, k: 1 })
    setPointer(undefined)
    setMenu(undefined)
  }
  function setCamera(x: number, y: number, k: number) {
    const baseWidth = width() / view().k * k
    setView({ x: clamp(x, (baseWidth - size().w) / 2), y: clamp(y, (baseWidth * 7 / 8 - size().h) / 2), k })
  }
  function zoom(factor: number, x = 0, y = 0) {
    const v = view()
    const k = Math.min(3, Math.max(.8, v.k * factor))
    setCamera(x + (v.x - x) * k / v.k, y + (v.y - y) * k / v.k, k)
  }
  function move(e: PointerEvent) {
    const b = frame.getBoundingClientRect()
    setPointer({ x: e.clientX - b.left - b.width / 2, y: e.clientY - b.top - b.height / 2 })
    if (gesture?.id === e.pointerId) setCamera(e.clientX - gesture.x, e.clientY - gesture.y, view().k)
  }
  function toggleExpanded() {
    setExpanded(!expanded())
    reset()
    frame.focus({ preventScroll: true })
  }
  function keyControl(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      if (menu()) setMenu(undefined)
      else if (expanded()) toggleExpanded()
    }
    if (e.target !== frame) return
    const v = view()
    switch (e.key) {
      case 'ArrowRight': setCamera(v.x - 50, v.y, v.k); break
      case 'ArrowLeft': setCamera(v.x + 50, v.y, v.k); break
      case 'ArrowUp': setCamera(v.x, v.y + 50, v.k); break
      case 'ArrowDown': setCamera(v.x, v.y - 50, v.k); break
      case '+': case '=': zoom(1.3); break
      case '-': zoom(1 / 1.3); break
      case 'Home': reset(); break
      default: return
    }
    e.preventDefault()
  }
  onMount(() => {
    const observer = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height })
      const v = view()
      setCamera(v.x, v.y, v.k)
    })
    observer.observe(frame)
    onCleanup(() => observer.disconnect())
  })
  return <div ref={frame} class="map" classList={{ expanded: expanded() }} tabindex="0" role="region"
    aria-label={t(
      'Grossglockner project map. Drag or use arrow keys to pan, plus and minus to zoom, Home to reset.',
      'Projektkarte am Großglockner. Verschiebe die Karte durch Ziehen oder mit den Pfeiltasten. Mit Plus und Minus zoomst du, mit Pos1 setzt du die Ansicht zurück.',
    )}
    onKeyDown={keyControl} onPointerMove={move} onPointerLeave={() => setPointer(undefined)}
    onPointerDown={e => {
      if (e.button !== 0 || !e.isPrimary || (e.target as Element).closest('button, a, .popover')) return
      setMenu(undefined)
      frame.setPointerCapture(e.pointerId)
      gesture = { x: e.clientX - view().x, y: e.clientY - view().y, id: e.pointerId }
    }} onLostPointerCapture={() => { gesture = undefined }}>
    <div class="surface" style={{ width: `${width()}px`, transform: `translate(-50%, -50%) translate(${view().x}px, ${view().y}px)` }}>
      <img src="/glockner.webp" alt="" draggable={false} classList={{ off: !relief() }} />
      <img src="/contours.webp" alt="" draggable={false} class="contours" classList={{ off: !contours() }} />
      <div class="summit"><span>▲</span> Großglockner <small>{t('3,798 m', '3.798 m')}</small></div>
    </div>
    <div class="trail-frame">
    <div class="itinerary" style={{ transform: `translate(${view().x}px,${view().y}px) scale(${view().k})`, '--inverse': 1 / view().k }}>
      <svg viewBox="0 0 1000 800" preserveAspectRatio="none" class="trail" classList={{ off: !route() }} aria-hidden="true">
        <path d={trail} stroke="white" stroke-width="4.7" opacity=".8" />
        <path d={trail} stroke="var(--orange)" stroke-width="2.7" stroke-dasharray="6 6" />
      </svg>
      <For each={props.projects}>{(project, i) => <button class="waypoint" style={{ left: `${points[i()][0]}%`, top: `${points[i()][1]}%` }}
        onClick={() => props.openProject(i())} aria-label={t(`View ${project.name} project`, `Projekt ${project.name} ansehen`)}>
        <span class="pin"/><span class="map-tag"><span class="number">0{i() + 1}</span>{project.name}<ArrowUpRight size={14}/></span>
      </button>}</For>
    </div>
    </div>
    <div class="north" aria-hidden="true">N<svg width="22" height="32" viewBox="0 0 22 32"><path fill="currentColor" d="M11 1 21 31 11 25 1 31Z"/><path fill="white" d="M11 7 11 23 3.5 28Z"/></svg></div>
    <div class="map-tools">
      <div class="tool-group">
        <button {...toolLabel(t('Zoom in', 'Hineinzoomen'))} disabled={view().k >= 3} onClick={() => zoom(1.3)}><Plus/></button>
        <button {...toolLabel(t('Zoom out', 'Herauszoomen'))} disabled={view().k <= .8} onClick={() => zoom(1 / 1.3)}><Minus/></button>
      </div>
      <button {...toolLabel(t('Reset map', 'Karte zurücksetzen'))} onClick={reset}><LocateFixed/></button>
      <button {...toolLabel(t('Map layers', 'Kartenebenen'))} aria-expanded={menu() === 'layers'} onClick={() => setMenu(menu() === 'layers' ? undefined : 'layers')}><Layers/></button>
      <button class="expand" {...toolLabel(expanded() ? t('Exit full map', 'Vollansicht verlassen') : t('Expand map', 'Karte in Vollansicht öffnen'))} onClick={toggleExpanded}>
        {expanded() ? <Minimize/> : <Maximize/>}
      </button>
    </div>
    <div class="map-foot mono">
      <div class="coords"><Crosshair size={15}/>{degrees().format(coords().lat)}° N &nbsp;{degrees().format(coords().lon)}° {t('E', 'O')}</div>
      <div class="scale">{scale().km === .5 ? '500 m' : `${scale().km} km`}<span style={{ width: `${scale().length}px` }}/></div>
      <button aria-expanded={menu() === 'info'} {...toolLabel(t('Map information', 'Informationen zur Karte'))} onClick={() => setMenu(menu() === 'info' ? undefined : 'info')}><Info size={16}/></button>
    </div>
    <Show when={menu()}><aside class="popover">
      <button class="close-map" aria-label={t('Close map settings', 'Karteneinstellungen schließen')} onClick={() => setMenu(undefined)}><X size={17}/></button>
      <Show when={menu() === 'layers'} fallback={<>
        <strong>{t('Grossglockner, Austria', 'Großglockner, Österreich')}</strong>
        <p>{t(
          'Drag to pan. Select a waypoint to explore my work. The line connects projects, not a hiking route.',
          'Zieh die Karte, um sie zu verschieben. Wähl einen Wegpunkt aus, um dir eines meiner Projekte anzusehen. Die Linie verbindet meine Projekte und zeigt keinen Wanderweg.',
        )}</p>
        <p>{t('Relief and contours derived from', 'Relief und Höhenlinien basieren auf den Daten von')} <a href="https://registry.opendata.aws/terrain-tiles/">Mapzen Terrain Tiles</a>. © offene Daten Österreichs – Digitales Geländemodell (DGM) Österreich, <a href="https://creativecommons.org/licenses/by/3.0/at/">CC BY 3.0 AT</a>. {t(
          'Produced using Copernicus data and information funded by the European Union – EU-DEM layers.',
          'Erstellt mit Copernicus-Daten und -Informationen, die von der Europäischen Union finanziert wurden – EU-DEM-Layer.',
        )}</p>
      </>}>
        <strong>{t('Map layers', 'Kartenebenen')}</strong>
        <label><input type="checkbox" checked={relief()} disabled={!contours()} onChange={e => setRelief(e.currentTarget.checked)}/>{t('Shaded relief', 'Geländeschummerung')}</label>
        <label><input type="checkbox" checked={contours()} disabled={!relief()} onChange={e => setContours(e.currentTarget.checked)}/>{t('Contours · 50 m', 'Höhenlinien · 50 m')}</label>
        <label><input type="checkbox" checked={route()} onChange={e => setRoute(e.currentTarget.checked)}/>{t('Project trail', 'Projektpfad')}</label>
      </Show>
    </aside></Show>
  </div>
}
