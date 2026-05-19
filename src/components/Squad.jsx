function Squad({ style }) {
  const players = [
    { number: 1, name: "Марк-Андре тер Штеген", position: "Вратарь" },
    { number: 4, name: "Рональд Араухо", position: "Защитник" },
    { number: 5, name: "Иньиго Мартинес", position: "Защитник" },
    { number: 8, name: "Педри", position: "Полузащитник" },
    { number: 21, name: "Френки де Йонг", position: "Полузащитник" },
    { number: 9, name: "Роберт Левандовски", position: "Нападающий" },
    { number: 11, name: "Рафинья", position: "Нападающий" },
    { number: 19, name: "Ламин Ямаль", position: "Нападающий" }
  ]

  return (
    <div className="card" style={style.card}>
      <h2 style={style.title}>Текущий состав</h2>
      <ul className="players">
        {players.map((p) => (
          <li key={p.number} style={style.item}>
            <b>#{p.number}</b> {p.name} — <i>{p.position}</i>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Squad
