export default function parseServedWith(value: string[]) {
    const finalString = new Intl.ListFormat("fr", {
        type: "disjunction"
    }).format(value)

    return finalString
}