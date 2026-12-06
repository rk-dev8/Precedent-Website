const problems = [
  {
    title: 'Misses show up later',
    body: 'A scope gap or a stale unit cost becomes a buyout bust or a change order once the job starts. By then it comes out of your fee.',
  },
  {
    title: 'Hours go to data entry',
    body: 'Scopes, takeoff and pricing get typed by hand: about 20 hours a bid before an estimator applies any judgment.',
  },
  {
    title: 'Numbers live in one head',
    body: 'Unit costs depend on which old file someone finds. Ask 10 estimators, get 10 answers.',
  },
]

export function Problem() {
  return (
    <section className="container problem" aria-labelledby="problem-title">
      <span className="eyebrow">The problem</span>
      <h2 id="problem-title" className="h2">
        A project's success is decided in precon, before it ever breaks ground. Estimators carry that risk.
      </h2>
      <div className="problem__grid">
        {problems.map((p) => (
          <div key={p.title} className="problem__item">
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
