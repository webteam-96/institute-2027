import PageHero from '../components/PageHero'
import { committeePhotos } from '../data/committee-photos'
import { committees } from '../data/committees'

/**
 * Every committee from the workbook, one grid of people per committee: the
 * photograph, the designation, the name and the district.
 *
 * The Core Team comes as rows, and each row starts its own grid so it begins
 * on a new line: the leaders, then advisors and counsellors, then the co- and
 * vice-chairs, then the secretaries and treasurers.
 *
 * Single portraits throughout, matched by name in scripts/committee-photos.py;
 * a member that last year's Institute site did not have gets initials in the
 * frame rather than a stock silhouette, so the gap is visible and can be
 * filled.
 */
const initials = (name) =>
  name
    .split(' ')
    .filter((w) => !/^(dr|er|major|prof)\.?$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

function Person({ m }) {
  const photo = committeePhotos[m.name]
  return (
    <li className="person">
      {photo ? (
        <img
          className="person__frame"
          src={photo}
          alt=""
          width="500"
          height="550"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="person__frame person__frame--empty" aria-hidden="true">
          {initials(m.name)}
        </div>
      )}
      {m.role ? <p className="person__role">{m.role}</p> : null}
      <p className="person__name">{m.name}</p>
      {/* District Promotion Chairs already carry it as their role */}
      {m.district && m.role !== `District ${m.district}` ? (
        <p className="person__district">District {m.district}</p>
      ) : null}
    </li>
  )
}

export default function Committee() {
  return (
    <>
      <PageHero title="Our Committee" />

      {committees.map((c) => (
        <section className="crew" key={c.title}>
          <h2 className="crew__title">{c.title}</h2>
          {c.note ? <p className="crew__note">{c.note}</p> : null}
          {(c.rows || [c.members]).map((row, i) => (
            // The Core Team's second row, the six advisors and counsellors,
            // stays on one line on a desktop.
            <ul className={'crew__grid' + (c.title === 'Core Team' && i === 1 ? ' crew__grid--six' : '')} key={i}>
              {row.map((m, j) => (
                <Person m={m} key={j} />
              ))}
            </ul>
          ))}
        </section>
      ))}
    </>
  )
}
