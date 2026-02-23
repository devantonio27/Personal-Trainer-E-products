const stats = [
  { number: '1.2K+', label: 'Alunos ativos' },
  { number: '4.9',   label: 'Avaliação média' },
  { number: '8+',    label: 'Anos de experiência' },
  { number: '15+',   label: 'Produtos digitais' },
]

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 border-t border-b border-white/7">
      {stats.map((stat, i) => (
        <div key={i} className="px-8 md:px-12 py-8 border-r border-white/7 last:border-r-0">
          <p className="font-display text-5xl text-brand-accent tracking-wide leading-none mb-1">{stat.number}</p>
          <p className="text-xs uppercase tracking-widest text-brand-muted">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
