import { URL_BASE, COMMENTS_PER_PAGE, render, request } from "./common.js";
import { fillAuthors } from "./googleSignIn.js";

/**
 * Stiahne komentáre k článku a zobrazí ich (so stránkovaním po 10) v elemente targetElm.
 * Pod komentármi je tlačidlo Add Comment, ktoré zobrazí formulár na nový komentár.
 *
 * @param targetElm - id elementu, kam sa komentáre vykreslia (pod článkom)
 * @param artId - id článku
 * @param artOffset - offset zoznamu článkov (na návrat)
 * @param artMax - počet článkov na stránku v zozname (na návrat)
 * @param commentOffset - offset komentárov
 */
export default function initComments(targetElm, artId, artOffset, artMax, commentOffset) {
    const url = `${URL_BASE}/article/${artId}/comment?max=${COMMENTS_PER_PAGE}&offset=${commentOffset}`;

    request("GET", url)
        .then(data => {
            const comments = data.comments || [];
            const totalCount = data.meta ? data.meta.totalCount : comments.length;
            const base = `#article/${artId}/${artOffset}/${artMax}`;
            const hasPrev = commentOffset > 0;
            const hasNext = commentOffset + COMMENTS_PER_PAGE < totalCount;

            render(targetElm, "template-comments", {
                comments: comments.map(c => ({
                    author: c.author,
                    text: c.text,
                    createdDate: c.dateCreated
                        ? new Date(c.dateCreated).toLocaleDateString("sk-SK")
                        : ""
                })),
                totalCount: totalCount,
                hasPaging: hasPrev || hasNext,
                hasPrev: hasPrev,
                hasNext: hasNext,
                prevLink: `${base}/${Math.max(0, commentOffset - COMMENTS_PER_PAGE)}`,
                nextLink: `${base}/${commentOffset + COMMENTS_PER_PAGE}`,
                pageNo: Math.floor(commentOffset / COMMENTS_PER_PAGE) + 1,
                pageCount: Math.max(1, Math.ceil(totalCount / COMMENTS_PER_PAGE))
            });

            wireCommentForm(targetElm, artId, artOffset, artMax, commentOffset);
            fillAuthors();
        })
        .catch(err => {
            render(targetElm, "template-comments-error", { errMessage: err.message });
        });
}

function wireCommentForm(targetElm, artId, artOffset, artMax, commentOffset) {
    const wrap = document.getElementById("commentFormWrap");
    const showBt = document.getElementById("btShowCommentForm");
    const cancelBt = document.getElementById("btCancelComment");
    const form = document.getElementById("commentForm");
    const errElm = document.getElementById("commentError");

    showBt.onclick = () => {
        wrap.hidden = false;
        showBt.hidden = true;
        form.elements["author"].focus();
    };

    cancelBt.onclick = () => {
        form.reset();
        errElm.textContent = "";
        wrap.hidden = true;
        showBt.hidden = false;
    };

    form.onsubmit = event => {
        event.preventDefault();
        const submitBt = form.querySelector('button[type="submit"]');
        const comment = {
            author: form.elements["author"].value.trim(),
            text: form.elements["text"].value.trim()
        };

        errElm.textContent = "";
        submitBt.disabled = true;

        request("POST", `${URL_BASE}/article/${artId}/comment`, comment)
            .then(() => initComments(targetElm, artId, artOffset, artMax, commentOffset))
            .catch(err => {
                errElm.textContent = "Komentár sa nepodarilo pridať: " + err.message;
                submitBt.disabled = false;
            });
    };
}
