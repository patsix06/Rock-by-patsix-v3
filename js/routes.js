import processOpnFrmData from "./addOpinion.js";
import initGuitar, { playIntro } from "./guitar.js";
import ArticleFormsHandler from "./articleFormsHandler.js";
import initComments from "./comments.js";
import { fillAuthors } from "./googleSignIn.js";
import showCalendar from "./calendar.js";
import {
    URL_BASE, BLOG_TAG, ONLY_MY_ARTICLES, ARTICLES_PER_PAGE,
    render, request, showError, tagsToText
} from "./common.js";

const STORAGE_KEY = "rockBlogOpinions";

const GENRES = {
    rockandroll: "Rock and Roll",
    klasicky: "Klasický rock",
    metal: "Metal",
    heavymetal: "Heavy Metal",
    hevaymetal: "Heavy Metal",   // starý preklep z prvého zadania, aby sa staré dáta zobrazili správne
    glammetal: "Glam Metal"
};

const articleFormsHandler = new ArticleFormsHandler();

// ---------- filter zoznamu: všetky články / len moje (s tagom blogu) ----------
const FILTER_KEY = "rockBlogArticleFilter";

function onlyMine() {
    const stored = localStorage[FILTER_KEY];
    return stored ? stored === "mine" : ONLY_MY_ARTICLES;
}

function wireArticleFilter(max) {
    const setFilter = mine => {
        localStorage[FILTER_KEY] = mine ? "mine" : "all";
        const target = `#articles/0/${max}`;
        if (window.location.hash === target) {
            fetchAndDisplayArticles("router-view", 0, max);
        } else {
            window.location.hash = target;
        }
    };
    document.getElementById("btFilterAll").onclick = () => setFilter(false);
    document.getElementById("btFilterMine").onclick = () => setFilter(true);
}

// offset a max z hashu -> čísla s predvolenými hodnotami
function pageParams(offsetFromHash, maxFromHash) {
    return {
        offset: Number(offsetFromHash) || 0,
        max: Number(maxFromHash) || ARTICLES_PER_PAGE
    };
}

// ---------- názory návštevníkov ----------
function createHtml4opinions(targetElm) {
    const stored = localStorage[STORAGE_KEY];
    const opinions = stored ? JSON.parse(stored) : [];

    const views = opinions.map(o => ({
        name: o.name,
        email: o.email,
        imageUrl: o.imageUrl,
        hasImage: Boolean(o.imageUrl),
        keywords: o.keywords,
        hasKeywords: Boolean(o.keywords),
        genreLabel: GENRES[o.genre] ?? o.genre,
        newsletterMessage: o.newsletter
            ? "Chce dostávať novinky o blogu."
            : "Novinky o blogu nechce dostávať.",
        comment: o.comment,
        createdDate: new Date(o.created).toLocaleDateString("sk-SK")
    }));

    render(targetElm, "template-opinions", { opinions: views });
}

// ---------- zoznam článkov (stránkovanie + telá článkov) ----------
function fetchAndDisplayArticles(targetElm, offsetFromHash, maxFromHash) {
    const { offset, max } = pageParams(offsetFromHash, maxFromHash);
    const mine = onlyMine();
    const tagQuery = mine ? `tag=${encodeURIComponent(BLOG_TAG)}&` : "";
    const url = `${URL_BASE}/article?${tagQuery}max=${max}&offset=${offset}`;

    request("GET", url)
        .then(data => {
            const totalCount = data.meta.totalCount;

            // po vymazaní posledného článku na strane sa vrátime o stranu späť
            if (data.articles.length === 0 && offset > 0) {
                window.location.replace(`#articles/${Math.max(0, offset - max)}/${max}`);
                return;
            }

            // zoznam neobsahuje telá článkov, tie dotiahneme samostatnými požiadavkami
            const withContent = data.articles.map(article =>
                request("GET", `${URL_BASE}/article/${article.id}`).then(
                    full => ({ ...article, content: full.content }),
                    () => ({ ...article, content: "" })
                )
            );

            return Promise.all(withContent).then(articles => {
                render(targetElm, "template-articles", {
                    articles: articles.map(a => ({
                        ...a,
                        detailLink: `#article/${a.id}/${offset}/${max}`
                    })),
                    hasPrev: offset > 0,
                    hasNext: offset + max < totalCount,
                    prevLink: `#articles/${Math.max(0, offset - max)}/${max}`,
                    nextLink: `#articles/${offset + max}/${max}`,
                    pageNo: Math.floor(offset / max) + 1,
                    pageCount: Math.max(1, Math.ceil(totalCount / max)),
                    filterMine: mine,
                    filterAll: !mine
                });
                wireArticleFilter(max);
            });
        })
        .catch(err => showError(targetElm, err.message));
}

