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
          'During my European Project Semester at The Hague University of Applied Sciences, I worked in an interdisciplinary team of four. We continued work on a feedback dashboard that another student team had started in an earlier semester.',
          'Während meines European Project Semesters an der Hochschule in Den Haag (De Haagse Hogeschool) war ich Teil eines vierköpfigen interdisziplinären Teams. Gemeinsam arbeiteten wir an einem Feedback-Dashboard weiter, das ein anderes Studierendenteam in einem früheren Semester begonnen hatte.',
        )}</p>
        <p>{t(
          'We used design thinking to explore how students and teachers could track progress together and share feedback in time for the next draft. The campus map example shows how that could work over three weeks.',
          'Mit Design Thinking sind wir der Frage nachgegangen, wie Studierende und Lehrende den Lernfortschritt gemeinsam verfolgen und Feedback rechtzeitig vor dem nächsten Entwurf austauschen können. Das Beispiel mit dem Campusplan zeigt, wie das über drei Wochen aussehen könnte.',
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
