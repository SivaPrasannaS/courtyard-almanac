import React from 'react';
import './CourtyardAlmanacPage.css';

function CourtyardAlmanacPage() {
  return (
    <main className="courtyard-almanac-page">
      <section className="courtyard-almanac-page__sheet">
        <header className="almanac-banner">
          <div className="almanac-banner__lead">
            <p className="almanac-tag">Inner court register</p>
            <h1>Courtyard Almanac for the first warm morning.</h1>
          </div>
          <div className="almanac-banner__stamp" aria-label="Season stamp">
            <span className="almanac-banner__stamp-label">Season</span>
            <strong>Late spring</strong>
            <span className="almanac-banner__stamp-note">East wall in bloom</span>
          </div>
          <p className="almanac-banner__summary">
            This static page presents one season spine, one observation table, and one agenda ribbon in a folded almanac layout.
          </p>
        </header>

        <section className="courtyard-almanac-page__foldout">
          <aside className="season-spine" aria-labelledby="season-spine-title">
            <p className="almanac-tag">Season spine</p>
            <h2 id="season-spine-title">Three markers hold the courtyard rhythm before noon.</h2>
            <ul className="season-spine__list" aria-label="Season markers">
              <li className="season-spine__item">Ivy line shaded</li>
              <li className="season-spine__item">Stone bench warm</li>
              <li className="season-spine__item">Fountain breeze light</li>
            </ul>
          </aside>

          <section className="observation-table" aria-labelledby="observation-table-title">
            <div className="observation-table__head">
              <p className="almanac-tag">Observation table</p>
              <h2 id="observation-table-title">Three notes settle across the foldout ledger.</h2>
            </div>
            <div className="observation-table__legend" aria-hidden="true">
              <span>Hour</span>
              <span>Observation</span>
              <span>Corner</span>
            </div>
            <div className="observation-table__rows">
              <article className="observation-table__row">
                <span className="observation-table__hour">07:10</span>
                <span className="observation-table__note">Sparrows reach the basil trough.</span>
                <span className="observation-table__corner">South arch</span>
              </article>
              <article className="observation-table__row">
                <span className="observation-table__hour">07:40</span>
                <span className="observation-table__note">Sunlight crosses the central tiles.</span>
                <span className="observation-table__corner">Middle walk</span>
              </article>
              <article className="observation-table__row">
                <span className="observation-table__hour">08:05</span>
                <span className="observation-table__note">Fig leaves start to lift toward the wall.</span>
                <span className="observation-table__corner">North bed</span>
              </article>
            </div>
          </section>

          <aside className="agenda-ribbon" aria-labelledby="agenda-ribbon-title">
            <p className="almanac-tag">Agenda ribbon</p>
            <h2 id="agenda-ribbon-title">Three tasks stay clipped to the final fold.</h2>
            <ol className="agenda-ribbon__list" aria-label="Courtyard tasks">
              <li className="agenda-ribbon__item">Trim the mint edge before shade returns.</li>
              <li className="agenda-ribbon__item">Lift the blue stool beside the fig pot.</li>
              <li className="agenda-ribbon__item">Turn the watering jar toward the east rail.</li>
            </ol>
          </aside>
        </section>
      </section>
    </main>
  );
}

export default CourtyardAlmanacPage;
