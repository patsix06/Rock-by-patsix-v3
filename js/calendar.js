import { render } from "./common.js";
import EVENTS, { EVENT_TYPES } from "./rockDays.js";

const MONTHS = ["január", "február", "marec", "apríl", "máj", "jún",
    "júl", "august", "september", "október", "november", "december"];
const MONTHS_GEN = ["januára", "februára", "marca", "apríla", "mája", "júna",
    "júla", "augusta", "septembra", "októbra", "novembra", "decembra"];

// celé číslo v rozsahu min..max, inak náhradná hodnota
function toInt(value, fallback, min, max) {
    const n = Number(value);
    return Number.isInteger(n) && n >= min && n <= max ? n : fallback;
}

function yearsAgoText(n) {
    if (n === 0) return "tento rok";
    if (n === 1) return "pred 1 rokom";
    if (n > 1) return `pred ${n} rokmi`;
    return "";
}

/**
 * Trasa kalendára: #kalendar/rok/mesiac/deň (všetky parametre sú nepovinné).
 * Bez parametrov sa zobrazí aktuálny mesiac s vybraným dnešným dňom.
 */
export default function showCalendar(targetElm, yearFromHash, monthFromHash, dayFromHash) {
    const now = new Date();
    const todayY = now.getFullYear();
    const todayM = now.getMonth() + 1;
    const todayD = now.getDate();

    const year = toInt(yearFromHash, todayY, 1900, 2200);
    const month = toInt(monthFromHash, todayM, 1, 12);
    const daysInMonth = new Date(year, month, 0).getDate();

    let selectedDay = dayFromHash ? toInt(dayFromHash, 0, 1, daysInMonth) : 0;
    if (!dayFromHash && year === todayY && month === todayM) selectedDay = todayD;

    // dni v mesiaci, ku ktorým existuje aspoň jedna udalosť
    const daysWithFacts = new Set(EVENTS.filter(e => e.month === month).map(e => e.day));

    // mriežka: najprv prázdne políčka do pondelka (týždeň začína pondelkom), potom dni
    const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
    const days = [];
    for (let i = 0; i < offset; i++) days.push({ empty: true });
    for (let d = 1; d <= daysInMonth; d++) {
        days.push({
            day: d,
            link: `#kalendar/${year}/${month}/${d}`,
            isToday: year === todayY && month === todayM && d === todayD,
            isSelected: d === selectedDay,
            hasFacts: daysWithFacts.has(d)
        });
    }

    // udalosti vybraného dňa, zoskupené podľa typu (poradie skupín určuje EVENT_TYPES)
    const dayEvents = selectedDay
        ? EVENTS.filter(e => e.month === month && e.day === selectedDay)
        : [];
    const typeOf = e => (EVENT_TYPES[e.type] ? e.type : "ine");

    const groups = Object.keys(EVENT_TYPES)
        .map(key => ({
            typeClass: key,
            label: EVENT_TYPES[key].label,
            icon: EVENT_TYPES[key].icon,
            facts: dayEvents
                .filter(e => typeOf(e) === key)
                .sort((a, b) => a.year - b.year)
                .map(e => ({
                    year: e.year,
                    yearsAgo: yearsAgoText(todayY - e.year),
                    hasTitle: Boolean(e.title),
                    title: e.title,
                    text: e.text
                }))
        }))
        .filter(g => g.facts.length > 0);

    const prev = month === 1 ? [year - 1, 12] : [year, month - 1];
    const next = month === 12 ? [year + 1, 1] : [year, month + 1];

    render(targetElm, "template-kalendar", {
        monthName: MONTHS[month - 1],
        year: year,
        prevLink: `#kalendar/${prev[0]}/${prev[1]}`,
        nextLink: `#kalendar/${next[0]}/${next[1]}`,
        days: days,
        hasSelected: selectedDay > 0,
        selectedLabel: `${selectedDay}. ${MONTHS_GEN[month - 1]}`,
        hasFacts: dayEvents.length > 0,
        groups: groups
    });
}
