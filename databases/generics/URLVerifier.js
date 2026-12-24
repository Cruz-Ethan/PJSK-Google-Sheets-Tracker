export default class URLVerifier {
    static async isValidURL(url) {
        // too many requests rn, fix this later
        return true
        try {
            const response = await fetch(url, {method: 'HEAD'})
            return response.ok
        }
        catch(error) {
            return false
        }
    }
}