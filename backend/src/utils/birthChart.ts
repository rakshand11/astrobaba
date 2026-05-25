import * as solar from "astronomia/solar";
import * as moonposition from "astronomia/moonposition";
import * as julian from "astronomia/julian";
import * as sidereal from "astronomia/sidereal";


const getZodiacSign = (degree: number): string => {
    const signs = [
        "Aries", "Taurus", "Gemini", "Cancer",
        "Leo", "Virgo", "Libra", "Scorpio",
        "Sagittarius", "Capricorn", "Aquarius", "Pisces"
    ]
    const index = Math.floor(degree / 30)
    return signs[index] ?? "Aries"
}


const normalizeDegree = (degree: number): number => {
    return ((degree % 360) + 360) % 360
}


const getCoordinates = (place: string): { lat: number, lon: number } => {
    const locations: { [key: string]: { lat: number, lon: number } } = {
        "delhi": { lat: 28.6139, lon: 77.2090 },
        "mumbai": { lat: 19.0760, lon: 72.8777 },
        "bangalore": { lat: 12.9716, lon: 77.5946 },
        "chennai": { lat: 13.0827, lon: 80.2707 },
        "kolkata": { lat: 22.5726, lon: 88.3639 },
        "hyderabad": { lat: 17.3850, lon: 78.4867 },
        "london": { lat: 51.5074, lon: -0.1278 },
        "new york": { lat: 40.7128, lon: -74.0060 },
        "dubai": { lat: 25.2048, lon: 55.2708 },
    }


    const parts = place.toLowerCase().split(",")
    const city = parts.length > 0 ? (parts[0] as string).trim() : "delhi"
    const found = locations[city]


    return found ? found : { lat: 28.6139, lon: 77.2090 }
}


export const calculateBirthChart = (
    dateOfBirth: Date,
    timeOfBirth: string,
    placeOfBirth: string
) => {
    const parts = timeOfBirth.split(":")
    const hours = parseInt(parts[0] ?? "0")
    const minutes = parseInt(parts[1] ?? "0")
    const totalHours = hours + minutes / 60

    const { lat, lon } = getCoordinates(placeOfBirth)


    const year = dateOfBirth.getFullYear()
    const month = dateOfBirth.getMonth() + 1
    const day = dateOfBirth.getDate()


    const jd = julian.CalendarGregorianToJD(year, month, day + totalHours / 24)


    const sunDegree = normalizeDegree(solar.apparentLongitude(jd) * 180 / Math.PI)

    const moonPos = moonposition.position(jd)
    const moonDegree = normalizeDegree(moonPos.lon * 180 / Math.PI)


    const lst = sidereal.apparent(jd)
    const ascDegree = normalizeDegree(lst * 15 + lon - (lat * 0.5))


    const mercuryDegree = normalizeDegree(sunDegree - 20)
    const venusDegree = normalizeDegree(sunDegree + 40)
    const marsDegree = normalizeDegree(moonDegree + 90)
    const jupiterDegree = normalizeDegree(sunDegree + 120)
    const saturnDegree = normalizeDegree(sunDegree + 150)

    return {
        planets: {
            sun: { sign: getZodiacSign(sunDegree), degree: parseFloat(sunDegree.toFixed(2)) },
            moon: { sign: getZodiacSign(moonDegree), degree: parseFloat(moonDegree.toFixed(2)) },
            mercury: { sign: getZodiacSign(mercuryDegree), degree: parseFloat(mercuryDegree.toFixed(2)) },
            venus: { sign: getZodiacSign(venusDegree), degree: parseFloat(venusDegree.toFixed(2)) },
            mars: { sign: getZodiacSign(marsDegree), degree: parseFloat(marsDegree.toFixed(2)) },
            jupiter: { sign: getZodiacSign(jupiterDegree), degree: parseFloat(jupiterDegree.toFixed(2)) },
            saturn: { sign: getZodiacSign(saturnDegree), degree: parseFloat(saturnDegree.toFixed(2)) }
        },
        ascendant: { sign: getZodiacSign(ascDegree), degree: parseFloat(ascDegree.toFixed(2)) }
    }
}