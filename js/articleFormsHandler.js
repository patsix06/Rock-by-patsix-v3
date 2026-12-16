import { URL_BASE, BLOG_TAG, request } from "./common.js";

export default class ArticleFormsHandler {

    /**
     * @param formId - id formulára v DOM
     * @param artId - id upravovaného článku (pre nový článok null)
     * @param offset - offset zoznamu článkov, na ktorý sa treba vrátiť
     * @param max - počet článkov na stránku v zozname
     */
    assignFormAndArticle(formId, artId, offset, max) {
        const form = document.getElementById(formId);
        form.onsubmit = event => this.processForm(event, artId, offset, max);
    }

    processForm(event, artId, offset, max) {
        event.preventDefault();

        const form = event.target;
        const errElm = document.getElementById("formError");
        const submitBt = form.querySelector('button[type="submit"]');

        const tags = form.elements["tags"].value
            .split(",")
            .map(t => t.trim())
            .filter(t => t && t !== BLOG_TAG);
        tags.push(BLOG_TAG);

        const article = {
            title: form.elements["title"].value.trim(),
            content: form.elements["content"].value.trim(),
            tags: tags
        };
        const author = form.elements["author"].value.trim();
        if (author) article.author = author;
        const imageLink = form.elements["imageLink"].value.trim();
        if (imageLink) article.imageLink = imageLink;

        const isEdit = Boolean(artId);
        const method = isEdit ? "PUT" : "POST";
        const url = isEdit ? `${URL_BASE}/article/${artId}` : `${URL_BASE}/article`;

        errElm.textContent = "";
        submitBt.disabled = true;

        request(method, url, article)
            .then(saved => {
                const id = isEdit ? artId : (saved && saved.id);
                window.location.hash = id
                    ? `#article/${id}/${offset}/${max}`
                    : `#articles/${offset}/${max}`;
            })
            .catch(err => {
                errElm.textContent = "Uloženie článku zlyhalo: " + err.message;
                submitBt.disabled = false;
            });
    }
}
