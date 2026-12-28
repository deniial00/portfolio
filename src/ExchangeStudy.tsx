import { createSignal, For } from 'solid-js'
import { t } from './preferences'

// Illustrative feedback, not student records or quotes from the project.
const weeks = [
  {
    student: () => t('I mapped every building, but it’s hard to find the library.', 'Ich habe alle Gebäude eingezeichnet, aber die Bibliothek ist schwer zu finden.'),
    teacher: () => t('Try highlighting the library and fading the other buildings into the background.', 'Hebe die Bibliothek hervor und nimm die anderen Gebäude farblich zurück.'),
  },
  {
    student: () => t('The library stands out now. Two classmates still walked to the wrong entrance.', 'Die Bibliothek fällt jetzt auf. Zwei Leute aus dem Kurs sind trotzdem zum falschen Eingang gegangen.'),
    teacher: () => t('Mark the entrance itself and trace the walk from the tram stop.', 'Markiere den Eingang und zeichne den Fußweg von der Straßenbahnhaltestelle ein.'),
  },
  {
    student: () => t('Both classmates found the door this time. The steps on the route are still a problem.', 'Diesmal haben beide den Eingang gefunden. Die Stufen auf dem Weg sind noch ein Problem.'),
    teacher: () => t('Add a step-free route and check it on campus with someone who uses it.', 'Ergänze einen stufenlosen Weg und prüfe ihn vor Ort mit jemandem, der ihn nutzt.'),
  },
]

export default function ExchangeStudy() {
  const [week, setWeek] = createSignal(weeks[0])
  return (
    <section class="wrap section studies exchange" id="exchange" aria-labelledby="exchange-title">
      <article>
        <div class="kicker mono">{t('The Hague · Exchange semester · 2023', 'Den Haag · Auslandssemester · 2023')}</div>
        <h2 id="exchange-title">{t('Student feedback dashboard', 'Feedback-Dashboard für Studierende')}</h2>
        <p>{t(
          'During my European Project Semester at The Hague University of Applied Sciences, three teammates and I built a dashboard for students and teachers. Grades, assignments and feedback were spread across several tools, making it hard to follow someone’s progress.',
          'Für das European Project Semester war ich an der Hochschule in Den Haag (De Haagse Hogeschool). Dort haben wir zu viert ein Dashboard für Studierende und Lehrende entwickelt. Noten, Aufgaben und Rückmeldungen waren auf mehrere Plattformen verteilt. So war es schwer, den Lernfortschritt nachzuvollziehen.',
        )}</p>
        <p>{t(
          'We wanted feedback to arrive while students could still use it. In this example, follow three weeks of feedback on a campus map and see what changed after each conversation.',
          'Uns war wichtig, dass Studierende Feedback noch während des Projekts umsetzen können. Am Beispiel eines Campusplans kannst du über drei Wochen verfolgen, was sich nach jedem Gespräch ändert.',
        )}</p>
      </article>
      <figure class="feedback">
        <figcaption>{t('Campus map', 'Campusplan')}<span class="mono">{t('Fictional example', 'Fiktives Beispiel')}</span></figcaption>
        <div class="weeks" role="group" aria-label={t('Project week', 'Projektwoche')}>
          <For each={weeks}>{(item, i) => <button aria-pressed={week() === item} onClick={() => setWeek(item)}>{t('Week', 'Woche')} {i() + 1}</button>}</For>
        </div>
        <dl aria-live="polite" aria-atomic="true">
          <dt class="mono">{t('Student reflection', 'Selbsteinschätzung')}</dt>
          <dd>{week().student()}</dd>
          <dt class="mono">{t('Teacher feedback', 'Feedback der Lehrperson')}</dt>
          <dd>{week().teacher()}</dd>
        </dl>
      </figure>
    </section>
  )
}
