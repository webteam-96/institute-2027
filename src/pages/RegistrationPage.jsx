import PageHero from '../components/PageHero'
import { event, registration, trfEvents } from '../data/site'

// The TRF events' charges, as one more block after the three registrations.
// Kept off `registration` itself, which also drives the homepage's three cards.
const blocks = [
  ...registration,
  {
    id: 'trf-events',
    name: 'TRF Events',
    axis: 'Event',
    dates: '25 · 26 November 2027',
    rows: trfEvents.flatMap((e) => e.fees.map(([who, fee]) => [who === 'Spouse' ? `Spouse – ${e.name}` : e.name, fee])),
  },
]

/**
 * Registration Details, as its own page.
 *
 * Laid out after the previous Institute's registration page
 * (rotaryinstitute2025.com/institute-registration), which is a page rather than
 * a card strip: one block per thing you can register for, its dates stated,
 * then the rates underneath it, then the way in.
 *
 * The rates are the committee's; a row with no fee reads "To be announced". The categories, the dates and the seminar names
 * are the same ones the schedule and the homepage use; `registration` in
 * data/site.js is the single source, so the two cannot drift apart.
 *
 * Nothing on the reference that this event does not have is carried over: its
 * page lists a TRF Dinner, a DG Mid Year Review, a DRFC seminar and a
 * Sergeant-at-Arms seminar, none of which are in this programme.
 */
export default function RegistrationPage() {
  return (
    <>
      <PageHero title="Registration Details" />

      <section className="reg-page">
        {blocks.map((c) => (
          <article className="reg-page__block" key={c.id} id={c.id}>
            <div className="reg-page__head">
              <p className="reg-page__dates">{c.dates}</p>
              <h2 className="reg-page__name">{c.name}</h2>
              {c.expands ? <p className="reg-page__expands">{c.expands}</p> : null}
            </div>

            <div className="reg-page__body">
              <dl className="reg-page__rates">
                <div className="reg-page__ratehead">
                  <dt>{c.axis}</dt>
                  <dd>Cost</dd>
                </div>
                {c.rows.map(([who, fee]) => (
                  <div key={who}>
                    <dt>{who}</dt>
                    <dd className={fee ? undefined : 'is-pending'}>{fee || 'To be announced'}</dd>
                  </div>
                ))}
              </dl>

              <a className="btn reg-page__btn" href={event.registerUrl} target="_blank" rel="noopener noreferrer">Register for {c.name}</a>
            </div>
          </article>
        ))}
      </section>

      <section className="section section--tint">
        <h2>Where and when</h2>
        <dl className="facts">
          <div>
            <dt>Venue</dt>
            <dd>{event.seminarVenue}</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>{event.address}</dd>
          </div>
          <div>
            <dt>Pre-Institute</dt>
            <dd>{event.preDates}</dd>
          </div>
          <div>
            <dt>Institute</dt>
            <dd>{event.dates}</dd>
          </div>
        </dl>
      </section>
    </>
  )
}
