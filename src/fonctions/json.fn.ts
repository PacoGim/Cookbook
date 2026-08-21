function parse(data: string): object | null {
    try {
        return JSON.parse(data)
    } catch (e) {
        return null
    }
}

export default {
    parse
}