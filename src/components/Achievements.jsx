function Achievements({ style }) {
  const data = [
    { title: "Чемпионат Испании (Ла Лига)", count: 27 },
    { title: "Кубок Испании", count: 31 },
    { title: "Лига чемпионов УЕФА", count: 5 },
    { title: "Суперкубок Испании", count: 14 },
    { title: "Клубный чемпионат мира", count: 3 }
  ]

  return (
    <div className="card" style={style.card}>
      <h2 style={style.title}>Достижения</h2>
      <ul className="players">
        {data.map((d, i) => (
          <li key={i} style={style.item}>
            🏆 {d.title} — {d.count} раз
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Achievements
