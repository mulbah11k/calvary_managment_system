function getAuthenticationToken() {
  return $("#authentication").val();
}
function updateButtonText() {
  const e = document.getElementById("lazySelectCurrency").value;
  if (!/^[a-zA-Z]{3}$/.test(e))
    return void displayMessage(
      "Empty Field",
      "Invalid currency format.",
      "warning"
    );
  const t = JSON.parse(JSON.parse(localStorage.getItem("rates")));
  if (null === t)
    return void displayMessage(
      "Empty Field",
      "Rates data not found.",
      "warning"
    );
  const a = parseFloat(t["USD_" + e]);
  if (isNaN(a))
    return void displayMessage(
      "Empty Field",
      "Conversion rate not found.",
      "warning"
    );
  let n = 1 * a;
  let o = numberFormats(n * t.commission + n);
  (resultText = `LAZY GOES FOR ${e}${o}`.toUpperCase()),
    $("#LazyProcess").text(resultText),
    (document.querySelector(
      "#lazy_button button"
    ).textContent = `PAY ${e}${o}`);
}
function fetchNominees(e) {
  const t = document.getElementById("lazySelectNominee");
  showLoader();
  const a = `//${
    window.location.host
  }/api/nominees?project=${e}&t=${new Date().getTime()}`;
  fetch(a)
    .then((e) => e.json())
    .then((e) => {
      hideLoader(),
        (t.innerHTML = '<option value="" hidden>choose Contestant</option>'),
        "success" === e.status
          ? e.message.forEach((e) => {
              let a = document.createElement("option");
              (a.value = e.reference),
                (a.textContent = e.title),
                t.appendChild(a);
            })
          : swal(e.message, { icon: "error" });
    })
    .catch((e) => {
      hideLoader(), swal(e, { icon: "error" });
    });
}
async function handleSubmit(e) {
  e.preventDefault();
  const t = document.getElementById("lazyvoting");
  showLoader();
  const a = $("#LazyModal"),
    n = $("#LoginModal"),
    o = document.getElementById("lazySelectProject").value,
    r = document.getElementById("lazySelectNominee").value,
    i = document.getElementById("lazySelectCurrency").value;
  if (!o || !r || !i)
    return (
      hideLoader(),
      void displayMessage(
        "Empty Fields",
        "All fields must be selected.",
        "warning"
      )
    );
  const s = `//${window.location.host}/payleo/lazy?v=${generateUUID()}`,
    c = localStorage.getItem("VotingAccount"),
    l = getAuthenticationToken(),
    d = new FormData(t);
  d.append("email", c),
    d.append("africa_votes_auth", l),
    d.append("voter_id", voter_id),
    d.append("voterid", voterid),
    fetch(s, { method: "POST", body: d })
      .then((e) => e.json())
      .then((e) => {
        updateAuthValues(e.token),
          "SUCCESS" === e.status
            ? (a.modal("hide"), processPayment(e))
            : "LOGIN" === e.status
            ? (hideLoader(), n.modal("show"), a.modal("hide"))
            : "ERROR" === e.status
            ? (hideLoader(), swal(e.message, { icon: "warning" }))
            : (hideLoader(), swal("UNKNOWN", { icon: "warning" }));
      })
      .catch((e) => {
        hideLoader(), swal(e, { icon: "error" });
      });
}
function processPayment(e) {
  "ravepay" === e.gateway
    ? FlutterProcess(e)
    : (hideLoader(), YoProcess(e, "lazy"));
}
document.addEventListener("DOMContentLoaded", function () {
  const e = document.getElementById("lazySelectProject"),
    t =
      (document.getElementById("lazySelectNominee"),
      document.getElementById("lazySelectCurrency")),
    a = document.getElementById("lazyvoting");
  e &&
    e.addEventListener("change", function () {
      const e = this.value;
      e && fetchNominees(e);
    }),
    t && t.addEventListener("change", updateButtonText),
    a && a.addEventListener("submit", handleSubmit);
}),
  $(document).ready(function () {
    $(document).on("click", ".africavotes", function (e) {
      if (
        (e.preventDefault(),
        showLoader(),
        setTimeout(hideLoader, 1e4),
        "a" === this.tagName.toLowerCase() &&
          (window.location.href = this.href),
        "button" === this.tagName.toLowerCase())
      ) {
        var t = this.getAttribute("onclick"),
          a = t && t.match(/location.href='([^']+)'/);
        a && a[1]
          ? (window.location.href = a[1])
          : "submit" === this.type && $(this).closest("form").submit();
      }
    }),
      $(window).on("load", function () {
        hideLoader();
      });
  }),
  $(document).ready(function () {
    $("[data-tutorial]").on("click", function () {
      !(function (e) {
        showLoader();
        var t = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#&?]*).*/,
          a = e.match(t),
          n = "https://www.youtube.com/embed/" + a[2],
          o = $("<iframe />", {
            src: n,
            width: "100%",
            height: "500px",
            frameborder: 0,
            allow:
              "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
            allowfullscreen: !0,
          });
        o.on("load", function () {
          hideLoader();
        }),
          $("#TutorialModal .modal-body .row").append(o),
          $("#TutorialModal").modal("show");
      })($(this).attr("data-tutorial"));
    }),
      $("#TutorialModal").on("show.bs.modal", function (e) {
        $("#howToVote").modal("hide");
      }),
      $("#TutorialModal").on("hidden.bs.modal", function (e) {
        $("#TutorialModal .modal-body .row").empty();
      });
  });
