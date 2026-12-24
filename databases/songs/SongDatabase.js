import MissingReferenceError from "../../errors/MissingReferenceError.js"
import MissingValueError from "../../errors/MissingValueError.js"
import InvalidURLError from "../../errors/InvalidURLError.js"
import DatabaseHandler from "../generics/DatabaseHandler.js"
import URLVerifier from "../generics/URLVerifier.js"

class Song {
    static #songs = []
    static #URL_HEADER = 'https://cruz-ethan.github.io/PJSK-Images/songs/'

    #song
    #imageUrl

    constructor(song, id) {
        if(!song) throw new MissingValueError('Song', 'song', song)
        if(!id) throw new MissingValueError('Song', 'imageUrl', song)

        const url = `${Song.#URL_HEADER}${id}.png`
        if(!URLVerifier.isValidURL(url)) {
            throw new InvalidURLError(url)
        }

        this.#song = song
        this.#imageUrl = url
        
        if(!Song.#songs) {
            Song.#songs = []
        }
        Song.#songs.push(this)
    }

    static getSongs() {
        return Song.#songs
    }

    get song() { return this.#song }
    get imageUrl() { return this.#imageUrl }
    get name() { return this.#song }

    toString() {
        return this.#song
    }
}

export default class SongDatabase {
    static #instance
    static #sheetName = 'songs'

    static async getInstance(googleSheetsID) {
        if(!SongDatabase.#instance) {
            if(!SongDatabase.#sheetName) {
                SongDatabase.#sheetName = 'songs'
            }
            SongDatabase.#instance = new SongDatabase()
            const database = DatabaseHandler.getDatabase(googleSheetsID)
            const rows = await database.getObjects(SongDatabase.#sheetName, false)
            rows.forEach(row => new Song(row.c[0].v, row.c[1].v))
        }
        return SongDatabase.#instance
    }

    getAllSongs() {
        return [...Song.getSongs()]
    }

    getSong(songName) {
        const songs = this.getAllSongs()
        const song = songs.find(song => song.song === songName)
        if(!song) {
            throw new MissingReferenceError('Song', songName)
        }
        return song
    }
}