// ---------- detail článku + komentáre ----------
function fetchAndDisplayArticleDetail(targetElm, artIdFromHash, offsetFromHash, maxFromHash, commentOffsetFromHash) {
    const { offset, max } = pageParams(offsetFromHash, maxFromHash);
    const commentOffset = Number(commentOffsetFromHash) || 0;

    request("GET", `${URL_BASE}/article/${artIdFromHash}`)
        .then(article => {
            const tags = tagsToText(article.tags);
            render(targetElm, "template-article", {
                ...article,
                tags: tags,
                hasTags: Boolean(tags),
                backLink: `#articles/${offset}/${max}`,
                editLink: `#artEdit/${article.id}/${offset}/${max}`,
                deleteLink: `#artDelete/${article.id}/${offset}/${max}`
            });
            initComments("article-comments", article.id, offset, max, commentOffset);
        })
        .catch(err => showError(targetElm, err.message));
}

// ---------- editácia článku ----------
function editArticle(targetElm, artIdFromHash, offsetFromHash, maxFromHash) {
    const { offset, max } = pageParams(offsetFromHash, maxFromHash);

    request("GET", `${URL_BASE}/article/${artIdFromHash}`)
        .then(article => {
            render(targetElm, "template-article-form", {
                ...article,
                tags: tagsToText(article.tags),
                formTitle: "Úprava článku",
                submitBtTitle: "Uložiť článok",
                backLink: `#article/${artIdFromHash}/${offset}/${max}`
            });
            articleFormsHandler.assignFormAndArticle("articleForm", artIdFromHash, offset, max);
            fillAuthors();
        })
        .catch(err => showError(targetElm, err.message));
}

// ---------- pridanie nového článku ----------
function insertArticle(targetElm) {
    render(targetElm, "template-article-form", {
        formTitle: "Nový článok",
        submitBtTitle: "Pridať článok",
        backLink: `#articles/0/${ARTICLES_PER_PAGE}`
    });
    articleFormsHandler.assignFormAndArticle("articleForm", null, 0, ARTICLES_PER_PAGE);
    fillAuthors();
}

// ---------- vymazanie článku ----------
function deleteArticle(targetElm, artIdFromHash, offsetFromHash, maxFromHash) {
    const { offset, max } = pageParams(offsetFromHash, maxFromHash);

    if (!window.confirm("Naozaj chceš tento článok vymazať?")) {
        window.location.replace(`#article/${artIdFromHash}/${offset}/${max}`);
        return;
    }

    request("DELETE", `${URL_BASE}/article/${artIdFromHash}`)
        .then(() => window.location.replace(`#articles/${offset}/${max}`))
        .catch(err => showError(targetElm, err.message));
}

// ---------- statické podstránky (obsah len zo šablóny) ----------
function staticRoute(hash) {
    return {
        hash: hash,
        target: "router-view",
        getTemplate: targetElm => render(targetElm, "template-" + hash, {})
    };
}

// ---------- pole trás ----------
export default [
    {
        hash: "welcome",
        target: "router-view",
        getTemplate: targetElm => {
            render(targetElm, "template-welcome", {});
            const gitaraIcon = document.querySelector("#" + targetElm + " .gitara");
            if (gitaraIcon) {
                gitaraIcon.style.cursor = "pointer";
                gitaraIcon.title = "Ťukni a zahrá sa intro";
                gitaraIcon.onclick = () => playIntro(gitaraIcon);
            }
        }
    },
    staticRoute("rock"),
    staticRoute("interpreti"),
    staticRoute("albumy"),
    staticRoute("playlist"),
    {
        hash: "gitara",
        target: "router-view",
        getTemplate: targetElm => {
            render(targetElm, "template-gitara", {});
            initGuitar("guitar", "guitarChords", "guitarInfo");
        }
    },
    {
        hash: "kalendar",
        target: "router-view",
        getTemplate: showCalendar
    },
    {
        hash: "articles",
        target: "router-view",
        getTemplate: fetchAndDisplayArticles
    },
    {
        hash: "article",
        target: "router-view",
        getTemplate: fetchAndDisplayArticleDetail
    },
    {
        hash: "artEdit",
        target: "router-view",
        getTemplate: editArticle
    },
    {
        hash: "artInsert",
        target: "router-view",
        getTemplate: insertArticle
    },
    {
        hash: "artDelete",
        target: "router-view",
        getTemplate: deleteArticle
    },
    {
        hash: "opinions",
        target: "router-view",
        getTemplate: createHtml4opinions
    },
    {
        hash: "addOpinion",
        target: "router-view",
        getTemplate: targetElm => {
            render(targetElm, "template-addOpinion", {});
            document.getElementById("opinionForm").onsubmit = processOpnFrmData;
            fillAuthors();
        }
    }
];