for (
  var select = document.getElementById("selectCountry"),
    countries = new Array(
      "Afghanistan",
      "Albania",
      "Algeria",
      "Andorra",
      "Angola",
      "Antarctica",
      "Antigua and Barbuda",
      "Argentina",
      "Armenia",
      "Australia",
      "Austria",
      "Azerbaijan",
      "Bahamas",
      "Bahrain",
      "Bangladesh",
      "Barbados",
      "Belarus",
      "Belgium",
      "Belize",
      "Benin",
      "Bermuda",
      "Bhutan",
      "Bolivia",
      "Bosnia and Herzegovina",
      "Botswana",
      "Brazil",
      "Brunei",
      "Bulgaria",
      "Burkina Faso",
      "Burma",
      "Burundi",
      "Cambodia",
      "Cameroon",
      "Canada",
      "Cape Verde",
      "Central African Republic",
      "Chad",
      "Chile",
      "China",
      "Colombia",
      "Comoros",
      "Congo, Democratic Republic",
      "Congo, Republic of the",
      "Costa Rica",
      "Cote d'Ivoire",
      "Croatia",
      "Cuba",
      "Cyprus",
      "Czech Republic",
      "Denmark",
      "Djibouti",
      "Dominica",
      "Dominican Republic",
      "East Timor",
      "Ecuador",
      "Egypt",
      "El Salvador",
      "Equatorial Guinea",
      "Eritrea",
      "Estonia",
      "Ethiopia",
      "Fiji",
      "Finland",
      "France",
      "Gabon",
      "Gambia",
      "Georgia",
      "Germany",
      "Ghana",
      "Greece",
      "Greenland",
      "Grenada",
      "Guatemala",
      "Guinea",
      "Guinea-Bissau",
      "Guyana",
      "Haiti",
      "Honduras",
      "Hong Kong",
      "Hungary",
      "Iceland",
      "India",
      "Indonesia",
      "Iran",
      "Iraq",
      "Ireland",
      "Israel",
      "Italy",
      "Jamaica",
      "Japan",
      "Jordan",
      "Kazakhstan",
      "Kenya",
      "Kiribati",
      "Korea, North",
      "Korea, South",
      "Kuwait",
      "Kyrgyzstan",
      "Laos",
      "Latvia",
      "Lebanon",
      "Lesotho",
      "Liberia",
      "Libya",
      "Liechtenstein",
      "Lithuania",
      "Luxembourg",
      "Macedonia",
      "Madagascar",
      "Malawi",
      "Malaysia",
      "Maldives",
      "Mali",
      "Malta",
      "Marshall Islands",
      "Mauritania",
      "Mauritius",
      "Mexico",
      "Micronesia",
      "Moldova",
      "Mongolia",
      "Morocco",
      "Monaco",
      "Mozambique",
      "Namibia",
      "Nauru",
      "Nepal",
      "Netherlands",
      "New Zealand",
      "Nicaragua",
      "Niger",
      "Nigeria",
      "Norway",
      "Oman",
      "Pakistan",
      "Panama",
      "Papua New Guinea",
      "Paraguay",
      "Peru",
      "Philippines",
      "Poland",
      "Portugal",
      "Qatar",
      "Romania",
      "Russia",
      "Rwanda",
      "Samoa",
      "San Marino",
      " Sao Tome",
      "Saudi Arabia",
      "Senegal",
      "Serbia and Montenegro",
      "Seychelles",
      "Sierra Leone",
      "Singapore",
      "Slovakia",
      "Slovenia",
      "Solomon Islands",
      "Somalia",
      "South Africa",
      "Spain",
      "Sri Lanka",
      "Sudan",
      "Suriname",
      "Swaziland",
      "Sweden",
      "Switzerland",
      "Syria",
      "Taiwan",
      "Tajikistan",
      "Tanzania",
      "Thailand",
      "Togo",
      "Tonga",
      "Trinidad and Tobago",
      "Tunisia",
      "Turkey",
      "Turkmenistan",
      "Uganda",
      "Ukraine",
      "United Arab Emirates",
      "United Kingdom",
      "United States",
      "Uruguay",
      "Uzbekistan",
      "Vanuatu",
      "Venezuela",
      "Vietnam",
      "Yemen",
      "Zambia",
      "Zimbabwe"
    ),
    i = 0;
  i < countries.length;
  i++
) {
  var option = document.createElement("option"),
    txt = document.createTextNode(countries[i]);
  option.appendChild(txt),
    option.setAttribute("value", countries[i]),
    select.insertBefore(option, select.lastChild);
}
function validateEmail(e) {
  return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
    String(e).toLowerCase()
  );
}
function updateFormButtonText() {
  const e = document.getElementById("register_currency"),
    t = document.getElementById("formFee"),
    a = document.getElementById("FormProcess"),
    n = document.querySelector("#form_registration_button button"),
    o = e ? e.value : null,
    r = t ? parseFloat(t.value) : 0;
  if (!o || !/^[a-zA-Z]{3}$/.test(o))
    return (
      a && (a.textContent = ""),
      void (
        n && (n.textContent = r > 0 ? `PAY ($${r.toFixed(2)})` : "Send Form")
      )
    );
  let i = {};
  try {
    i = JSON.parse(JSON.parse(localStorage.getItem("rates")));
  } catch (e) {
    return (
      console.error("Error parsing localStorage rates:", e),
      void (a && (a.textContent = "Error loading currency rates"))
    );
  }
  const s = "USD_" + o.toUpperCase(),
    c = parseFloat(i[s]),
    l = parseFloat(i.commission) || 0;
  if (isNaN(c))
    return (
      a && (a.textContent = "Currency rate not found"),
      void (n && (n.textContent = `PAY ($${r.toFixed(2)})`))
    );
  const d = r * c,
    u = numberFormats(d + d * l),
    h = `Form fee in ${o}: ${u}`.toUpperCase();
  a && (a.textContent = h), n && (n.textContent = `PAY ${o}${u}`);
}
function updatePremiumText() {
  const e = document.getElementById("selectProject"),
    t = document.getElementById("select_premium_currency"),
    a = e ? e.value : null,
    n = t ? t.value : null;
  if (!a || !/^[a-zA-Z]{3}$/.test(n))
    return (
      (document.getElementById("SubscribeProcess").textContent = ""),
      void (document.querySelector("#premium_button button").textContent =
        "Upgrade Now")
    );
  let o = [],
    r = {};
  try {
    (o = JSON.parse(JSON.parse(localStorage.getItem("projects")))),
      (r = JSON.parse(JSON.parse(localStorage.getItem("rates"))));
  } catch (e) {
    return void console.error("Error parsing localStorage data:", e);
  }
  const i = o.find((e) => e.url === a),
    s = i ? parseFloat(i.pprice) : 3,
    c = "USD_" + n.toUpperCase(),
    l = parseFloat(r[c]),
    d = parseFloat(r.commission) || 0;
  if (isNaN(l))
    return void displayMessage("Error", "Currency rate not found.", "warning");
  const u = s * l,
    h = numberFormats(u + u * d),
    m = `PREMIUM GOES FOR ${n}${h}`.toUpperCase();
  (document.getElementById("SubscribeProcess").textContent = m),
    (document.querySelector(
      "#premium_button button"
    ).textContent = `PAY ${n}${h}`);
}
function populateDropdown(e) {
  const t = document.getElementById("selectSubject"),
    a = document.getElementById("selectProject"),
    n = document.getElementById("lazySelectProject"),
    o = document.getElementById("currentProject");
  if (!t || !a || !n) return;
  const r = o && o.value ? o.value : null,
    i = (e, t) => {
      t.forEach(function (t) {
        const a = document.createElement("option");
        (a.innerText = t.title),
          a.setAttribute("value", t.url),
          e.appendChild(a);
      });
    };
  if (r) {
    const o = e.find((e) => e.url === r);
    if (!o)
      return void console.warn(
        `Project with URL "${r}" does not exist in the array.`
      );
    i(t, [o]), i(a, [o]), i(n, [o]);
  } else {
    const o = e.filter((e) => "ON" === e.pre && "daily" === e.votes),
      r = e.filter((e) => "ON" === e.lazy && "daily" === e.votes);
    i(t, e), i(a, o), i(n, r);
  }
  if (!r || e.some((e) => e.url === r)) {
    const e = document.createElement("option");
    (e.innerText = "Other Concern"),
      e.setAttribute("value", "other.Concern"),
      t.appendChild(e);
  }
}
function populateDropdowns(e) {
  const t = document.getElementById("selectSubject"),
    a = document.getElementById("selectProject"),
    n = document.getElementById("lazySelectProject"),
    o = e.filter((e) => "ON" === e.pre && "daily" === e.votes),
    r = e.filter((e) => "ON" === e.lazy && "daily" === e.votes);
  e.forEach(function (e) {
    const a = document.createElement("option"),
      n = document.createTextNode(e.title);
    a.appendChild(n),
      a.setAttribute("value", e.url),
      t.appendChild(a.cloneNode(!0));
  }),
    o.forEach(function (e) {
      const t = document.createElement("option"),
        n = document.createTextNode(e.title);
      t.appendChild(n),
        t.setAttribute("value", e.url),
        a.appendChild(t.cloneNode(!0));
    }),
    r.forEach(function (e) {
      const t = document.createElement("option"),
        a = document.createTextNode(e.title);
      t.appendChild(a),
        t.setAttribute("value", e.url),
        n.appendChild(t.cloneNode(!0));
    });
  const i = document.createElement("option"),
    s = document.createTextNode("Other Concern");
  i.appendChild(s), i.setAttribute("value", "other.Concern"), t.appendChild(i);
}
function numberFormats(e, t, a, n) {
  (t = void 0 !== t ? t : 0), (a = a || "."), (n = n || ",");
  var o = parseFloat(e).toFixed(t).split(".");
  return (
    o[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1" + n) + (o[1] ? a + o[1] : "")
  );
}
function ucwords(e) {
  return e.toLowerCase().replace(/(^|\s)\S/g, function (e) {
    return e.toUpperCase();
  });
}
function isPrivateMode() {
  return new Promise((e, t) => {
    detectIncognito()
      .then(function (t) {
        e(t.isPrivate);
      })
      .catch(function (e) {
        console.error("Error detecting incognito mode:", e), t(e);
      });
  });
}
async function getLocalIP() {
  return new Promise((e, t) => {
    const a = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });
    (a.onicecandidate = function (t) {
      if (t.candidate) {
        const n = /([0-9]{1,3}\.){3}[0-9]{1,3}/,
          o = t.candidate.candidate.match(n);
        o && (e(o[0]), (a.onicecandidate = null));
      }
    }),
      a.createDataChannel(""),
      a
        .createOffer()
        .then((e) => a.setLocalDescription(e))
        .catch((e) => {
          console.error("Error during WebRTC offer creation", e), t(e);
        }),
      setTimeout(() => {
        a.close(), t("Timeout: Could not obtain local IP address");
      }, 5e3);
  });
}
async function checkAllStorageMechanisms() {
  const e = [
    checkCacheStorage(),
    checkLocalStorage(),
    checkSessionStorage(),
    checkCookies(),
    checkIndexedDB(),
    checkHistoryState(),
    checkWindowName(),
    checkFaviconCache(),
  ];
  return (await Promise.all(e)).every((e) => !0 === e);
}
async function checkCacheStorage() {
  if (!("caches" in window)) return !1;
  try {
    const e = await caches.open("test-cache"),
      t = new Request("test"),
      a = new Response("test");
    await e.put(t, a);
    const n = await e.match(t);
    return await caches.delete("test-cache"), n && "test" === (await n.text());
  } catch (e) {
    return console.error("Cache Storage check failed:", e), !1;
  }
}
function checkLocalStorage() {
  if ("undefined" == typeof Storage) return !1;
  try {
    localStorage.setItem("test", "test");
    const e = localStorage.getItem("test");
    return localStorage.removeItem("test"), "test" === e;
  } catch (e) {
    return console.error("Local Storage check failed:", e), !1;
  }
}
function checkSessionStorage() {
  if ("undefined" == typeof sessionStorage) return !1;
  try {
    sessionStorage.setItem("test", "test");
    const e = sessionStorage.getItem("test");
    return sessionStorage.removeItem("test"), "test" === e;
  } catch (e) {
    return console.error("Session Storage check failed:", e), !1;
  }
}
function checkCookies() {
  try {
    document.cookie = "testcookie=1; SameSite=Strict;";
    const e = -1 !== document.cookie.indexOf("testcookie=1");
    return (
      (document.cookie =
        "testcookie=1; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"),
      e
    );
  } catch (e) {
    return console.error("Cookies check failed:", e), !1;
  }
}
async function checkIndexedDB() {
  return (
    "indexedDB" in window &&
    new Promise((e) => {
      const t = indexedDB.open("test-db");
      (t.onerror = () => e(!1)),
        (t.onsuccess = (t) => {
          const a = t.target.result,
            n = a.transaction("store", "readwrite").objectStore("store"),
            o = n.put("test", "testKey");
          (o.onerror = () => {
            a.close(), indexedDB.deleteDatabase("test-db"), e(!1);
          }),
            (o.onsuccess = () => {
              const t = n.get("testKey");
              (t.onerror = () => {
                a.close(), indexedDB.deleteDatabase("test-db"), e(!1);
              }),
                (t.onsuccess = () => {
                  const n = "test" === t.result;
                  a.close(), indexedDB.deleteDatabase("test-db"), e(n);
                });
            });
        }),
        (t.onupgradeneeded = (e) => {
          e.target.result.createObjectStore("store");
        });
    })
  );
}
function checkHistoryState() {
  try {
    const e = history.state;
    history.replaceState({ test: "test" }, "");
    const t = history.state && "test" === history.state.test;
    return history.replaceState(e, ""), t;
  } catch (e) {
    return console.error("History State check failed:", e), !1;
  }
}
function checkWindowName() {
  try {
    const e = window.name;
    window.name = "test";
    const t = "test" === window.name;
    return (window.name = e), t;
  } catch (e) {
    return console.error("Window Name check failed:", e), !1;
  }
}
function checkFaviconCache() {
  try {
    return !!document.querySelector("link[rel~='icon']");
  } catch (e) {
    return console.error("Favicon Cache check failed:", e), !1;
  }
}
async function handleVoteClick(e) {
  e.preventDefault(), showLoader();
  if (await isPrivateMode())
    return (
      hideLoader(),
      void displayMessageRefresh(
        "Private Mode Detected.",
        "Switch to non-private mode for a better experience. Turn off Incognito or Private Browsing by opening a new regular window (e.g., 'New Tab' in Chrome, 'New Window' in Firefox/Safari).",
        "warning"
      )
    );
  if (!checkAllStorageMechanisms())
    return (
      hideLoader(),
      void displayMessageRefresh(
        "Browser Unsupported.",
        "Please Switch To Google Chrome, Firefox, Safari, Opera and Try Again.",
        "warning"
      )
    );
  if (!navigator.onLine)
    return (
      hideLoader(),
      void displayMessageRefresh(
        "No Internet Connection",
        "Please check and try again.",
        "warning"
      )
    );
  try {
    const e = localStorage.getItem("VotingAccount");
    if (!e || "" === e.trim()) {
      hideLoader();
      const e = new bootstrap.Modal(document.getElementById("LoginModal")),
        t = bootstrap.Modal.getInstance(document.getElementById("VoteModal"));
      return e.show(), void (t && t.hide());
    }
    const t = localStorage.getItem("votingNumber");
    if (!t || "" === t.trim()) {
      hideLoader();
      const e = new bootstrap.Modal(document.getElementById("phoneNumber")),
        t = bootstrap.Modal.getInstance(document.getElementById("VoteModal"));
      return e.show(), void (t && t.hide());
    }
    const a = await getAndSyncData("choice_reference"),
      n = await getAndSyncData("user_reference"),
      o = localStorage.getItem("VotingAuth"),
      r = $(this),
      i = getAuthenticationToken(),
      s = await getLocalIP();
    handleResponse(
      await $.ajax({
        type: "POST",
        url: `//${window.location.host}/vote?v=${generateUUID()}`,
        data: {
          project_reference: r.data("project_reference"),
          nominee_reference: r.data("nominee_reference"),
          choice_reference: a,
          user_reference: n,
          voting_number: t,
          africa_votes_auth: i,
          email: e,
          auth: o,
          local_ip: s,
        },
        dataType: "json",
      })
    );
  } catch (e) {
    handleError(e);
  }
}
function handleResponse(e) {
  switch ((hideLoader(), updateAuthValues(e.token), e.status)) {
    case "LOGIN":
      $("#LoginModal").modal("show"), $("#VoteModal").modal("hide");
      break;
    case "NUMBER":
      $("#phoneNumber").modal("show"), $("#VoteModal").modal("hide");
      break;
    case "ERROR":
    case "WARNING":
    default:
      $("#VoteModal").modal("hide"),
        swal(e.message, { icon: "warning" }),
        showAds();
      break;
    case "DONE":
      updateUIOnDone(e);
      break;
    case "SUCCESS":
      updateUIOnSuccess(e);
  }
}
function updateUIOnDone(e) {
  saveAccount(e.email),
    $("#VoteModal").modal("hide"),
    swal(e.message, { icon: "info" }),
    showAds();
}
function updateUIOnSuccess(e) {
  const t = { project: e.preference };
  storeAndSyncData("choice_reference", JSON.stringify(t), "ON"),
    saveAccount(e.email),
    $("#VoteModal").modal("hide"),
    $("#" + e.reference).html(e.votes),
    swal(e.message, { icon: "success" }),
    showAds();
}
function handleError(e) {
  hideLoader(),
    navigator.onLine
      ? (console.log(e),
        displayMessageRefresh(
          "UNKNOWN",
          "If this persists, Please refresh",
          "error"
        ))
      : displayMessageRefresh(
          "No Internet Connection",
          "try again.",
          "warning"
        );
}
$(document).ready(function () {
  const e = {};
  $("input[type='file']").on("change", async function () {
    const t = $(this).attr("name"),
      a = this.files[0];
    if (!a) return void (e[t] = null);
    if (
      [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/bmp",
        "image/webp",
        "image/tiff",
        "image/x-icon",
      ].includes(a.type)
    )
      if (a.size > 20971520) e[t] = null;
      else
        try {
          const n = await (function (e) {
            return new Promise((t, a) => {
              const n = URL.createObjectURL(e),
                o = new Image();
              (o.onload = () => {
                const a = 800;
                let r = o.width,
                  i = o.height;
                if (r <= a && i <= a) {
                  URL.revokeObjectURL(n);
                  const a = document.createElement("canvas");
                  (a.width = r), (a.height = i);
                  return (
                    a.getContext("2d").drawImage(o, 0, 0, r, i),
                    void a.toBlob(
                      (a) => {
                        const n = new File(
                          [a],
                          e.name.replace(/\.[^/.]+$/, "") + ".jpg",
                          { type: "image/jpeg" }
                        );
                        t(n);
                      },
                      "image/jpeg",
                      0.7
                    )
                  );
                }
                r > i
                  ? r > a && ((i = Math.round((i * a) / r)), (r = a))
                  : i > a && ((r = Math.round((r * a) / i)), (i = a));
                const s = document.createElement("canvas");
                (s.width = r), (s.height = i);
                s.getContext("2d").drawImage(o, 0, 0, r, i),
                  s.toBlob(
                    (a) => {
                      URL.revokeObjectURL(n);
                      const o = new File(
                        [a],
                        e.name.replace(/\.[^/.]+$/, "") + ".jpg",
                        { type: "image/jpeg" }
                      );
                      t(o);
                    },
                    "image/jpeg",
                    0.7
                  );
              }),
                (o.onerror = () => {
                  URL.revokeObjectURL(n), a(new Error("Image load failed"));
                }),
                (o.src = n);
            });
          })(a);
          e[t] = n;
        } catch (n) {
          console.warn(`Failed to resize ${t}:`, n), (e[t] = a);
        }
    else e[t] = null;
  }),
    $("#register_form").submit(function (t) {
      t.preventDefault();
      let a = [];
      function n(e, t) {
        return a.some((a) => a.field === e && a.message.includes(t));
      }
      if (
        ($(
          "input[type='text'], input[type='email'], input[type='number']"
        ).each(function () {
          const e = $(this);
          if ("hidden" !== e.attr("type") && !e.is(":hidden")) {
            const t = e.attr("type"),
              o = e.val(),
              r = e.attr("name");
            "email" !== t ||
              validateEmail(o) ||
              n(r, "Invalid email format") ||
              a.push({ field: r, message: "Invalid email format for " + r }),
              "number" === t &&
                isNaN(o) &&
                !n(r, "must be a number") &&
                a.push({ field: r, message: r + " must be a number" }),
              "text" !== t ||
                "" !== o.trim() ||
                n(r, "cannot be empty") ||
                a.push({ field: r, message: r + " cannot be empty" });
          }
        }),
        $("input[type='file']").each(function () {
          const t = $(this).attr("name"),
            o = e[t],
            r = this.files[0];
          r || n(t, "no file selected")
            ? !r ||
              o ||
              n(t, "invalid or too large") ||
              a.push({
                field: t,
                message: t + " invalid or too large (max 20 MB)",
              })
            : a.push({ field: t, message: t + " no file selected" });
        }),
        a.length > 0)
      ) {
        hideLoader();
        const e = a.map((e) => e.message).join("\n");
        return void swal("Validation Error", e, "warning");
      }
      const o = new FormData(this);
      $("input[type='file']").each(function () {
        const t = $(this).attr("name"),
          a = e[t];
        a && o.set(t, a);
      }),
        o.append("africa_votes_auth", getAuthenticationToken()),
        showLoader(),
        $.ajax({
          type: "POST",
          url:
            "//" + window.location.host + "/register/form?v=" + generateUUID(),
          data: o,
          processData: !1,
          contentType: !1,
          success: function (e) {
            updateAuthValues(e.token),
              "SUCCESS" === e.status
                ? "ravepay" === e.gateway
                  ? FlutterSubscribe(e)
                  : "yopay" === e.gateway
                  ? (hideLoader(), YoProcess(e, "form"))
                  : (hideLoader(), swal(e.message, { icon: "success" }))
                : (hideLoader(), swal(e.message, { icon: "error" }));
          },
          error: function (e, t, a) {
            hideLoader(), swal("An error occurred: " + a, { icon: "error" });
          },
        });
    });
}),
  document.addEventListener("DOMContentLoaded", function () {
    const e = document.getElementById("register_currency");
    document.getElementById("register_form"),
      document.getElementById("form_registration_button");
    e && e.addEventListener("change", updateFormButtonText),
      updateFormButtonText();
  }),
  document.addEventListener("DOMContentLoaded", function () {
    const e = document.getElementById("selectProject"),
      t = document.getElementById("select_premium_currency"),
      a = document.getElementById("subscription"),
      n = document.getElementById("PremiumModal");
    e && e.addEventListener("change", updatePremiumText),
      t && t.addEventListener("change", updatePremiumText),
      n &&
        $("#PremiumModal").on("shown.bs.modal", function () {
          updatePremiumText();
        }),
      a &&
        a.addEventListener("submit", function (e) {
          e.preventDefault();
        });
  }),
  $(document).ready(function () {
    const e = `//${window.location.host}/payleo/activeProjects`;
    let t = JSON.parse(localStorage.getItem("projects")),
      a = localStorage.getItem("projects_timestamp"),
      n = Date.now();
    const o = document.getElementById("currentProject")?.value?.trim();
    function r(e) {
      try {
        populateDropdown("string" == typeof e ? JSON.parse(e) : e);
      } catch (e) {
        console.error("Error parsing projects data: ", e);
      }
    }
    const i = !a || n - a > 864e5,
      s =
        o &&
        (!t ||
          ((c = t), !(Array.isArray(c) && o && c.some((e) => e.url === o))));
    var c;
    !t || i || s
      ? $.ajax({
          url: `${e}?v=${n}`,
          type: "GET",
          success: function (e) {
            localStorage.setItem("projects", JSON.stringify(e)),
              localStorage.setItem("projects_timestamp", n),
              r(e);
          },
          error: function (e, t, a) {
            console.error("Error fetching projects data: ", t, a);
          },
        })
      : r(t);
  }),
  $("#logout-button").click(function () {
    navigator.onLine
      ? (showLoader(),
        $.ajax({
          type: "GET",
          url: "//" + window.location.host + "/api/logout?v=" + generateUUID(),
          success: function (e) {
            hideLoader(),
              displayMessage(e.status, e.message, "success"),
              $(".accountTag,.AccTag").show(),
              $(".rogouTag,.logouTag").hide();
          },
          error: function (e, t, a) {
            hideLoader(),
              "error" !== t || navigator.onLine
                ? (displayMessageRefresh(
                    "UNKNOWN",
                    "If this persists, Please refresh",
                    "error"
                  ),
                  console.log("Error logging out: " + a))
                : displayMessageRefresh(
                    "No Internet Connection",
                    "Please check and try again.",
                    "warning"
                  );
          },
        }))
      : displayMessageRefresh(
          "No Internet Connection",
          "Please check and try again.",
          "warning"
        );
  }),
  $(document).ready(function () {
    $(".cast_vote_category").on("click", async function (e) {
      e.preventDefault();
      if (await isPrivateMode())
        return (
          hideLoader(),
          void displayMessageRefresh(
            "Private Mode Detected.",
            "Switch to non-private mode for a better experience. Turn off Incognito or Private Browsing by opening a new regular window (e.g., 'New Tab' in Chrome, 'New Window' in Firefox/Safari).",
            "warning"
          )
        );
      if (!checkAllStorageMechanisms())
        return (
          hideLoader(),
          void displayMessageRefresh(
            "Browser Unsupported.",
            "Please Switch To Google Chrome, Firefox, Safari, Opera and Try Again.",
            "warning"
          )
        );
      if (!navigator.onLine)
        return (
          hideLoader(),
          void displayMessageRefresh(
            "No Internet Connection",
            "Please check and try again.",
            "warning"
          )
        );
      $("#VoteModalCategory").modal("hide");
      const t = $("#VoteCategoryData").val();
      if (t && 0 !== t.trim().length) {
        $(this).attr("disabled", "disabled"), showLoader();
        try {
          const e = await getAndSyncData("choice_reference"),
            a = await getAndSyncData("user_reference"),
            n = localStorage.getItem("VotingAccount"),
            o = getAuthenticationToken(),
            r = await getLocalIP();
          handleResponse(
            await $.ajax({
              type: "POST",
              url: `//${
                window.location.host
              }/cvote/category?v=${generateUUID()}`,
              data: {
                formData: t,
                project_reference: $("#VoteCategoryProjectReference").val(),
                choice_reference: e,
                user_reference: a,
                africa_votes_auth: o,
                email: n,
                local_ip: r,
              },
              dataType: "json",
            })
          );
        } catch (e) {
          console.error("Error during voting request:", e), handleError(e);
        } finally {
          $(this).removeAttr("disabled"), hideLoader();
        }
      } else displayMessage("NOTICE!", "Make a selection first!", "warning");
    });
  }),
  $(document).ready(function () {
    var e;
    $(".category-vote").on("click", function (t) {
      if ((t.preventDefault(), (e = $(this)), !navigator.onLine))
        return (
          hideLoader(),
          void displayMessageRefresh(
            "No Internet Connection",
            "Please check and try again.",
            "warning"
          )
        );
      var a = [];
      if (
        ($("input:radio:checked").each(function () {
          a.push($(this).val());
        }),
        0 == a.length)
      )
        displayMessage("NOTICE!", "Make a selection first!!.", "warning");
      else {
        e.attr("disabled", "disabled"), hideLoader();
        var n = e.data("reference");
        $("#categoryProjectReference,#VoteCategoryProjectReference").val(n),
          $("#BoostCategoryData,#VoteCategoryData").val(JSON.stringify(a));
        var o =
          "You selected, " +
          a
            .map(function (e) {
              return JSON.parse(e).choice;
            })
            .join(", ");
        $("#categorySelections,#category_nominee_description").text(o),
          $("#VoteModalCategory").modal("show");
      }
      return !1;
    }),
      $("#VoteModalCategory").on("hidden.bs.modal", function () {
        e.removeAttr("disabled");
      });
  }),
  $(function () {
    function e(e) {
      updateAuthValues(e.token),
        "ERROR" === e.status
          ? (hideLoader(), displayMessage("ATTENTION!", e.message, "warning"))
          : "SUCCESS" === e.status &&
            ($("#CustomModal").modal("hide"),
            (function (e) {
              "ravepay" === e.gateway
                ? FlutterProcess(e)
                : (hideLoader(), YoProcess(e, "payment"));
            })(e));
    }
    function t(e, t, a) {
      hideLoader(),
        "error" !== t || navigator.onLine
          ? (console.error("AJAX Error:", a),
            displayMessageRefresh(
              "UNKNOWN",
              "If this persists, please refresh.",
              "error"
            ))
          : displayMessageRefresh(
              "No Internet Connection",
              "Please check and try again.",
              "warning"
            );
    }
    $("#category_boost_contestant").on("submit", function (a) {
      if ((a.preventDefault(), navigator.onLine))
        if (
          ((n = !0),
          $(this)
            .find("input, textarea, select")
            .each(function () {
              if (!$(this).val()) return (n = !1), !1;
            }),
          n)
        ) {
          var n,
            o =
              localStorage.getItem("VotingAccount") || "boosts@africavotes.com",
            r = new FormData(this);
          r.append("email", o),
            $("#VoteModalCategory, #BoostCategoryModal").modal("hide"),
            showLoader(),
            $.ajax({
              url: `//${
                window.location.host
              }/payleo/category?v=${generateUUID()}`,
              type: "post",
              data: r,
              processData: !1,
              contentType: !1,
              cache: !1,
              async: !0,
              success: e,
              error: t,
            });
        } else
          displayMessage(
            "Empty Field",
            "Please fill all the fields.",
            "warning"
          );
      else
        displayMessageRefresh(
          "No Internet Connection",
          "Please check and try again.",
          "warning"
        );
    });
  }),
  $(document).ready(function () {
    $(".vote-ended").on("click", function (e) {
      displayMessage("VOTING ENDED", "On " + $(this).data("date"), "warning");
    });
  }),
  $(document).ready(function () {
    const e = $(".nominees"),
      t = $("#nominee_title"),
      a = $("#nominee_title_share,#cnominee_title_share"),
      n = $("#nominee_description"),
      o = $("#cast_vote"),
      r = $("#VoteModal"),
      i = $("#CustomModal"),
      s = $("#custom_nominee_name"),
      c = $("#customReference"),
      l = ($("#ChoiceModal"), $("#nominee_choice_name")),
      d = $("#choiceReference"),
      u = $("a.copyLink"),
      h = $("a#vwhatsapp, a#cwhatsapp"),
      m = $("a#vfacebook, a#cfacebook"),
      g = $("a#vtwitter, a#ctwitter");
    function p(e, t, a) {
      const n = "https://africavotes.com/n/" + a,
        o = `${e} is nominated in ${t}, vote using this link:`,
        r = encodeURIComponent(n),
        i = encodeURIComponent(o);
      u.prop("href", n),
        h.prop("href", `whatsapp://send?text=${o} ${n}`),
        m.prop("href", `https://www.facebook.com/sharer/sharer.php?u=${r}`),
        g.prop(
          "href",
          `https://x.com/intent/tweet?url=${r}&text=${i}&via=africa_votes&hashtags=AfricaVotes`
        );
    }
    e.on("click", function (e) {
      e.preventDefault();
      const u = $(this),
        h = ucwords(u.data("title")),
        m = u.data("reference"),
        g = u.data("url"),
        f = u.data("description") || "",
        y = u.data("project"),
        v =
          (u.data("projectowner"),
          u.data("projectboost"),
          u.data("projectvotes")),
        w =
          (u.data("projectend"), u.data("projectstart"), u.data("projectitle")),
        b = ((S = 20), (C = h).length > S ? C.substring(0, S) + "..." : C);
      var C, S;
      t.html(h),
        a.html(`Share ${b}`),
        n.html(f),
        o.data("project_reference", y),
        o.data("nominee_reference", m),
        "daily" === v || "once" === v
          ? ($("#choice_mobile_button button").text("BOOST NOW"),
            l.html(`Boost ${b}`),
            p(h, w, g),
            d.val(m),
            r.modal("show"))
          : (p(h, w, g), s.html(`Vote For ${h}`), c.val(m), i.modal("show"));
    });
  }),
  $(document).ready(function () {
    $(".cast_vote").on("click", handleVoteClick);
  });
