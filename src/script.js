(() => {
        const gate = document.getElementById("passwordGate");
        const card = document.getElementById("gateCard");
        const form = document.getElementById("gateForm");
        const password = document.getElementById("gatePassword");
        const error = document.getElementById("gateError");
        const timer = document.getElementById("sessionTimer");
        const timerCount = document.getElementById("timerCount");
        const SESSION_KEY = "aws-fuuast-portal-unlocked";
        const EXPIRY_KEY = "aws-fuuast-portal-expires";
        const SESSION_LENGTH = 60 * 1000;
        let timerInterval;

        const formatTime = (milliseconds) => {
          const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
          return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
        };

        const lockWebsite = (message) => {
          window.clearInterval(timerInterval);
          sessionStorage.removeItem(SESSION_KEY);
          sessionStorage.removeItem(EXPIRY_KEY);
          document.body.classList.add("password-locked");
          gate.classList.remove("unlocking");
          timer.classList.remove("visible", "urgent");
          password.value = "";
          error.textContent = message || "Time expired. Enter the password again.";
          window.setTimeout(() => password.focus(), 150);
        };

        const updateTimer = () => {
          const remaining = Number(sessionStorage.getItem(EXPIRY_KEY)) - Date.now();
          if (remaining <= 0) {
            lockWebsite("Time expired. Enter the password again.");
            return;
          }
          timerCount.textContent = formatTime(remaining);
          timer.classList.toggle("urgent", remaining <= 15 * 1000);
        };

        const startTimer = () => {
          window.clearInterval(timerInterval);
          updateTimer();
          timerInterval = window.setInterval(updateTimer, 250);
        };

        const unlock = (resetTimer) => {
          document.body.classList.remove("password-locked");
          gate.classList.add("unlocking");
          sessionStorage.setItem(SESSION_KEY, "true");
          if (resetTimer || !sessionStorage.getItem(EXPIRY_KEY)) {
            sessionStorage.setItem(EXPIRY_KEY, String(Date.now() + SESSION_LENGTH));
          }
          timer.classList.add("visible");
          startTimer();
        };

        const savedExpiry = Number(sessionStorage.getItem(EXPIRY_KEY));
        if (sessionStorage.getItem(SESSION_KEY) === "true" && savedExpiry > Date.now()) {
          unlock(false);
        } else {
          if (sessionStorage.getItem(SESSION_KEY) === "true") {
            lockWebsite("Time expired. Enter the password again.");
          }
          window.setTimeout(() => password.focus(), 150);
        }

        form.addEventListener("submit", (event) => {
          event.preventDefault();
          if (password.value.trim().toLowerCase() === "zkmm") {
            error.textContent = "";
            unlock(true);
            return;
          }

          error.textContent = "Incorrect password.";
          card.classList.remove("shake");
          void card.offsetWidth;
          card.classList.add("shake");
          password.select();
        });
      })();

