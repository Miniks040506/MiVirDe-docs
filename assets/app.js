/* MiVirDe Docs — Interactive helpers (theme, drawer, tabs, copy, TOC, search, lightbox) */
(function () {
  "use strict";

  const SEARCH_INDEX = [
    { title: "Cài Đặt MiVirDe", url: "index.html", tag: "Bắt đầu", desc: "Tải bản phát hành v0.2.0-preview.1, xác minh SHA-256, cấu hình PATH, config.toml, chạy mvd doctor và biên dịch từ mã nguồn Rust 1.95+." },
    { title: "Bắt Đầu Nhanh (5 phút)", url: "quickstart.html", tag: "Bắt đầu", desc: "6 bước thực hành đầu tiên: khởi động daemon, kiểm tra status/doctor, quét thử, xem cách ly, tạo két .mvdv và mở mvd-tui." },
    { title: "Quét Mã Độc & Cách Ly", url: "antivirus.html", tag: "Bảo mật", desc: "Đường ống 4 lớp (BinaryFuse8, YARA-X, goblin heuristics, chữ ký OS), chấm điểm minh bạch, kho cách ly .mvdq, allowlist BLAKE3 và feed .mvdfeed offline." },
    { title: "Bảo Vệ Thời Gian Thực & Canary", url: "realtime-canary.html", tag: "Bảo mật", desc: "ReadDirectoryChangesW + ETW, FSEvents, fanotify, debounce 250ms, bẫy ransomware Canary, respond terminate/resume/allowlist và chung sống Windows Defender." },
    { title: "Hướng Dẫn Giao Diện mvd-tui", url: "tui-guide.html", tag: "Giao diện", desc: "Dashboard Ratatui 6.57 MiB RSS, các tab [1] Overview đến [6] Privacy, phím tắt Vim + mũi tên, hộp thoại xác nhận 2 bước, NO_COLOR và auto-reconnect." },
    { title: "Két Mã Hóa .mvdv & Hủy File", url: "vault-shredder.html", tag: "Tiện ích", desc: "Két mật mã client-side Argon2id + XChaCha20-Poly1305 / AES-256-GCM (--password-stdin), máy hủy file nhận diện HDD vs SSD/NVMe + TRIM + cảnh báo FDE." },
    { title: "Tối Ưu Hệ Thống (Zero Snake Oil)", url: "optimizer.html", tag: "Tiện ích", desc: "Bộ dọn rác theo allowlist cứng (Cargo/npm/pip/temp/cache trình duyệt), trình kiểm tra khởi động Autoruns hoàn tác được, phân tích ổ đĩa song song." },
    { title: "Tham Chiếu CLI (mvd)", url: "cli-reference.html", tag: "Tham chiếu", desc: "Toàn bộ cờ toàn cục (--json, --quiet, --verbose, --socket, --no-color, --timeout), cây lệnh mvd và bảng mã thoát 0..=7." },
    { title: "Kiến Trúc, Bảo Mật & Hiệu Năng", url: "architecture.html", tag: "Kỹ thuật", desc: "9 crates & giấy phép GPL-3.0 / MIT+Apache-2.0, khung MVD1 + RBAC 3 tầng, mô hình đe dọa STRIDE, benchmark thực tế và lộ trình v0.3–v1.0." },
    { title: "Cấu Hình & Xử Lý Sự Cố", url: "troubleshooting.html", tag: "Hỗ trợ", desc: "Đầy đủ tham số config.toml (mặc định & giới hạn kiểm tra), bảng xử lý lỗi thường gặp, giới hạn Preview GĐ 4 và FAQ." },
    { title: "mvd doctor", url: "index.html#kiem-tra-doctor", tag: "Lệnh", desc: "Chẩn đoán quyền, BitLocker/FDE, Defender, watcher backend, cổng 53 DNS và endpoint IPC." },
    { title: "mvd daemon start / stop / restart / reload", url: "cli-reference.html#lenh-daemon", tag: "Lệnh", desc: "Quản lý vòng đời tiến trình nền mvd-daemon với --config và --foreground." },
    { title: "mvd scan --quick / --full / --incremental / --ml / --quarantine", url: "antivirus.html#lenh-quet", tag: "Lệnh", desc: "Quét tệp/thư mục song song, dùng USN Journal/dev+ino, bật ml-onnx tùy chọn hoặc cách ly tự động." },
    { title: "mvd watch status / enable / disable / events", url: "realtime-canary.html#lenh-watch", tag: "Lệnh", desc: "Bật/tắt giám sát thời gian thực, chỉ định --root và theo dõi luồng sự kiện --follow." },
    { title: "mvd canary deploy / verify / respond / reset", url: "realtime-canary.html#lenh-canary", tag: "Lệnh", desc: "Rải tệp mồi, kiểm tra toàn vẹn và xử lý cảnh báo: terminate, quarantine, resume, allowlist, keep." },
    { title: "mvd quarantine list / inspect / restore / shred / file", url: "antivirus.html#kho-cach-ly", tag: "Lệnh", desc: "Quản lý hộp cách ly mã hóa .mvdq chống TOCTOU." },
    { title: "mvd feeds status / import --offline", url: "antivirus.html#feed-ky-so", tag: "Lệnh", desc: "Nạp gói feed Ed25519 .mvdfeed ngoại tuyến với cơ chế chống hạ cấp epoch." },
    { title: "mvd allowlist list / add / remove", url: "antivirus.html#allowlist", tag: "Lệnh", desc: "Ngoại lệ ghim theo băm BLAKE3; tự vô hiệu nếu tệp bị sửa đổi." },
    { title: "mvd vault create / add / extract / list / passwd / verify", url: "vault-shredder.html#lenh-vault", tag: "Lệnh", desc: "Tất cả thao tác két chạy phía client; hỗ trợ --password-stdin, không có cờ --password để tránh lộ lịch sử shell." },
    { title: "mvd shred --dry-run / --passes / --force-overwrite / --yes", url: "vault-shredder.html#lenh-shred", tag: "Lệnh", desc: "Hủy tệp an toàn theo phần cứng; thoát mã 7 trên SSD nếu ép nhiều lượt không cờ --force-overwrite." },
    { title: "mvd optimize scan / clean / startup / disk", url: "optimizer.html#lenh-optimize", tag: "Lệnh", desc: "Dọn rác (--dry-run mặc định, --apply, --trash), tắt/bật mục khởi động và phân tích dung lượng ổ đĩa." },
    { title: "Exit code 0..=7", url: "cli-reference.html#ma-thoat", tag: "Tham chiếu", desc: "0 CleanOk, 1 GenericError, 2 UsageError, 3 ThreatsDetected, 4 DaemonUnreachable, 5 PermissionDenied, 6 IntegrityError, 7 UnsafeOperation." },
    { title: "config.toml schema", url: "troubleshooting.html#config-toml", tag: "Cấu hình", desc: "Các mục [daemon], [ipc], [modules], [av], [sys_utils] và ràng buộc deny_unknown_fields." },
    { title: "SHA-256 Checksums", url: "index.html#xac-minh-sha256", tag: "Bảo mật", desc: "Kiểm tra tính toàn vẹn gói MiVirDe-v0.2.0-preview.1-windows-x86_64.zip và 3 tệp .exe bằng Get-FileHash." },
    { title: "Lỗi P0 / P1 kiểm toán GĐ 4", url: "architecture.html#trang-thai-kiem-toan", tag: "Kiểm toán", desc: "8 lỗi P0, 8 lỗi P1 đang mở (canary_sim 284.14 ms, cold startup 435.98 ms, macOS FSEvents UAF, TOCTOU deploy_roots)." }
  ];

  // Theme
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("mvd-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
    const sync = () => {
      const isLight = root.getAttribute("data-theme") === "light";
      btn.textContent = isLight ? "Tối" : "Sáng";
      btn.setAttribute("aria-label", isLight ? "Chuyển sang giao diện tối" : "Chuyển sang giao diện sáng");
    };
    sync();
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("mvd-theme", next);
      sync();
    });
  });

  // Mobile sidebar drawer
  const sidebar = document.querySelector(".sidebar");
  const backdrop = document.querySelector(".backdrop");
  function setDrawer(open) {
    if (!sidebar || !backdrop) return;
    sidebar.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
  }
  document.querySelectorAll("[data-menu-toggle]").forEach(b => {
    b.addEventListener("click", () => setDrawer(!sidebar.classList.contains("open")));
  });
  if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));

  // Synced OS Tabs
  const osKey = "mvd-os-tab";
  function activateOsTab(os) {
    document.querySelectorAll(".tabs[data-sync='os']").forEach(group => {
      group.querySelectorAll(".tab-btn").forEach(btn => {
        const match = btn.getAttribute("data-tab") === os;
        btn.setAttribute("aria-selected", match ? "true" : "false");
      });
      group.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.toggle("active", panel.getAttribute("data-panel") === os);
      });
    });
  }
  document.querySelectorAll(".tabs").forEach(group => {
    group.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-tab");
        if (group.getAttribute("data-sync") === "os") {
          localStorage.setItem(osKey, tab);
          activateOsTab(tab);
        } else {
          group.querySelectorAll(".tab-btn").forEach(b => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
          group.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.getAttribute("data-panel") === tab));
        }
      });
    });
  });
  const storedOs = localStorage.getItem(osKey);
  if (storedOs) activateOsTab(storedOs);

  // Copy buttons
  document.querySelectorAll(".code-block").forEach(block => {
    const btn = block.querySelector(".copy-btn");
    const code = block.querySelector("pre code");
    if (!btn || !code) return;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.innerText);
        btn.textContent = "Đã chép ✓";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = "Sao chép";
          btn.classList.remove("copied");
        }, 1600);
      } catch (_) {
        btn.textContent = "Lỗi chép";
        setTimeout(() => { btn.textContent = "Sao chép"; }, 1400);
      }
    });
  });

  // Scroll-spy TOC
  const tocList = document.querySelector(".toc-list");
  if (tocList) {
    const headings = Array.from(document.querySelectorAll("main h2[id], main h3[id]"));
    tocList.innerHTML = "";
    headings.forEach(h => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      if (h.tagName === "H3") a.classList.add("depth-3");
      li.appendChild(a);
      tocList.appendChild(li);
    });
    const links = Array.from(tocList.querySelectorAll("a"));
    if ("IntersectionObserver" in window && headings.length) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
          }
        });
      }, { rootMargin: "-15% 0px -75% 0px" });
      headings.forEach(h => observer.observe(h));
    }
  }

  // Lightbox
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = '<button class="lightbox-close" aria-label="Đóng ảnh">&times;</button><img alt="">';
  document.body.appendChild(lightbox);
  const lbImg = lightbox.querySelector("img");
  function closeLightbox() { lightbox.classList.remove("open"); }
  lightbox.addEventListener("click", e => { if (e.target === lightbox || e.target.classList.contains("lightbox-close")) closeLightbox(); });
  document.querySelectorAll("figure.doc-figure img").forEach(img => {
    img.addEventListener("click", () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lightbox.classList.add("open");
    });
  });

  // Search Modal (Ctrl+K or /)
  const modal = document.createElement("div");
  modal.className = "search-modal";
  modal.innerHTML = '<div class="search-dialog" role="dialog" aria-modal="true" aria-label="Tìm kiếm tài liệu"><div class="search-input-wrap"><input class="search-input" type="search" placeholder="Tìm lệnh, cờ, cấu hình, exit code... (Esc để đóng)" aria-label="Tìm kiếm"></div><div class="search-results"></div></div>';
  document.body.appendChild(modal);
  const sInput = modal.querySelector(".search-input");
  const sResults = modal.querySelector(".search-results");

  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function renderSearch(q) {
    const nq = norm(q.trim());
    const hits = nq ? SEARCH_INDEX.filter(it => norm(it.title + " " + it.tag + " " + it.desc).includes(nq)) : SEARCH_INDEX.slice(0, 10);
    if (!hits.length) {
      sResults.innerHTML = '<div class="search-empty">Không tìm thấy kết quả phù hợp.</div>';
      return;
    }
    sResults.innerHTML = hits.slice(0, 12).map(it =>
      `<a class="search-item" href="${it.url}"><div class="search-item-title">${it.title} <span class="nav-tag">${it.tag}</span></div><div class="search-item-desc">${it.desc}</div></a>`
    ).join("");
  }
  function openSearch() {
    modal.classList.add("open");
    renderSearch("");
    setTimeout(() => sInput.focus(), 20);
  }
  function closeSearch() { modal.classList.remove("open"); }
  sInput.addEventListener("input", () => renderSearch(sInput.value));
  modal.addEventListener("click", e => { if (e.target === modal) closeSearch(); });
  document.querySelectorAll("[data-search-open]").forEach(b => b.addEventListener("click", openSearch));

  document.addEventListener("keydown", e => {
    const typing = /INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || "");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      modal.classList.contains("open") ? closeSearch() : openSearch();
    } else if (e.key === "/" && !typing && !modal.classList.contains("open")) {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
      closeLightbox();
      setDrawer(false);
    }
  });
})();
