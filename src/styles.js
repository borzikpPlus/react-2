const stylesList = [
  {
    body: { backgroundColor: "#0a2342", color: "white" },
    card: { backgroundColor: "#13315c", border: "2px solid #ffcc00" },
    title: { color: "#ffcc00" },
    item: { backgroundColor: "#1e4178" }
  },
  {
    body: { backgroundColor: "#f8f1e5", color: "#333" },
    card: { backgroundColor: "white", border: "2px solid #a31621" },
    title: { color: "#a31621" },
    item: { backgroundColor: "#f0e4d0" }
  },
  {
    body: { backgroundColor: "#1a3d2e", color: "#f1e9d2" },
    card: { backgroundColor: "#2d5a40", border: "3px dashed #f1e9d2" },
    title: { color: "#f1e9d2" },
    item: { backgroundColor: "#3a7050" }
  },
  {
    body: { backgroundColor: "#222", color: "#ffae03" },
    card: { backgroundColor: "#333", border: "2px solid #ffae03" },
    title: { color: "#ffae03" },
    item: { backgroundColor: "#444" }
  },
  {
    body: { backgroundColor: "#fce4ec", color: "#4a0033" },
    card: { backgroundColor: "white", border: "2px solid #c2185b" },
    title: { color: "#c2185b" },
    item: { backgroundColor: "#f8bbd0" }
  }
]

export function getRandomStyle() {
  const i = Math.floor(Math.random() * stylesList.length)
  return stylesList[i]
}