var script = document.createElement("script");
function updateAuthValues(e) {
  [
    "authentication",
    "auth1",
    "auth2",
    "auth3",
    "auth4",
    "auth6",
    "auth8",
    "auth_2",
  ].forEach((t) => {
    const a = document.getElementById(t);
    a && (a.value = e);
  }),
    $.ajaxSetup({ headers: { africa_votes_auth: e } });
}
function saveAccount(e) {
  null != e &&
    "" !== e.trim() &&
    "undefined" != typeof Storage &&
    localStorage.setItem("VotingAccount", e);
}
function showAds() {
  return $(function () {
    $("#AdsModal").modal("show");
  });
}
function FlutterSubscribe(e) {
  updateAuthValues(e.token),
    (function (e) {
      var t = document.createElement("script");
      (t.src = `https://checkout.flutterwave.com/v3.js?v=${generateUUID()}`),
        (t.onload = e),
        (t.onerror = function () {
          displayMessage("ERROR!", "Failed to load payment script", "error");
        }),
        document.head.appendChild(t);
    })(function () {
      const t = FlutterwaveCheckout({
        public_key: e.fdata.public_key,
        tx_ref: e.fdata.tx_ref,
        amount: e.fdata.amount,
        currency: e.fdata.currency,
        meta: { project: e.fdata.project },
        customer: { email: e.fdata.email },
        customizations: {
          title: e.fdata.title,
          description: e.fdata.nominee,
          logo: e.fdata.logo,
        },
        callback: function () {
          $.ajax({
            type: "POST",
            url: `//${window.location.host}/payleo/verify?v=${generateUUID()}`,
            data: {
              tx_ref: e.fdata.tx_ref,
              africa_votes_auth: getAuthenticationToken(),
            },
            dataType: "json",
            success: function (e) {
              updateAuthValues(e.token),
                (function (e, t) {
                  hideLoader(),
                    updateAuthValues(e.token),
                    "successful" == e.status
                      ? displayMessage(
                          "SUCCESSFULL!",
                          "Your payment was successful, check email for confirmation!",
                          "success"
                        )
                      : displayMessage(
                          "FAILED!",
                          "Your payment was cancelled or failed",
                          "warning"
                        ),
                    t.close();
                })(e, t);
            },
            error: function (e, t, a) {
              !(function (e, t) {
                hideLoader(),
                  "error" !== e || navigator.onLine
                    ? (console.log(t),
                      displayMessageRefresh(
                        "UNKNOWN",
                        "If this persists, Please refresh",
                        "error"
                      ))
                    : displayMessageRefresh(
                        "No Internet Connection",
                        "Please check and try again.",
                        "warning"
                      );
              })(t, a);
            },
          });
        },
        onclose: function (e) {
          !(function (e) {
            hideLoader(),
              e || !1 === window.verified
                ? displayMessage(
                    "WINDOW CLOSED!",
                    "You Closed Your payment Window!",
                    "warning"
                  )
                : 1 == window.verified
                ? displayMessage(
                    "SUCCESSFULL!",
                    "Your payment was successful, You Can Vote Again Now!",
                    "success"
                  )
                : displayMessage(
                    "PENDING!",
                    "Your payment Is Pending, Check On It Later",
                    "warning"
                  );
          })(e);
        },
      });
    });
}
function startCountdown() {
  var e = new Date().getTime() + 12e4,
    t = setInterval(function () {
      var a = new Date().getTime(),
        n = e - a,
        o = Math.floor((n % 36e5) / 6e4),
        r = Math.floor((n % 6e4) / 1e3);
      $("#timerloader").html("<h5>" + o + "m " + r + "s </h5>"),
        n < 0 && (clearInterval(t), $("#timerloader").html("<p>EXPIRED</p>"));
    }, 1e3);
  return t;
}
function YoProcess(e, t) {
  updateAuthValues(e.token),
    $("#themeloader").html('<div class="loader"></div>'),
    $("#pinApproval").modal("show");
  var a = setInterval(function () {
    $.ajax({
      type: "POST",
      url: `//${window.location.host}/payleo/prove?v=${generateUUID()}`,
      async: !0,
      data: {
        tx_ref: e.fdata.tx_ref,
        type: t,
        africa_votes_auth: getAuthenticationToken(),
      },
      success: function (e) {
        updateAuthValues(e.token),
          "successful" == e.status &&
            (clearTimeout(n),
            $("#themeloader").empty(),
            $("#pinApproval").modal("hide"),
            clearInterval(a),
            displayMessage(
              "SUCCESSFULL!",
              "Your payment was successful!",
              "success"
            ));
      },
      error: function (e, t, o) {
        !(function (e, t) {
          clearTimeout(n),
            $("#themeloader").empty(),
            $("#pinApproval").modal("hide"),
            clearInterval(a),
            "error" !== e || navigator.onLine
              ? (console.log(t),
                displayMessageRefresh(
                  "UNKNOWN",
                  "If this persists, Please refresh",
                  "error"
                ))
              : displayMessageRefresh(
                  "No Internet Connection",
                  "Please check and try again.",
                  "warning"
                );
        })(t, o);
      },
    });
  }, 5e3);
  $("#pinApproval").on("hide.bs.modal", function () {
    clearInterval(a), $("#themeloader").empty(), clearTimeout(n);
  });
  var n = setTimeout(function () {
    clearTimeout(n),
      $("#themeloader").empty(),
      $("#pinApproval").modal("hide"),
      clearInterval(a),
      displayMessageRefresh(
        "TIMEOUT!",
        "Refresh To Check Manually.",
        "warning"
      );
  }, 12e4);
}
function FlutterProcess(e) {
  updateAuthValues(e.token),
    (function (e) {
      var t = document.createElement("script");
      (t.src = `https://checkout.flutterwave.com/v3.js?v=${generateUUID()}`),
        (t.onload = e),
        (t.onerror = function () {
          displayMessage("ERROR!", "Failed to load payment script", "error");
        }),
        document.head.appendChild(t);
    })(function () {
      const t = FlutterwaveCheckout({
        public_key: e.fdata.public_key,
        tx_ref: e.fdata.tx_ref,
        amount: e.fdata.amount,
        currency: e.fdata.currency,
        meta: { contestant: e.fdata.nominee, project: e.fdata.project },
        customer: { email: e.fdata.email },
        customizations: {
          title: e.fdata.title,
          description: e.fdata.nominee,
          logo: e.fdata.logo,
        },
        callback: async function () {
          try {
            !(function (e, t) {
              hideLoader(),
                updateAuthValues(e.token),
                "successful" == e.status
                  ? displayMessage(
                      "SUCCESSFULL!",
                      "Your payment was successful!",
                      "success"
                    )
                  : displayMessage(
                      "FAILED!",
                      "Your payment was cancelled or failed",
                      "warning"
                    ),
                t.close();
            })(
              await $.ajax({
                type: "POST",
                url: `//${
                  window.location.host
                }/payleo/verify?v=${generateUUID()}`,
                async: !0,
                data: {
                  tx_ref: e.fdata.tx_ref,
                  africa_votes_auth: getAuthenticationToken(),
                },
              }),
              t
            );
          } catch (e) {
            !(function (e) {
              hideLoader(),
                navigator.onLine
                  ? (console.log(e),
                    displayMessageRefresh(
                      "UNKNOWN",
                      "If this persists, Please refresh",
                      "error"
                    ))
                  : displayMessageRefresh(
                      "No Internet Connection",
                      "Please check and try again.",
                      "warning"
                    );
            })(e);
          }
        },
        onclose: function (e) {
          !(function (e) {
            hideLoader(),
              e || !1 === window.verified
                ? displayMessage(
                    "WINDOW CLOSED!",
                    "You Closed Your Payment Window!",
                    "warning"
                  )
                : 1 == window.verified
                ? displayMessage(
                    "SUCCESSFULL!",
                    "Your Payment was successful, Thank You",
                    "success"
                  )
                : displayMessage(
                    "PENDING!",
                    "Your Payment Is Pending, Check On It Later",
                    "warning"
                  );
          })(e);
        },
      });
    });
}
function getVoterId() {
  return new Promise((e, t) => {
    var a = null;
    Promise.resolve(
      (function () {
        if (a) return a;
        var e = new Worker("/public/vendors/africavotes/voter.id.js");
        return new Promise(function (t) {
          e.postMessage(null),
            (e.onmessage = function (n) {
              return n.data ? t((a = n.data)) : e.postMessage(null);
            });
        }).finally(function () {
          e.terminate();
        });
      })()
    )
      .then(function (t) {
        e(t);
      })
      .catch(function (e) {
        t(e);
      });
  });
}
function showLoader() {
  document.querySelector("[data-loader]").style.visibility = "visible";
}
function hideLoader() {
  document.querySelector("[data-loader]").style.visibility = "hidden";
}
function displayMessageRefresh(e, t, a) {
  swal({
    title: e,
    text: t,
    icon: a,
    closeOnClickOutside: !1,
    buttons: {
      cancel: {
        text: "Ok",
        value: null,
        visible: !0,
        className: "",
        closeModal: !0,
      },
      confirm: {
        text: "Refresh",
        value: !0,
        visible: !0,
        className: "",
        closeModal: !0,
      },
    },
  }).then((e) => {
    e && window.location.reload();
  });
}
function displayMessage(e, t, a) {
  swal({ title: e, text: t, closeOnClickOutside: !1, icon: a });
}
function displayMessageWithAction(e, t, a, n) {
  swal({ title: e, text: t, closeOnClickOutside: !1, icon: n }).then((e) => {});
}
function clearModalOnClose(e, t, a) {
  var n = document.getElementById(e),
    o = document.getElementById(t),
    r = a ? document.getElementById(a) : null;
  n &&
    o &&
    n.addEventListener("hidden.bs.modal", function () {
      o.reset(), r && (r.innerHTML = "");
    });
}
(script.onload = function () {}),
  (script.onerror = function () {
    displayMessageRefresh(
      "Some resources have failed to load.",
      "Please Refresh And Try Again.",
      "warning"
    );
  }),
  (script.src = "/public/vendors/africavotes/private.min.js"),
  document.head.appendChild(script),
  $(document).ready(() => {
    $(".boost_vote").on("click", (e) => {
      e.preventDefault(),
        $("#VoteModal").modal("hide"),
        $("#ChoiceModal").modal("show");
    });
  }),
  $(function () {
    $("#subscription").on("submit", function (e) {
      if ((e.preventDefault(), !navigator.onLine))
        return void displayMessageRefresh(
          "No Internet Connection",
          "Please check and try again.",
          "warning"
        );
      var t = !0;
      $(this)
        .find("input, textarea, select")
        .each(function () {
          if (!$(this).val())
            return (
              (t = !1),
              displayMessage(
                "Empty Field",
                "Please fill all the fields.",
                "warning"
              ),
              !1
            );
        });
      var a = $("#select_premium_currency").val();
      if (!/^[A-Za-z]{3}$/.test(a))
        return void displayMessage(
          "Invalid Entry",
          "Choose Currency and Try Again",
          "warning"
        );
      if (!t) return;
      const n = localStorage.getItem("VotingAccount");
      if (null != n && "" !== n.trim()) {
        var o = new FormData(this);
        o.append("email", n),
          showLoader(),
          $.ajax({
            url:
              "//" +
              window.location.host +
              "/payleo/subscribe?v=" +
              generateUUID(),
            type: "post",
            data: o,
            processData: !1,
            contentType: !1,
            cache: !1,
            async: !0,
            success: function (e) {
              updateAuthValues(e.token),
                "LOGIN" === e.status
                  ? (hideLoader(),
                    $("#LoginModal").modal("show"),
                    $("#PremiumModal").modal("hide"))
                  : "ERROR" == e.status
                  ? (hideLoader(),
                    displayMessage("ATTENTION!", e.message, "warning"))
                  : "SUCCESS" == e.status &&
                    ($("#PremiumModal").modal("hide"),
                    "ravepay" == e.gateway
                      ? FlutterSubscribe(e)
                      : (hideLoader(), YoProcess(e, "premium")));
            },
            error: function (e, t, a) {
              hideLoader(),
                "error" !== t || navigator.onLine
                  ? (console.log(a),
                    displayMessageRefresh(
                      "UNKNOWN",
                      "If this persists, Please refresh",
                      "error"
                    ))
                  : displayMessageRefresh(
                      "No Internet Connection",
                      "Please check and try again.",
                      "warning"
                    );
            },
          });
      } else $("#LoginModal").modal("show");
    });
  }),
  $(function () {
    function e(e) {
      updateAuthValues(e.token),
        "ERROR" === e.status
          ? (hideLoader(), displayMessage("ATTENTION!", e.message, "warning"))
          : "SUCCESS" === e.status &&
            ($("#CustomModal").modal("hide"),
            (function (e) {
              "ravepay" === e.gateway
                ? FlutterProcess(e)
                : (hideLoader(), YoProcess(e, "payment"));
            })(e));
    }
    function t(e, t, a) {
      hideLoader(),
        "error" !== t || navigator.onLine
          ? (console.log(a),
            displayMessageRefresh(
              "UNKNOWN",
              "If this persists, Please refresh",
              "error"
            ))
          : displayMessageRefresh(
              "No Internet Connection",
              "Please check and try again.",
              "warning"
            );
    }
    $("#custom_voting").on("submit", function (a) {
      if (
        (a.preventDefault(),
        (function () {
          if (!navigator.onLine)
            return (
              displayMessageRefresh(
                "No Internet Connection",
                "Please check and try again.",
                "warning"
              ),
              !1
            );
          return !0;
        })() &&
          (function () {
            const e = $("#custom_votes").val(),
              t = $("#custom_currency").val(),
              a = $("#payment_method").val();
            if (!/^\d{1,4}$/.test(e))
              return (
                displayMessage(
                  "Empty or Invalid Field",
                  "Please Enter Valid Votes & Try Again.",
                  "warning"
                ),
                !1
              );
            if (!/^[A-Za-z]{3}$/.test(t))
              return (
                displayMessage(
                  "Invalid Entry",
                  "Please Choose Valid Currency & Try Again",
                  "warning"
                ),
                !1
              );
            if ($("#payment_method").length && !a)
              return (
                displayMessage(
                  "Invalid Entry",
                  "Please Choose a Payment Method & Try Again",
                  "warning"
                ),
                !1
              );
            return !0;
          })())
      ) {
        var n,
          o = new FormData(this);
        showLoader(),
          (n = o),
          $.ajax({
            url: `//${window.location.host}/payleo?v=${generateUUID()}`,
            type: "post",
            data: n,
            processData: !1,
            contentType: !1,
            cache: !1,
            async: !0,
            success: e,
            error: t,
          });
      }
    });
  }),
  $(function () {
    const e = $("#ChoiceModal");
    function t(t) {
      updateAuthValues(t.token),
        "ERROR" === t.status
          ? (hideLoader(), displayMessage("ATTENTION!", t.message, "warning"))
          : "SUCCESS" === t.status &&
            (e.modal("hide"),
            (function (e) {
              "ravepay" === e.gateway
                ? FlutterProcess(e)
                : (hideLoader(), YoProcess(e, "payment"));
            })(t));
    }
    function a(e, t, a) {
      hideLoader(),
        "error" !== t || navigator.onLine
          ? (console.log(a),
            displayMessageRefresh(
              "UNKNOWN",
              "If this persists, Please refresh",
              "error"
            ))
          : displayMessageRefresh(
              "No Internet Connection",
              "Please check and try again.",
              "warning"
            );
    }
    $("#boost_choice").on("submit", function (e) {
      if (
        (e.preventDefault(),
        (function () {
          if (!navigator.onLine)
            return (
              displayMessageRefresh(
                "No Internet Connection",
                "Please check and try again.",
                "warning"
              ),
              !1
            );
          return !0;
        })() &&
          (function () {
            const e = $("#choice_votes").val(),
              t = $("#choice_currency").val(),
              a = $("#payment_method").val();
            if (!/^\d{1,4}$/.test(e))
              return (
                displayMessage(
                  "Empty or Invalid Field",
                  "Please Enter Valid Votes & Try Again.",
                  "warning"
                ),
                !1
              );
            if (!/^[A-Za-z]{3}$/.test(t))
              return (
                displayMessage(
                  "Invalid Entry",
                  "Please Choose Valid Currency & Try Again",
                  "warning"
                ),
                !1
              );
            if ($("#payment_method").length && !a)
              return (
                displayMessage(
                  "Invalid Entry",
                  "Please Choose a Payment Method & Try Again",
                  "warning"
                ),
                !1
              );
            return !0;
          })())
      ) {
        var n =
            localStorage.getItem("VotingAccount") || "boosts@africavotes.com",
          o = new FormData(this);
        o.append("email", n),
          showLoader(),
          (function (e) {
            $.ajax({
              url: `//${window.location.host}/payleo?v=${generateUUID()}`,
              type: "post",
              data: e,
              processData: !1,
              contentType: !1,
              cache: !1,
              async: !0,
              success: t,
              error: a,
            });
          })(o);
      }
    });
  }),
  $(document).ready(function () {
    $(".ballot-vote").on("click", function (e) {
      if ((e.preventDefault(), !navigator.onLine))
        return void displayMessageRefresh(
          "No Internet Connection",
          "Please check and try again.",
          "warning"
        );
      let t = [];
      if (
        ($("input:radio:checked").each(function () {
          t.push($(this).val());
        }),
        0 !== t.length)
      )
        return (
          $(this).attr("disabled", "disabled"),
          showLoader(),
          $.ajax({
            type: "POST",
            url:
              "//" +
              window.location.host +
              "/ballot/ballot_vote?v=" +
              generateUUID(),
            data: {
              formData: t,
              project_reference: $("#category_project_reference").val(),
              africa_votes_auth: getAuthenticationToken(),
            },
            dataType: "json",
            success: function (e) {
              hideLoader(),
                $(".js-btn-submit").removeAttr("disabled"),
                "BALLOT" === e.status
                  ? ($("#BallotModal").modal("show"),
                    $("#VoteModal").modal("hide"))
                  : "ERROR" === e.status
                  ? (swal(e.message, { icon: "error" }), showAds())
                  : "DONE" === e.status
                  ? ($("#VoteModal").modal("hide"),
                    swal(e.message, { icon: "info" }),
                    showAds())
                  : "SUCCESS" === e.status
                  ? ($("#VoteModal").modal("hide"),
                    swal(e.message, { icon: "success" }),
                    showAds())
                  : swal(e.message, { icon: "error" });
            },
            error: function (e, t, a) {
              hideLoader(),
                $(".js-btn-submit").removeAttr("disabled"),
                navigator.onLine
                  ? (console.error(a),
                    displayMessageRefresh(
                      "UNKNOWN",
                      "If this persists, Please refresh",
                      "error"
                    ))
                  : displayMessageRefresh(
                      "No Internet Connection",
                      "Please check and try again.",
                      "warning"
                    );
            },
          }),
          !1
        );
      displayMessage("NOTICE!", "Make a selection first!!", "warning");
    });
  }),
  $(function () {
    $("#ballot_id_form").on("submit", function (e) {
      if ((e.preventDefault(), navigator.onLine)) {
        var t = !0;
        if (
          ($(this)
            .find("input, textarea, select")
            .each(function () {
              if (!$(this).val())
                return (
                  (t = !1),
                  displayMessage(
                    "Empty Field",
                    "Please fill all the fields.",
                    "warning"
                  ),
                  !1
                );
            }),
          t)
        ) {
          var a = new FormData(this);
          showLoader(),
            $.ajax({
              url:
                "//" +
                window.location.host +
                "/ballot/ballot?v=" +
                generateUUID(),
              type: "post",
              data: a,
              processData: !1,
              contentType: !1,
              cache: !1,
              success: function (e) {
                hideLoader(),
                  "ERROR" === e.status
                    ? displayMessage("ATTENTION!", e.message, "warning")
                    : "SUCCESS" === e.status &&
                      (swal(e.message, { icon: "warning" }),
                      $("#ballot_id_form")[0].reset(),
                      $("#BallotModal").modal("hide"));
              },
              error: function (e, t, a) {
                hideLoader(),
                  "error" !== t || navigator.onLine
                    ? (console.log(a),
                      displayMessageRefresh(
                        "UNKNOWN",
                        "If this persists, Please refresh",
                        "error"
                      ))
                    : displayMessageRefresh(
                        "No Internet Connection",
                        "Please check and try again.",
                        "warning"
                      );
              },
            });
        }
      } else displayMessageRefresh("No Internet Connection", "Please check and try again.", "warning");
    });
  }),
  $(function () {
    $("#ballot_number_form").on("submit", function (e) {
      if ((e.preventDefault(), navigator.onLine)) {
        var t = !0;
        if (
          ($(this)
            .find("input, textarea, select")
            .each(function () {
              if (!$(this).val())
                return (
                  (t = !1),
                  displayMessage(
                    "Empty Field",
                    "Please fill all the fields.",
                    "warning"
                  ),
                  !1
                );
            }),
          t)
        ) {
          var a = new FormData(this);
          showLoader(),
            $.ajax({
              url:
                "//" +
                window.location.host +
                "/ballot/ballot_number?v=" +
                generateUUID(),
              type: "post",
              data: a,
              processData: !1,
              contentType: !1,
              cache: !1,
              success: function (e) {
                hideLoader(),
                  "ERROR" === e.status
                    ? displayMessage("ATTENTION!", e.message, "warning")
                    : "SUCCESS" === e.status &&
                      (swal(e.message, { icon: "warning" }),
                      $("#ballot_number_form")[0].reset(),
                      $("#BallotNumber").modal("hide"),
                      $("#BallotModal").modal("show"));
              },
              error: function (e, t, a) {
                hideLoader(),
                  "error" !== t || navigator.onLine
                    ? (console.log(a),
                      displayMessageRefresh(
                        "UNKNOWN",
                        "If this persists, Please refresh",
                        "error"
                      ))
                    : displayMessageRefresh(
                        "No Internet Connection",
                        "Please check and try again.",
                        "warning"
                      );
              },
            });
        }
      } else displayMessageRefresh("No Internet Connection", "Please check and try again.", "warning");
    });
  }),
  $(document).ready(function () {
    $(".africasocial").click(async function (e) {
      if ((e.preventDefault(), navigator.onLine)) {
        showLoader();
        try {
          const e = $(this).data("connection"),
            t = getAuthenticationToken();
          $.ajax({
            url:
              "//" +
              window.location.host +
              "/api/social_login?v=" +
              generateUUID(),
            type: "POST",
            data: { connection: e, africa_votes_auth: t, voterid: voter_id },
            success: function (e) {
              $("#LoginModal").modal("hide"),
                updateAuthValues(e.token),
                "SUCCESS" === e.status
                  ? null !==
                    e.url.match(
                      /^(https?:\/\/)?((([a-z\d]([a-z\d-]*[a-z\d])*)\.)+[a-z]{2,}|((\d{1,3}\.){3}\d{1,3}))(:\d+)?(\/[-a-z\d%_.~+]*)*(\?[;&a-z\d%_.~+=-]*)?(\#[-a-z\d_]*)?$/i
                    )
                    ? (window.location.href = e.url)
                    : (hideLoader(),
                      displayMessage(
                        "Attention",
                        "The returned URL is not valid. Please refresh.",
                        "warning"
                      ))
                  : (hideLoader(),
                    displayMessage("Attention", e.message, "warning"));
            },
            error: function (e, t, a) {
              hideLoader(),
                console.error("Error:", a),
                console.error("Status:", t),
                console.dir(e),
                displayMessage(
                  "Error",
                  "An error occurred. Please try again.",
                  "error"
                );
            },
          });
        } catch (e) {
          hideLoader(),
            console.error("Error during fingerprinting:", e),
            displayMessage(
              "Error",
              "An error occurred during authentication. Please try again.",
              "error"
            );
        }
      } else displayMessageRefresh("No Internet Connection", "Please check and try again.", "warning");
    });
  }),
  $(function () {
    $("#contact_form").on("submit", async function (e) {
      if ((e.preventDefault(), navigator.onLine)) {
        var t = !0;
        if (
          ($(this)
            .find("input, textarea, select")
            .each(function () {
              if (!$(this).val())
                return (
                  (t = !1),
                  displayMessage(
                    "Empty Field",
                    "Please fill all the fields.",
                    "warning"
                  ),
                  !1
                );
            }),
          t)
        ) {
          var a = localStorage.getItem("VotingAccount"),
            n = new FormData(this);
          n.append("votedemail", a);
          for (
            var o = document.cookie.split("; "), r = "", i = 0;
            i < o.length;
            i++
          ) {
            var s = o[i].split("=");
            if ("premium" === s[0]) {
              r = s[1];
              break;
            }
          }
          r && n.append("premium", r);
          try {
            const e = await getAndSyncData("choice_reference");
            n.append("voterID", voter_id),
              n.append("thumbID", voterid),
              n.append("choice", e),
              n.append("currentpage", window.location.href),
              showLoader(),
              $.ajax({
                url:
                  "//" +
                  window.location.host +
                  "/api/contact?v=" +
                  generateUUID(),
                type: "post",
                data: n,
                processData: !1,
                contentType: !1,
                cache: !1,
                success: function (e) {
                  hideLoader(),
                    updateAuthValues(e.token),
                    "ERROR" === e.status
                      ? displayMessage("ATTENTION!", e.message, "warning")
                      : "SUCCESS" === e.status &&
                        ($("#contact_form")[0].reset(),
                        $("#ContactModal").modal("hide"),
                        displayMessage("SUCCESS!", e.message, "success"));
                },
                error: function (e, t, a) {
                  hideLoader(),
                    "error" !== t || navigator.onLine
                      ? (console.log(a),
                        displayMessageRefresh(
                          "UNKNOWN",
                          "If this persists, Please refresh",
                          "error"
                        ))
                      : displayMessageRefresh(
                          "No Internet Connection",
                          "Please check and try again.",
                          "warning"
                        );
                },
              });
          } catch (e) {
            !(function (e) {
              hideLoader(),
                navigator.onLine
                  ? (console.log(e),
                    displayMessageRefresh(
                      "An error occurred",
                      "If this persists, Please refresh",
                      "error"
                    ))
                  : displayMessageRefresh(
                      "No Internet Connection",
                      "Please check and try again.",
                      "warning"
                    );
            })(e);
          }
        }
      } else displayMessageRefresh("No Internet Connection", "Please check and try again.", "warning");
    });
  }),
  [
    ["BoostCategoryModal", "category_boost_contestant", "CategoryProcess"],
    ["ChoiceModal", "boost_choice", "ChoiceProcess"],
    ["BallotModal", "ballot_id_form", "bprocessing"],
    ["BallotNumber", "ballot_number_form", "nprocessing"],
    ["ContactModal", "contact_form", "cprocessing"],
    ["PremiumModal", "subscription", "SubscribeProcess"],
    ["CustomModal", "custom_voting", "CustomProcess"],
    ["VoteModalCategory", "category_vote_contestant", ""],
    ["LazyModal", "lazyvoting", "LazyProcess"],
  ].forEach(([e, t, a]) => clearModalOnClose(e, t, a));
var urlsToCache = [
    "/public/vendors/vote/style.css",
    "/public/css/theme.min.css",
    "/public/vendors/fontawesome/all.min.js",
    "/public/vendors/bootstrap/bootstrap.min.js",
    "/public/img/logo-gold.svg",
    "/public/vendors/africavotes/jquery.min.js",
    "/public/vendors/africavotes/sweetalert.min.js",
    "/favicon.ico",
    "/public/img/logo-gold.svg",
    "/public/img/generic/bg1.webp",
    "/public/img/generic/african.jpg",
  ],
  CACHE_NAME = "africavotes-cache-v1";
function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (e) {
    var t = (16 * Math.random()) | 0;
    return ("x" == e ? t : (3 & t) | 8).toString(16);
  });
}
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (e) {
      return console.log("Opened cache"), e.addAll(urlsToCache);
    })
  );
}),
  self.addEventListener("activate", function (e) {
    e.waitUntil(
      caches.keys().then(function (e) {
        return Promise.all(
          e.map(function (e) {
            if (e !== CACHE_NAME)
              return console.log("Deleting old cache:", e), caches.delete(e);
          })
        );
      })
    );
  }),
  self.addEventListener("fetch", function (e) {
    e.respondWith(
      caches.match(e.request).then(function (t) {
        if (t) return t;
        var a = e.request.clone();
        return fetch(a).then(function (t) {
          if (!t || 200 !== t.status || "basic" !== t.type) return t;
          var a = t.clone();
          return (
            caches.open(CACHE_NAME).then(function (t) {
              t.put(e.request, a);
            }),
            t
          );
        });
      })
    );
  });