const REQUIRE_VERIFICATION = !1,
        VERIFICATION_SALT = "aws-sbg-fuuast-2026:",
        ALLOWED_ATTENDEE_HASHES = [],
        canvas = document.getElementById("certCanvas"),
        ctx = canvas.getContext("2d", { alpha: !1 }),
        input = document.getElementById("recipientInput"),
        clearBtn = document.getElementById("clearInputBtn"),
        titleCaseBtn = document.getElementById("titleCaseBtn"),
        canvasWrapper = document.getElementById("canvasWrapper"),
        downloadBtn = document.getElementById("downloadBtn"),
        shareBtn = document.getElementById("shareBtn"),
        controlsBar = document.getElementById("controlsBar"),
        fallbackModal = document.getElementById("fallbackModal"),
        fallbackPreviewImg = document.getElementById("fallbackPreviewImg"),
        urlParams = new URLSearchParams(window.location.search);
      let autoTitleCase = !0;
      const BG_DARK = "#161d26",
        GREEN_MINT = "#07e077",
        GRID_STROKE = "#424b57",
        TEXT_WHITE = "#ffffff",
        TEXT_DARK = "#121a21",
        W = 1600,
        H = 1131,
        PAD = 68,
        STEP = 78,
        MID_X = 830,
        MID_Y = 614,
        SIG_DIV_Y = 848;
      function toTitleCase(e) {
        return e.replace(/\S+/g, (e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase());
      }
      function isInAppBrowser() {
        const e = navigator.userAgent || navigator.vendor || "";
        return /WhatsApp|FBAN|FBAV|Instagram|LinkedInApp|Line|MicroMessenger/i.test(e);
      }
      async function sha256Hex(e) {
        const t = VERIFICATION_SALT + e.trim().toLowerCase(),
          a = new TextEncoder().encode(t),
          n = await crypto.subtle.digest("SHA-256", a);
        return Array.from(new Uint8Array(n))
          .map((e) => e.toString(16).padStart(2, "0"))
          .join("");
      }
      let toastTimer;
      function showToast(e) {
        const t = document.getElementById("toastBanner");
        ((document.getElementById("toastMessage").textContent = e),
          t.classList.add("show"),
          clearTimeout(toastTimer),
          (toastTimer = setTimeout(() => {
            t.classList.remove("show");
          }, 3200)));
      }
      function requireValidName() {
        return (
          "" !== input.value.trim() ||
          (input.focus(), input.classList.remove("input-error"), input.offsetWidth, input.classList.add("input-error"), showToast("Please enter your full name first."), !1)
        );
      }
      function drawAwsLogo(e, t) {
        (ctx.save(),
          ctx.translate(e, t),
          (ctx.fillStyle = "#ffffff"),
          (ctx.font = "bold 34px 'Segoe UI', Arial, sans-serif"),
          (ctx.textAlign = "center"),
          ctx.fillText("aws", 0, 0),
          (ctx.strokeStyle = "#ffffff"),
          (ctx.lineWidth = 3.1),
          (ctx.lineCap = "round"),
          ctx.beginPath(),
          ctx.moveTo(-30, 10),
          ctx.quadraticCurveTo(0, 23, 30, 10),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(23, 7),
          ctx.lineTo(32, 9),
          ctx.lineTo(28, 17),
          ctx.stroke(),
          ctx.restore());
      }
      function drawPixelChip(e, t, a) {
        const n = a / 9,
          o = ["001010100", "001111100", "110000011", "010000010", "110000011", "010000010", "110000011", "001111100", "001010100"];
        ctx.fillStyle = "#07e077";
        for (let a = 0; a < 9; a++) for (let i = 0; i < 9; i++) "1" === o[a][i] && ctx.fillRect(Math.round(e + i * n), Math.round(t + a * n), Math.ceil(n), Math.ceil(n));
      }
      function drawPixelTrophy(e, t, a) {
        const n = a / 9,
          o = ["001111100", "111000111", "101000101", "011000110", "001101100", "000111000", "000010000", "000101000", "001111100"];
        ctx.fillStyle = "#07e077";
        for (let a = 0; a < 9; a++) for (let i = 0; i < 9; i++) "1" === o[a][i] && ctx.fillRect(Math.round(e + i * n), Math.round(t + a * n), Math.ceil(n), Math.ceil(n));
      }
      function drawSignature(e, t) {
        (ctx.save(),
          ctx.translate(e, t),
          (ctx.strokeStyle = "#ffffff"),
          (ctx.lineCap = "round"),
          (ctx.lineJoin = "round"),
          (ctx.lineWidth = 2.6),
          ctx.beginPath(),
          ctx.moveTo(-210, 22),
          ctx.lineTo(210, 22),
          ctx.stroke(),
          (ctx.lineWidth = 3.2),
          ctx.beginPath(),
          ctx.moveTo(-125, -44),
          ctx.bezierCurveTo(-110, -39, -78, -48, -60, -56),
          ctx.bezierCurveTo(-56, -54, -55, -50, -56, -46),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(-98, -44),
          ctx.bezierCurveTo(-101, -22, -101, 4, -99, 21),
          ctx.bezierCurveTo(-97, 8, -90, 2, -84, 5),
          ctx.bezierCurveTo(-81, 8, -82, 16, -80, 18),
          ctx.bezierCurveTo(-76, 19, -71, 6, -65, 6),
          ctx.bezierCurveTo(-69, 6, -73, 14, -71, 18),
          ctx.bezierCurveTo(-68, 21, -63, 15, -61, 8),
          ctx.bezierCurveTo(-60, 14, -59, 18, -56, 18),
          ctx.bezierCurveTo(-53, 18, -49, 7, -43, 7),
          ctx.bezierCurveTo(-48, 7, -51, 15, -48, 18),
          ctx.bezierCurveTo(-45, 20, -40, 16, -37, 10),
          ctx.bezierCurveTo(-36, 16, -33, 19, -29, 16),
          ctx.bezierCurveTo(-26, 13, -24, 6, -24, 5),
          ctx.bezierCurveTo(-25, 16, -26, 30, -31, 39),
          ctx.bezierCurveTo(-35, 45, -42, 43, -40, 35),
          ctx.bezierCurveTo(-38, 27, -26, 18, -14, 11),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(-18, -32),
          ctx.bezierCurveTo(-15, -14, -10, 6, -5, 19),
          ctx.bezierCurveTo(-1, 6, 4, -10, 8, -18),
          ctx.bezierCurveTo(12, -6, 16, 10, 20, 19),
          ctx.bezierCurveTo(26, 4, 34, -22, 44, -40),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(41, 7),
          ctx.bezierCurveTo(35, 6, 30, 13, 32, 18),
          ctx.bezierCurveTo(34, 21, 40, 15, 42, 8),
          ctx.bezierCurveTo(42, 14, 44, 18, 47, 18),
          ctx.bezierCurveTo(50, 18, 52, 8, 56, 7),
          ctx.bezierCurveTo(60, 6, 61, 17, 65, 18),
          ctx.bezierCurveTo(69, 18, 73, 7, 79, 7),
          ctx.bezierCurveTo(73, 7, 70, 14, 72, 18),
          ctx.bezierCurveTo(75, 20, 80, 15, 82, 8),
          ctx.bezierCurveTo(82, 20, 81, 34, 75, 41),
          ctx.bezierCurveTo(71, 45, 65, 42, 68, 35),
          ctx.bezierCurveTo(71, 28, 82, 21, 96, 15),
          ctx.stroke(),
          ctx.restore());
      }
      function drawCertificate(e, certificateMetadata) {
        ((ctx.fillStyle = BG_DARK),
          ctx.fillRect(0, 0, W, H),
          (ctx.fillStyle = "#07e077"),
          ctx.fillRect(0, 0, 68, 68),
          ctx.fillRect(1532, 0, 68, 68),
          ctx.fillRect(0, 1063, 68, 68),
          ctx.fillRect(1532, 1063, 68, 68),
          (ctx.strokeStyle = "#424b57"),
          (ctx.lineWidth = 2));
        for (let e = 1; e < 9; e++) {
          const t = 830 + 78 * e;
          (ctx.beginPath(), ctx.moveTo(t, 0), ctx.lineTo(t, 614), ctx.stroke());
        }
        for (let e = 1; e < 7; e++) {
          const t = 68 + 78 * e;
          (ctx.beginPath(), ctx.moveTo(830, t), ctx.lineTo(W, t), ctx.stroke());
        }
        for (let e = 1; e <= 5; e++) {
          const t = 614 + 78 * e;
          (ctx.beginPath(), ctx.moveTo(1532, t), ctx.lineTo(W, t), ctx.stroke());
        }
        for (let e = 1; e < 9; e++) {
          const t = 830 + 78 * e;
          (ctx.beginPath(), ctx.moveTo(t, 1063), ctx.lineTo(t, H), ctx.stroke());
        }
        ((ctx.strokeStyle = "#424b57"),
          (ctx.lineWidth = 2.2),
          ctx.beginPath(),
          ctx.moveTo(0, 68),
          ctx.lineTo(W, 68),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(0, 1063),
          ctx.lineTo(W, 1063),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(68, 0),
          ctx.lineTo(68, H),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(1532, 0),
          ctx.lineTo(1532, H),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(830, 0),
          ctx.lineTo(830, H),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(68, 614),
          ctx.lineTo(1532, 614),
          ctx.stroke(),
          ctx.beginPath(),
          ctx.moveTo(830, 848),
          ctx.lineTo(1532, 848),
          ctx.stroke(),
          (ctx.fillStyle = "#07e077"),
          ctx.fillRect(68, 68, 762, 546));
        const t = 449;
        ((ctx.fillStyle = "#121a21"),
          (ctx.textAlign = "center"),
          (ctx.font = "700 78px 'Consolas', 'Courier New', monospace"),
          ctx.fillText("Certificate", t, 316),
          (ctx.font = "700 22px 'Consolas', 'Courier New', monospace"),
          ctx.fillText("AWS Student Builder Group at", t, 376),
          ctx.fillText("FUUAST, Islamabad", t, 406),
          drawAwsLogo(1415, 112),
          drawPixelChip(1310, 236, 54));
        drawPixelTrophy(Math.round(314), Math.round(703.5), 270);
        const a = 1181;
        ((ctx.fillStyle = "#ffffff"), (ctx.textAlign = "center"), (ctx.font = "700 25px 'Consolas', 'Courier New', monospace"), ctx.fillText("Proudly present to", a, 668));
        const n = "" !== e.trim() ? e.trim() : "Your Name";
        let o = 44;
        ctx.font = `700 ${o}px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`;
        for (; ctx.measureText(n).width > 642 && o > 22; ) ((o -= 2), (ctx.font = `700 ${o}px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`));
        ((ctx.fillStyle = "#ffffff"),
          ctx.fillText(n, a, 740),
          (ctx.fillStyle = "#e2e8f0"),
          (ctx.font = "600 17px 'Consolas', 'Courier New', monospace"),
          ctx.fillText("For attending Building AI Applications", a, 798),
          ctx.fillText("with Amazon Bedrock", a, 821),
          drawSignature(a, 940),
          (ctx.fillStyle = "#e2e8f0"),
          (ctx.font = "600 17px 'Consolas', 'Courier New', monospace"),
          ctx.fillText("Community Program Manager", a, 994),
          ctx.fillText("AWS Student Builder Groups", a, 1018));
        if (certificateMetadata) {
          ((ctx.fillStyle = "#94a3b8"),
            (ctx.textAlign = "center"),
            (ctx.font = "600 14px 'Consolas', 'Courier New', monospace"),
            ctx.fillText(`Certificate ID: ${certificateMetadata.id}`, 449, 1040),
            ctx.fillText(`Issued: ${certificateMetadata.issueDate}`, 449, 1060));
        }
      }
      let typingTimer,
        drawRafId = null,
        pendingName = "";
      function scheduleCertificateDraw(e) {
        ((pendingName = e),
          null === drawRafId &&
            (drawRafId = requestAnimationFrame(() => {
              ((drawRafId = null), drawCertificate(pendingName));
            })));
      }
      function syncInputState() {
        input.value.length > 29 && (input.value = input.value.slice(0, 29));
        if ((input.classList.remove("input-error"), autoTitleCase)) {
          const e = input.selectionStart,
            t = input.selectionEnd,
            a = toTitleCase(input.value);
          a !== input.value && ((input.value = a), input.setSelectionRange(e, t));
        }
        const e = input.value;
        (clearBtn.classList.toggle("visible", e.length > 0),
          scheduleCertificateDraw(e),
          canvasWrapper.classList.add("typing-pulse"),
          clearTimeout(typingTimer),
          (typingTimer = setTimeout(() => {
            canvasWrapper.classList.remove("typing-pulse");
          }, 320)));
      }
      (input.addEventListener("input", syncInputState),
        input.addEventListener("keydown", (e) => {
          "Enter" === e.key && (e.preventDefault(), input.blur());
        }),
        titleCaseBtn.addEventListener("click", () => {
          ((autoTitleCase = !autoTitleCase),
            titleCaseBtn.classList.toggle("active", autoTitleCase),
            (titleCaseBtn.title = autoTitleCase ? "Auto Title Case: ON (Click to allow custom casing)" : "Auto Title Case: OFF (Custom casing enabled)"),
            autoTitleCase && input.value && syncInputState(),
            showToast(autoTitleCase ? "Auto Title Case enabled." : "Custom casing enabled."));
        }),
        clearBtn.addEventListener("click", () => {
          ((input.value = ""), input.focus(), syncInputState());
        }));
      const verificationActive = "1" === urlParams.get("verify"),
        verifyGroup = document.getElementById("verifyGroup"),
        verifyInput = document.getElementById("verifyInput"),
        verifyBadge = document.getElementById("verifyBadge");
      function setActionsDisabled(e) {
        ((downloadBtn.disabled = e), (shareBtn.disabled = e));
      }
      async function checkVerification() {
        if (!verificationActive) return (setActionsDisabled(!1), void controlsBar.classList.remove("has-verify"));
        (controlsBar.classList.add("has-verify"), verifyGroup.classList.add("enabled"));
        const e = verifyInput.value.trim();
        if (!e) return ((verifyBadge.textContent = "LOCKED"), (verifyBadge.className = "verify-badge locked"), void setActionsDisabled(!0));
        const t = await sha256Hex(e),
          a = ALLOWED_ATTENDEE_HASHES.includes(t);
        ((verifyBadge.textContent = a ? "VERIFIED" : "LOCKED"), (verifyBadge.className = a ? "verify-badge unlocked" : "verify-badge locked"), setActionsDisabled(!a));
      }
      function initNativeShareSupport() {
        try {
          if (navigator.share && navigator.canShare) {
            const e = new File([new Blob(["x"], { type: "image/png" })], "cert.png", { type: "image/png" });
            navigator.canShare({ files: [e] }) && shareBtn.classList.add("supported");
          }
        } catch {}
      }
      async function shareCertificateImage() {
        if (shareBtn.disabled || !requireValidName()) return;
        const e = input.value
          .trim()
          .replace(/[^a-z0-9]/gi, "_")
          .toLowerCase();
        canvas.toBlob(async (t) => {
          if (!t) return void showToast("Could not prepare image for sharing.");
          const a = new File([t], `${e}_certificate.png`, {
            type: "image/png",
          });
          try {
            await navigator.share({
              files: [a],
              title: "AWS × FUUAST Certificate",
              text: "Honored to receive my official certificate from @AWS SBG Fuuast - Islamabad!",
            });
          } catch (e) {
            e && "AbortError" !== e.name && openFallbackModal();
          }
        }, "image/png");
      }
      function openFallbackModal() {
        ((fallbackPreviewImg.src = canvas.toDataURL("image/png")), fallbackModal.classList.add("open"));
      }
      function closeFallbackModal() {
        fallbackModal.classList.remove("open");
      }
      async function copyCurrentPageUrl() {
        try {
          (await navigator.clipboard.writeText(window.location.href), showToast("Page link copied! Open it in Chrome or Safari."));
        } catch {
          showToast("Copy the URL from your address bar.");
        }
      }
      async function copyLinkedInCaption() {
        const e = [
          "Honored to receive my official certificate from @AWS SBG Fuuast - Islamabad! ☁️🚀",
          "",
          "Grateful to @Zeeshan Laghari and the entire organizing team for an inspiring cloud learning experience with AWS Student Builder Groups.",
          "",
          "#AWS #AWSSBG #FUUAST #CloudComputing #Islamabad",
        ].join("\n");
        try {
          (await navigator.clipboard.writeText(e), showToast("LinkedIn post caption copied to clipboard!"));
        } catch {
          showToast("Could not access clipboard. Please copy manually.");
        }
      }
      function triggerCanvasDownload(e) {
        if (!canvas.toBlob) {
          const t = document.createElement("a");
          return ((t.download = e), (t.href = canvas.toDataURL("image/png")), document.body.appendChild(t), t.click(), void document.body.removeChild(t));
        }
        canvas.toBlob((t) => {
          if (!t) return;
          const a = URL.createObjectURL(t),
            n = document.createElement("a");
          ((n.download = e), (n.href = a), document.body.appendChild(n), n.click(), document.body.removeChild(n), setTimeout(() => URL.revokeObjectURL(a), 1e3));
        }, "image/png");
      }
      async function runBulkExport() {
        const e = document
          .getElementById("bulkNamesInput")
          .value.split(/\r?\n/)
          .map((e) => e.trim())
          .filter(Boolean);
        if (0 === e.length) return void showToast("Enter at least one name in the bulk list first.");
        const t = document.getElementById("bulkExportBtn"),
          a = document.getElementById("bulkStatus");
        t.disabled = !0;
        for (let t = 0; t < e.length; t++) {
          const n = autoTitleCase ? toTitleCase(e[t]) : e[t];
          ((a.textContent = `Exporting ${t + 1} / ${e.length}...`), drawCertificate(n));
          (triggerCanvasDownload(`${n.replace(/[^a-z0-9]/gi, "_").toLowerCase()}_certificate.png`), await new Promise((e) => setTimeout(e, 120)));
        }
        (drawCertificate(input.value), (t.disabled = !1), (a.textContent = `Done (${e.length} exported)`), showToast(`Exported ${e.length} certificates!`));
      }
      async function generateAttendeeHashes() {
        const e = document
          .getElementById("hashSourceInput")
          .value.split(/\r?\n/)
          .map((e) => e.trim().toLowerCase())
          .filter(Boolean);
        if (0 === e.length) return void showToast("Paste attendee emails or IDs first.");
        const t = await Promise.all(e.map((e) => sha256Hex(e))),
          a = JSON.stringify(t, null, 2);
        try {
          (await navigator.clipboard.writeText(a), showToast(`Copied ${t.length} salted SHA-256 hashes!`));
        } catch {
          ((document.getElementById("hashSourceInput").value = a), showToast("Generated hashes in text box."));
        }
      }
      async function copyPersonalLink() {
        if (!requireValidName()) return;
        const e = input.value.trim(),
          t = new URL(window.location.href);
        (t.searchParams.delete("admin"), t.searchParams.set("name", e));
        try {
          (await navigator.clipboard.writeText(t.toString()), showToast(`Copied personal link for ${e}!`));
        } catch {
          showToast("Could not copy URL.");
        }
      }
      (verifyInput.addEventListener("input", checkVerification),
        verifyInput.addEventListener("keydown", (e) => {
          "Enter" === e.key && (e.preventDefault(), verifyInput.blur());
        }),
        initNativeShareSupport(),
        document.getElementById("closeModalBtn").addEventListener("click", closeFallbackModal),
        fallbackModal.addEventListener("click", (e) => {
          e.target === fallbackModal && closeFallbackModal();
        }),
        document.addEventListener("keydown", (e) => {
          "Escape" === e.key && fallbackModal.classList.contains("open") && closeFallbackModal();
        }),
        "1" === urlParams.get("admin") && document.getElementById("adminPanel").classList.add("visible"));
      const supportsHoverTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches,
        prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cursorTracker = document.getElementById("cursorTracker"),
        cursorRing = cursorTracker && cursorTracker.querySelector(".cursor-ring");
      if (cursorTracker && cursorRing && supportsHoverTilt && !prefersReducedMotion) {
        let cursorX = 0,
          cursorY = 0,
          ringX = 0,
          ringY = 0,
          cursorFrame = null;
        const animateCursor = () => {
          ringX += (cursorX - ringX) * 0.16;
          ringY += (cursorY - ringY) * 0.16;
          cursorRing.style.left = `${ringX - cursorX}px`;
          cursorRing.style.top = `${ringY - cursorY}px`;
          cursorFrame = requestAnimationFrame(animateCursor);
        };
        window.addEventListener(
          "pointermove",
          (e) => {
            if (e.pointerType && e.pointerType !== "mouse") return;
            cursorX = e.clientX;
            cursorY = e.clientY;
            cursorTracker.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
            cursorTracker.classList.add("visible");
            if (null === cursorFrame) cursorFrame = requestAnimationFrame(animateCursor);
          },
          { passive: true },
        );
        document.addEventListener("pointerleave", () => cursorTracker.classList.remove("visible"));
        document.addEventListener("pointerenter", () => cursorTracker.classList.add("visible"));
        document.querySelectorAll("a, button, input, textarea, [role='button']").forEach((el) => {
          el.addEventListener("pointerenter", () => cursorTracker.classList.add("active"));
          el.addEventListener("pointerleave", () => cursorTracker.classList.remove("active"));
        });
      } else if (!prefersReducedMotion && cursorTracker) {
        const addTouchRipple = (e) => {
          const point = e.touches ? e.touches[0] : e;
          if (!point) return;
          const ripple = document.createElement("span");
          ripple.className = "touch-ripple";
          ripple.style.left = `${point.clientX}px`;
          ripple.style.top = `${point.clientY}px`;
          document.body.appendChild(ripple);
          ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
        };
        window.addEventListener("touchstart", addTouchRipple, { passive: true });
        window.addEventListener("pointerdown", (e) => {
          if (e.pointerType === "pen") addTouchRipple(e);
        });
      }
      if (supportsHoverTilt && !prefersReducedMotion) {
        let e = null,
          t = { x: 0, y: 0 };
        (window.addEventListener(
          "pointermove",
          (a) => {
            if (a.pointerType && "mouse" !== a.pointerType) return;
            const n = 2 * (a.clientX / Math.max(1, window.innerWidth) - 0.5),
              o = 2 * (a.clientY / Math.max(1, window.innerHeight) - 0.5);
            ((t = {
              x: Math.max(-1, Math.min(1, n)),
              y: Math.max(-1, Math.min(1, o)),
            }),
              null === e &&
                (e = requestAnimationFrame(() => {
                  ((e = null), document.documentElement.style.setProperty("--pointer-x", t.x.toFixed(3)), document.documentElement.style.setProperty("--pointer-y", t.y.toFixed(3)));
                })));
          },
          { passive: !0 },
        ),
          document.addEventListener("pointerleave", () => {
            (null !== e && (cancelAnimationFrame(e), (e = null)), document.documentElement.style.setProperty("--pointer-x", "0"), document.documentElement.style.setProperty("--pointer-y", "0"));
          }));
        let a = null,
          n = null;
        (canvasWrapper.addEventListener("mousemove", (e) => {
          ((n = e),
            null === a &&
              (a = requestAnimationFrame(() => {
                if (((a = null), !n)) return;
                const e = canvasWrapper.getBoundingClientRect(),
                  t = (n.clientX - e.left) / e.width,
                  o = (n.clientY - e.top) / e.height,
                  i = 4.5 * (t - 0.5),
                  r = 4.5 * (0.5 - o);
                (canvasWrapper.style.setProperty("--rx", `${r.toFixed(2)}deg`),
                  canvasWrapper.style.setProperty("--ry", `${i.toFixed(2)}deg`),
                  canvasWrapper.style.setProperty("--mx", `${(100 * t).toFixed(1)}%`),
                  canvasWrapper.style.setProperty("--my", `${(100 * o).toFixed(1)}%`));
              })));
        }),
          canvasWrapper.addEventListener("mouseleave", () => {
            ((n = null), null !== a && (cancelAnimationFrame(a), (a = null)), canvasWrapper.style.setProperty("--rx", "0deg"), canvasWrapper.style.setProperty("--ry", "0deg"));
          }));
      }
      const fxCanvas = document.getElementById("fxCanvas"),
        fxCtx = fxCanvas.getContext("2d");
      let particles = [],
        fxAnimId = null;
      function resizeFxCanvas() {
        ((fxCanvas.width = window.innerWidth), (fxCanvas.height = window.innerHeight));
      }
      function launchPixelConfetti(e, t) {
        if (prefersReducedMotion) return;
        const a = ["#07e077", "#ffffff", "#19a347", "#38bdf8", "#a7f3d0"];
        for (let n = 0; n < 45; n++) {
          const n = -Math.PI / 2 + 1.9 * (Math.random() - 0.5),
            o = 6 + 10 * Math.random();
          particles.push({
            x: e,
            y: t,
            vx: Math.cos(n) * o,
            vy: Math.sin(n) * o - 2,
            size: 5 + Math.floor(6 * Math.random()),
            color: a[Math.floor(Math.random() * a.length)],
            rot: Math.random() * Math.PI * 2,
            vRot: 0.25 * (Math.random() - 0.5),
            life: 1,
            decay: 0.015 + 0.012 * Math.random(),
          });
        }
        fxAnimId || renderFx();
      }
      function renderFx() {
        fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
        for (let e = particles.length - 1; e >= 0; e--) {
          const t = particles[e];
          ((t.x += t.vx),
            (t.y += t.vy),
            (t.vy += 0.34),
            (t.vx *= 0.99),
            (t.rot += t.vRot),
            (t.life -= t.decay),
            t.life <= 0
              ? particles.splice(e, 1)
              : (fxCtx.save(),
                (fxCtx.globalAlpha = Math.max(0, t.life)),
                fxCtx.translate(t.x, t.y),
                fxCtx.rotate(t.rot),
                (fxCtx.fillStyle = t.color),
                fxCtx.fillRect(-t.size / 2, -t.size / 2, t.size, t.size),
                fxCtx.restore()));
        }
        fxAnimId = particles.length > 0 ? requestAnimationFrame(renderFx) : null;
      }
      function downloadPNG() {
        if (downloadBtn.disabled || !requireValidName()) return;
        const e = downloadBtn.getBoundingClientRect();
        launchPixelConfetti(e.left + e.width / 2, e.top + e.height / 2);
        (triggerCanvasDownload(
          `${input.value
            .trim()
            .replace(/[^a-z0-9]/gi, "_")
            .toLowerCase()}_certificate.png`,
        ),
          isInAppBrowser() ? openFallbackModal() : showToast("Certificate saved! Share your achievement on LinkedIn."));
      }
      (window.addEventListener("resize", resizeFxCanvas), resizeFxCanvas());
      const prefilledName = urlParams.get("name");
      (prefilledName && ((input.value = (autoTitleCase ? toTitleCase(prefilledName) : prefilledName).slice(0, 29)), clearBtn.classList.toggle("visible", input.value.length > 0)),
        checkVerification(),
        drawCertificate(input.value));

      // Browser-only, one-certificate-per-browser storage.
      (() => {
        const STORAGE_KEY = "awsFuuastCertificate";
        const nameInput = document.getElementById("recipientInput");
        const generateButton = document.getElementById("downloadBtn");
        const downloadExistingButton = document.getElementById("downloadExistingBtn");
        const status = document.getElementById("certificateStatus");
        const canvasWrapper = document.getElementById("canvasWrapper");
        const certificateCanvas = document.getElementById("certCanvas");

        const readCertificate = () => {
          try {
            const value = localStorage.getItem(STORAGE_KEY);
            return value ? JSON.parse(value) : null;
          } catch {
            return null;
          }
        };

        const setStatus = (message, isError = false) => {
          status.textContent = message;
          status.classList.toggle("error", isError);
        };

        const downloadDataUrl = (dataUrl, filename) => {
          const link = document.createElement("a");
          link.href = dataUrl;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          link.remove();
        };

        const safeName = (name) =>
          name
            .trim()
            .replace(/[^a-z0-9]+/gi, "_")
            .replace(/^_+|_+$/g, "")
            .toLowerCase() || "certificate";

        const showExistingCertificate = (certificate) => {
          nameInput.value = certificate.name;
          nameInput.readOnly = true;
          nameInput.setAttribute("aria-readonly", "true");
          generateButton.disabled = true;
          generateButton.title = "Certificate already generated";
          downloadExistingButton.hidden = false;
          document.getElementById("titleCaseBtn").disabled = true;
          document.getElementById("clearInputBtn").style.display = "none";
          setStatus("You have already generated your certificate.");
          window.drawCertificate(certificate.name, {
            id: certificate.id,
            issueDate: certificate.issueDate,
          });
        };

        downloadExistingButton.addEventListener("click", () => {
          const certificate = readCertificate();
          if (!certificate) {
            setStatus("The saved certificate could not be found.", true);
            return;
          }
          downloadDataUrl(certificate.image, `${safeName(certificate.name)}_certificate.png`);
        });

        const existingCertificate = readCertificate();
        if (existingCertificate && existingCertificate.name && existingCertificate.image) {
          showExistingCertificate(existingCertificate);
        }

        window.downloadPNG = () => {
          const certificate = readCertificate();
          if (certificate) {
            downloadExistingButton.click();
            return;
          }

          const name = nameInput.value.trim().replace(/\s+/g, " ");
          if (name.length < 2) {
            setStatus("Please enter your full name.", true);
            nameInput.classList.add("input-error");
            nameInput.focus();
            return;
          }
          if (!/[\p{L}][\p{L}\p{M}' -]*\p{L}|\p{L}/u.test(name)) {
            setStatus("Please enter a valid full name.", true);
            nameInput.classList.add("input-error");
            nameInput.focus();
            return;
          }

          nameInput.classList.remove("input-error");
          generateButton.disabled = true;
          generateButton.setAttribute("aria-busy", "true");
          setStatus("Generating your certificate...");
          canvasWrapper.classList.remove("certificate-generating");
          void canvasWrapper.offsetWidth;
          canvasWrapper.classList.add("certificate-generating");

          window.setTimeout(() => {
            const randomPart =
              typeof crypto !== "undefined" && crypto.randomUUID
                ? crypto.randomUUID().replace(/-/g, "").slice(0, 12)
                : Math.random().toString(36).slice(2, 14);
            const metadata = {
              id: `AWS-FUUAST-${randomPart.toUpperCase()}`,
              issueDate: new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              }).format(new Date()),
            };
            window.drawCertificate(name, metadata);
            const certificate = {
              name,
              id: metadata.id,
              issueDate: metadata.issueDate,
              image: certificateCanvas.toDataURL("image/png"),
            };

            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(certificate));
            } catch {
              generateButton.disabled = false;
              generateButton.removeAttribute("aria-busy");
              setStatus("The certificate could not be saved. Please enable browser storage and try again.", true);
              canvasWrapper.classList.remove("certificate-generating");
              return;
            }

            downloadDataUrl(certificate.image, `${safeName(name)}_certificate.png`);
            showExistingCertificate(certificate);
            canvasWrapper.classList.remove("certificate-generating");
          }, 2000);
        };

        window.shareCertificateImage = () => {
          const url = encodeURIComponent(window.location.href);
          window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank", "noopener,noreferrer");
        };

        window.copyLinkedInCaption = () => window.shareCertificateImage();
      })();