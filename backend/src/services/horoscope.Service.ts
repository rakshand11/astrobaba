import axios from "axios";
import { HoroscopeCacheModel } from "../model/horoscope.model.js";

const getDateKey = (period: string): string => {
    const now = new Date();
    if (period === "daily") {
        return now.toISOString().split("T")[0] as string;
    } else if (period === "weekly") {
        const startOfYear = new Date(now.getFullYear(), 0, 1);
        const weekNumber = Math.ceil(((now.getTime() - startOfYear.getTime()) / 86400000 + 1) / 7);
        return `${now.getFullYear()}-W${weekNumber}`;
    } else if (period === "monthly") {
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    } else {
        return now.toISOString().split("T")[0] as string;
    }
}

export const fetchHoroscope = async (sign: string, period: string) => {
    console.log("SIGN:", sign);
    console.log("PERIOD:", period);
    const dateKey = getDateKey(period);
    const filter = { sign, period, dateKey };

    const cached = await HoroscopeCacheModel.findOne(filter as any);
    if (cached) {
        console.log(`[Cache HIT] ${sign} ${period}`);
        return cached.data;
    }

    console.log(`[Cache MISS] Fetching ${sign} ${period} from API`);

    const response = await axios.get(
        `https://freehoroscopeapi.com/api/v1/get-horoscope/${period}?sign=${sign}`
    );

    const data = response.data;

    await HoroscopeCacheModel.findOneAndUpdate(
        filter as any,
        { data, fetchedAt: new Date() },
        { upsert: true, new: true }
    );

    return data;
}