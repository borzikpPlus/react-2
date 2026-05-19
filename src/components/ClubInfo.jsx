function ClubInfo({ style }) {
  const name = "ФК Барселона"
  const city = "Барселона, Испания"
  const founded = "29 ноября 1899"
  const stadium = "Камп Ноу"

  return (
    <div className="card" style={style.card}>
      <h2 style={style.title}>О клубе</h2>
      <div className="emblem">⚽</div>
      <p><b>Название:</b> {name}</p>
      <p><b>Город:</b> {city}</p>
      <p><b>Дата основания:</b> {founded}</p>
      <p><b>Домашний стадион:</b> {stadium}</p>
    </div>
  )
}

export default ClubInfo
