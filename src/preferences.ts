import { createSignal, onCleanup } from 'solid-js'

type Language = 'en' | 'de'
const root = document.documentElement
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')

function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Preferences still work in this tab when storage is disabled.
  }
}

const requested = new URL(location.href).searchParams.get('lang')
const initial = requested === 'de' || requested === 'en' ? requested : root.lang
const [language, setLanguage] = createSignal<Language>(initial === 'en' ? 'en' : 'de')
const [dark, setDark] = createSignal(root.dataset.theme === 'dark')
export { language, dark }

export function t(en: string, de: string) {
  return language() === 'de' ? de : en
}

function applyTheme(isDark: boolean) {
  setDark(isDark)
  root.dataset.theme = isDark ? 'dark' : 'light'
  root.style.colorScheme = root.dataset.theme
  document.querySelector('meta[name="theme-color"]')!.setAttribute('content', isDark ? '#171a19' : '#f8f8f4')
}

function applyLanguage(locale: Language) {
  setLanguage(locale)
  root.lang = locale
  document.title = t('Daniel Hofbauer — GIS & Agentic Engineering', 'Daniel Hofbauer — Geoinformatik & Agentic Engineering')
  document.querySelector('meta[name="description"]')!.setAttribute('content', t(
    'Daniel Hofbauer, geospatial engineer at Austrian Power Grid AG and OpenGeos maintainer in Vienna. Explore GeoLibre, RustGIS, Betongold Austria and research on AI for engineering.',
    'Daniel Hofbauer, Geoinformatiker bei der Austrian Power Grid AG und OpenGeos-Maintainer in Wien. Projekte mit GeoLibre, RustGIS und Betongold Austria sowie Forschung zu KI im Ingenieurwesen.',
  ))
}

export function usePreferences() {
  const followSystem = () => applyTheme(systemTheme.matches)
  if (!root.hasAttribute('data-theme-override')) systemTheme.addEventListener('change', followSystem)
  onCleanup(() => systemTheme.removeEventListener('change', followSystem))
  applyTheme(dark())
  applyLanguage(language())

  function toggleTheme() {
    systemTheme.removeEventListener('change', followSystem)
    applyTheme(!dark())
    remember('theme', root.dataset.theme!)
  }
  function chooseLanguage(locale: Language) {
    applyLanguage(locale)
    remember('lang', locale)
    const url = new URL(location.href)
    url.searchParams.set('lang', locale)
    history.replaceState(history.state, '', url)
  }
  return { toggleTheme, chooseLanguage }
}
