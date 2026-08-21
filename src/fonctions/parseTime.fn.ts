export default function parseTime(time: number) {
    let hours = Number((time / 60).toString().split(".")[0])
    let minutes = time - (hours * 60)

    return `${hours > 0 ? `${hours}h` : ""}${hours > 0 && minutes > 0 ? " " : ""}${minutes > 0 ? `${minutes}min` : ""}`
}