export default class InvalidURLError extends Error {
    constructor(url) {
        super(`The url "${url}" was not valid.`)
    }
}