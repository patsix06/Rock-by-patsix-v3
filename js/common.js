import Mustache from "./mustache.js";

export const URL_BASE = "https://wt.kpi.fei.tuke.sk/api";
export const ARTICLES_PER_PAGE = 20;
export const COMMENTS_PER_PAGE = 10;

// skryté kľúčové slovo, ktoré dostane každý článok z nášho blogu
export const BLOG_TAG = "rockblogpatsix";

// predvolený filter zoznamu, kým si používateľ nevyberie tlačidlom
// true  = v zozname sa zobrazia len články s naším tagom (doplňujúca úloha)
// false = zobrazia sa všetky články zo servera, aj od ostatných
export const ONLY_MY_ARTICLES = false;

export function render(targetElm, templateId, data) {
    document.getElementById(targetElm).innerHTML =
        Mustache.render(document.getElementById(templateId).innerHTML, data);
}

export function showError(targetElm, message) {
    render(targetElm, "template-articles-error", { errMessage: message });
}

/**
 * Pole kľúčových slov -> text pre zobrazenie/editáciu (bez skrytého tagu blogu).
 */
export function tagsToText(tags) {
    const list = Array.isArray(tags) ? tags : String(tags || "").split(",");
    return list
        .map(t => String(t).trim())
        .filter(t => t && t !== BLOG_TAG)
        .join(", ");
}

/**
 * Obálka okolo AJAX XMLHttpRequest vracajúca Promise.
 * Pre odpoveď s kódom 2xx vráti rozparsované JSON (alebo null pri prázdnom tele),
 * inak zamietne Promise s Error.
 */
export function request(method, url, body) {
    return new Promise((resolve, reject) => {
        const ajax = new XMLHttpRequest();

        ajax.addEventListener("load", function () {
            if (this.status >= 200 && this.status < 300) {
                try {
                    resolve(this.responseText ? JSON.parse(this.responseText) : null);
                } catch (e) {
                    resolve(null);
                }
            } else {
                reject(new Error(`${this.status}: ${this.statusText || this.responseText}`));
            }
        });
        ajax.addEventListener("error", () => reject(new Error("Server sa nepodarilo kontaktovať.")));

        ajax.open(method, url, true);
        if (body !== undefined) {
            ajax.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
            ajax.send(JSON.stringify(body));
        } else {
            ajax.send();
        }
    });
}