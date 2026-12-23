/* ============================================================================
   Desa Pasekan - Page-Local Interactive Behaviors
   Drives:
   1. Dimensional Hero multi-plane parallax & subtle fine-pointer perspective
   2. Signature Move: Jejak Wilayah (Territory Trace Rail)
   3. Interactive Visi MANTAP -> Misi highlighter
   4. Interactive Geografi Compass Boundaries
   5. Interactive Pemerintahan & BPD Directory (filter, search, SOTK viewer)
   6. Interactive UMKM Jamu 6-variant & Lele 2-angle showcase + Lightbox
   7. Interactive Demografi 5-tab Civic Data Explorer
   ========================================================================== */

(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     Mount ScrollCraft Engine (untouched engine mechanism)
     ---------------------------------------------------------------------- */
  if (window.ScrollCraft) {
    window.ScrollCraft.mount(document);
  }

  /* ------------------------------------------------------------------------
     Toast Feedback Helper
     ---------------------------------------------------------------------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     1. Header Scroll State & Mobile Drawer
     ---------------------------------------------------------------------- */
  var header = document.getElementById('siteHeader');
  var menuBtn = document.getElementById('menuToggle');
  var mobileDrawer = document.getElementById('mobileDrawer');

  function closeDrawer() {
    if (!mobileDrawer || !menuBtn) return;
    mobileDrawer.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', function () {
      var open = mobileDrawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileDrawer.addEventListener('click', function (e) {
      if (e.target === mobileDrawer || e.target.closest('a')) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Dimensional Hero Multi-Plane Parallax + Subtle Pointer Depth
     ---------------------------------------------------------------------- */
  var heroEl = document.getElementById('beranda');
  var skyPlane = document.getElementById('heroSkyPlane');
  var midPlane = document.getElementById('heroMidPlane');
  var fgPlane = document.getElementById('heroFgPlane');
  var pointerTarget = { x: 0, y: 0 };
  var pointerCur = { x: 0, y: 0 };

  if (heroEl && !prefersReduced && finePointer) {
    heroEl.addEventListener('pointermove', function (e) {
      var r = heroEl.getBoundingClientRect();
      if (r.height <= 0) return;
      pointerTarget.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointerTarget.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    }, { passive: true });

    heroEl.addEventListener('pointerleave', function () {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    });
  }

  function updateHeroPlanes() {
    if (!heroEl || prefersReduced) return;
    var rect = heroEl.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    // Pause offscreen work
    if (rect.bottom < -100 || rect.top > vh + 100) return;

    var progress = Math.max(0, Math.min(1.2, -rect.top / Math.max(rect.height, 1)));
    var isSmall = window.innerWidth <= 860;
    var scaleFactor = isSmall ? 0.45 : 1;

    // Smooth pointer lerp
    pointerCur.x += (pointerTarget.x - pointerCur.x) * 0.08;
    pointerCur.y += (pointerTarget.y - pointerCur.y) * 0.08;

    // Distinct differential speeds across 3 planes
    if (skyPlane) {
      var skyY = progress * 48 * scaleFactor;
      var skyX = pointerCur.x * -4 * scaleFactor;
      skyPlane.style.transform = 'translate3d(' + skyX.toFixed(1) + 'px,' + skyY.toFixed(1) + 'px,0)';
    }
    if (midPlane) {
      var midY = progress * -54 * scaleFactor;
      var midX = pointerCur.x * -10 * scaleFactor;
      var midScale = 1 + progress * 0.035;
      midPlane.style.transform = 'translate3d(' + midX.toFixed(1) + 'px,' + midY.toFixed(1) + 'px,0) scale(' + midScale.toFixed(4) + ')';
    }
    if (fgPlane) {
      var fgY = progress * -115 * scaleFactor;
      var fgX = pointerCur.x * -22 * scaleFactor;
      var fgScale = 1 + progress * 0.07;
      fgPlane.style.transform = 'translate3d(' + fgX.toFixed(1) + 'px,' + fgY.toFixed(1) + 'px,0) scale(' + fgScale.toFixed(4) + ')';
    }
  }

  /* ------------------------------------------------------------------------
     3. Signature Move: Jejak Wilayah (Territory Trace Rail)
     ---------------------------------------------------------------------- */
  var CHAPTERS = [
    { id: 'beranda', label: 'Beranda', metric: 'Elevasi 8 mdpl', sub: 'Dataran rendah Indramayu', dark: false },
    { id: 'sambutan', label: 'Sambutan', metric: 'Visi MANTAP', sub: 'Kuwu Andi Suwandi', dark: false },
    { id: 'profil', label: 'Sejarah 1882', metric: '10 Era Kuwu', sub: 'Berdiri sejak tahun 1882', dark: true },
    { id: 'geografi', label: 'Geografi', metric: 'Luas 747,70 Ha', sub: '3 Dusun, 8 RW, 24 RT', dark: false },
    { id: 'pemerintahan', label: 'Pemerintahan', metric: '18 Aparatur & 7 BPD', sub: 'Tata kelola desa 2025', dark: false },
    { id: 'umkm', label: 'Potensi UMKM', metric: 'Blok 3 Dampyang', sub: 'Jamu Faiz & Budidaya Lele', dark: false },
    { id: 'demografi', label: 'Demografi', metric: '3.566 Jiwa (2025)', sub: '1.220 KK, 618,27 Ha sawah', dark: false }
  ];

  var visitedSet = new Set(['beranda']);
  var traceRail = document.getElementById('traceRail');
  var traceFill = document.getElementById('traceFill');
  var tracePct = document.getElementById('tracePct');
  var traceTelemetry = document.getElementById('traceTelemetry');
  var traceMobileText = document.getElementById('traceMobileText');
  var traceNodes = Array.prototype.slice.call(document.querySelectorAll('.trace-node'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-desktop a, .mobile-nav-list a'));

  traceNodes.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-target');
      var targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    });
  });

  function updateTraceAndHeader() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }

    var docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    var docProg = Math.max(0, Math.min(1, scrollY / docH));
    if (traceFill) {
      traceFill.style.transform = 'scaleY(' + docProg.toFixed(4) + ')';
    }

    var activeIdx = 0;
    var triggerY = scrollY + window.innerHeight * 0.36;
    CHAPTERS.forEach(function (ch, idx) {
      var el = document.getElementById(ch.id);
      if (el && el.offsetTop <= triggerY) {
        activeIdx = idx;
      }
    });

    for (var i = 0; i <= activeIdx; i++) {
      visitedSet.add(CHAPTERS[i].id);
    }

    var current = CHAPTERS[activeIdx];
    var pctVal = Math.round((visitedSet.size / CHAPTERS.length) * 100);
    if (tracePct) {
      tracePct.textContent = visitedSet.size + '/' + CHAPTERS.length + ' Bab';
    }

    if (traceTelemetry) {
      traceTelemetry.innerHTML = '<strong>' + current.metric + '</strong><span>' + current.sub + '</span>';
    }

    if (traceMobileText) {
      traceMobileText.textContent = current.label + ' · ' + current.metric + ' (' + pctVal + '%)';
    }

    if (traceRail) {
      traceRail.classList.toggle('is-on-dark', Boolean(current.dark));
    }

    traceNodes.forEach(function (btn) {
      var id = btn.getAttribute('data-target');
      btn.classList.toggle('is-active', id === current.id);
      btn.classList.toggle('is-visited', visitedSet.has(id) && id !== current.id);
      btn.setAttribute('aria-current', id === current.id ? 'location' : 'false');
    });

    navLinks.forEach(function (a) {
      var href = a.getAttribute('href');
      a.classList.toggle('is-active', href === '#' + current.id);
    });
  }

  /* Single smooth rAF loop for hero parallax + trace rail */
  function frameLoop() {
    updateHeroPlanes();
    requestAnimationFrame(frameLoop);
  }
  if (!prefersReduced) {
    requestAnimationFrame(frameLoop);
  }
  window.addEventListener('scroll', updateTraceAndHeader, { passive: true });
  window.addEventListener('resize', updateTraceAndHeader, { passive: true });
  updateTraceAndHeader();

  /* ------------------------------------------------------------------------
     4. Interactive Visi MANTAP -> Misi Highlight
     ---------------------------------------------------------------------- */
  var MANTAP_MAP = {
    maju: {
      text: 'Maju: mendorong kemandirian pertanian, UMKM, dan kualitas sumber daya manusia melalui sarana pendidikan yang memadai.',
      misi: [4, 5]
    },
    agamis: {
      text: 'Agamis: menumbuhkan kehidupan beragama yang bertaqwa sembari menjunjung kearifan budaya lokal Pasekan.',
      misi: [2]
    },
    nyaman: {
      text: 'Nyaman: meningkatkan derajat kesehatan masyarakat serta menjaga keamanan dan ketertiban desa yang kondusif.',
      misi: [6]
    },
    adil: {
      text: 'Adil: pelayanan publik yang setara tanpa memandang status dan golongan, ditopang pemerintahan bersih bebas korupsi.',
      misi: [1, 3]
    },
    prospektif: {
      text: 'Prospektif: mengembangkan potensi lahan 618,27 Ha sawah, budidaya perikanan, dan ekonomi kreatif warga untuk masa depan desa.',
      misi: [4, 5, 6]
    }
  };

  var mantapBtns = Array.prototype.slice.call(document.querySelectorAll('.mantap-btn'));
  var mantapDetail = document.getElementById('mantapDetail');
  var misiRows = Array.prototype.slice.call(document.querySelectorAll('.misi-row'));

  mantapBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-pillar');
      var info = MANTAP_MAP[key];
      if (!info) return;

      mantapBtns.forEach(function (b) {
        var sel = b === btn;
        b.classList.toggle('is-selected', sel);
        b.setAttribute('aria-pressed', String(sel));
      });

      if (mantapDetail) {
        mantapDetail.textContent = info.text;
      }

      misiRows.forEach(function (row) {
        var idx = parseInt(row.getAttribute('data-misi'), 10);
        row.classList.toggle('is-highlighted', info.misi.indexOf(idx) !== -1);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Sejarah 1882 Rail Quick Controls & Keyboard Reachability
     ---------------------------------------------------------------------- */
  var historyViewport = document.getElementById('historyViewport');
  var historyPrev = document.getElementById('historyPrev');
  var historyNext = document.getElementById('historyNext');
  var historyAct = document.getElementById('profil');

  function stepHistory(dir) {
    if (window.innerWidth <= 860 || prefersReduced) {
      if (historyViewport) {
        historyViewport.scrollBy({ left: dir * 300, behavior: 'smooth' });
      }
      return;
    }
    if (historyAct) {
      window.scrollBy({ top: dir * Math.round(window.innerHeight * 0.65), behavior: 'smooth' });
    }
  }

  if (historyPrev) historyPrev.addEventListener('click', function () { stepHistory(-1); });
  if (historyNext) historyNext.addEventListener('click', function () { stepHistory(1); });

  /* ------------------------------------------------------------------------
     6. Interactive Geografi Compass Boundaries & Copy Coordinates
     ---------------------------------------------------------------------- */
  var COMPASS_INFO = {
    utara: 'Batas Utara: berbatasan langsung dengan Desa Karanganyar, Kecamatan Pasekan.',
    timur: 'Batas Timur: berbatasan langsung dengan Desa Brondong, Kecamatan Pasekan.',
    selatan: 'Batas Selatan: berbatasan langsung dengan Desa Pagirikan, Kecamatan Pasekan.',
    barat: 'Batas Barat: berbatasan langsung dengan Desa Babadan, Kecamatan Sindang.'
  };

  var compassBtns = Array.prototype.slice.call(document.querySelectorAll('.compass-btn'));
  var compassReadout = document.getElementById('compassReadout');

  compassBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dir = btn.getAttribute('data-dir');
      compassBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (compassReadout && COMPASS_INFO[dir]) {
        compassReadout.textContent = COMPASS_INFO[dir];
      }
    });
  });

  Array.prototype.slice.call(document.querySelectorAll('[data-copy-coords]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-copy-coords');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          showToast('Koordinat disalin: ' + val);
        }).catch(function () {
          showToast('Koordinat: ' + val);
        });
      } else {
        showToast('Koordinat: ' + val);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Interactive Pemerintahan & BPD Directory + SOTK Toggle
     ---------------------------------------------------------------------- */
  var OFFICIALS = [
    { name: 'ANDI SUWANDI', role: 'Kuwu Desa Pasekan', group: 'pimpinan', unit: 'Pimpinan Desa', lead: true },
    { name: 'NUGROHO FAHRU. M', role: 'Sekretaris Desa', group: 'pimpinan', unit: 'Pimpinan Desa', lead: true },
    { name: 'NINE AGASTARI, S.E', role: 'Kaur TU & Umum', group: 'kaur-kasi', unit: 'Kepala Urusan' },
    { name: 'TONI', role: 'Kaur Perencanaan', group: 'kaur-kasi', unit: 'Kepala Urusan' },
    { name: 'AGUS SETIAWAN', role: 'Kaur Keuangan', group: 'kaur-kasi', unit: 'Kepala Urusan' },
    { name: 'RIKY NOVIAN', role: 'Kasi Pemerintahan', group: 'kaur-kasi', unit: 'Kepala Seksi' },
    { name: 'MASHADI', role: 'Kasi Pelayanan', group: 'kaur-kasi', unit: 'Kepala Seksi' },
    { name: 'JENI INDRA', role: 'Kasi Kesejahteraan', group: 'kaur-kasi', unit: 'Kepala Seksi' },
    { name: 'KANAPI, S.E', role: 'Staf Urusan Perencanaan', group: 'staf', unit: 'Staf Desa' },
    { name: 'CARTINIH', role: 'Staf TU & Plt. Kasun I', group: 'staf', unit: 'Staf Desa' },
    { name: 'KARUDIN', role: 'Staf Seksi Pemerintahan', group: 'staf', unit: 'Staf Desa' },
    { name: 'MUKAERIH', role: 'Staf Seksi Kesejahteraan', group: 'staf', unit: 'Staf Desa' },
    { name: 'SYARIF RUSSTAM M', role: 'Staf Seksi Pelayanan', group: 'staf', unit: 'Staf Desa' },
    { name: 'MUDARWIN', role: 'Staf Seksi Pelayanan', group: 'staf', unit: 'Staf Desa' },
    { name: 'ASMAD (Plt. Cartinih)', role: 'Kepala Dusun I (Kasun I)', group: 'kasun', unit: 'Wilayah Dusun' },
    { name: 'ERWIN', role: 'Kepala Dusun II (Kasun II)', group: 'kasun', unit: 'Wilayah Dusun' },
    { name: 'ZAENAL ARIFIN', role: 'Kepala Dusun III (Kasun III)', group: 'kasun', unit: 'Wilayah Dusun' },
    { name: 'KARNITA', role: 'Ketua BPD', group: 'bpd', unit: 'BPD' },
    { name: 'SUCIDIN', role: 'Wakil Ketua BPD', group: 'bpd', unit: 'BPD' },
    { name: 'KARTO', role: 'Sekretaris BPD', group: 'bpd', unit: 'BPD' },
    { name: 'ABDUROHIM', role: 'Anggota BPD', group: 'bpd', unit: 'BPD' },
    { name: 'LUGIS MURTADO', role: 'Anggota BPD', group: 'bpd', unit: 'BPD' },
    { name: 'TARINIH', role: 'Anggota BPD', group: 'bpd', unit: 'BPD' },
    { name: 'SOPYAN', role: 'Anggota BPD', group: 'bpd', unit: 'BPD' }
  ];

  var govGrid = document.getElementById('govGrid');
  var govFilterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var govSearch = document.getElementById('govSearch');
  var govSearchClear = document.getElementById('govSearchClear');
  var currentGovFilter = 'all';

  function renderOfficials() {
    if (!govGrid) return;
    var q = (govSearch ? govSearch.value : '').trim().toLowerCase();
    if (govSearchClear) {
      govSearchClear.classList.toggle('is-visible', q.length > 0);
    }

    var filtered = OFFICIALS.filter(function (item) {
      var matchGroup = currentGovFilter === 'all' || item.group === currentGovFilter;
      var matchQuery = !q || item.name.toLowerCase().indexOf(q) !== -1 || item.role.toLowerCase().indexOf(q) !== -1 || item.unit.toLowerCase().indexOf(q) !== -1;
      return matchGroup && matchQuery;
    });

    if (!filtered.length) {
      govGrid.innerHTML = '<div class="gov-empty">Tidak ditemukan aparatur atau anggota BPD dengan kata kunci tersebut.</div>';
      return;
    }

    govGrid.innerHTML = filtered.map(function (item) {
      var cardCls = item.lead ? 'gov-card gov-card--lead' : 'gov-card';
      var unitCls = item.group === 'bpd' ? 'gov-card__unit gov-card__unit--bpd' : 'gov-card__unit';
      return '<article class="' + cardCls + '">' +
        '<span class="' + unitCls + '">' + item.unit + '</span>' +
        '<h3 class="gov-card__name">' + item.name + '</h3>' +
        '<p class="gov-card__role">' + item.role + '</p>' +
      '</article>';
    }).join('');
  }

  govFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentGovFilter = btn.getAttribute('data-filter');
      govFilterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderOfficials();
    });
  });

  if (govSearch) {
    govSearch.addEventListener('input', renderOfficials);
  }
  if (govSearchClear && govSearch) {
    govSearchClear.addEventListener('click', function () {
      govSearch.value = '';
      renderOfficials();
      govSearch.focus();
    });
  }
  renderOfficials();

  /* SOTK inline toggle + lightbox trigger */
  var sotkToggle = document.getElementById('sotkToggle');
  var sotkInline = document.getElementById('sotkInline');
  if (sotkToggle && sotkInline) {
    sotkToggle.addEventListener('click', function () {
      var open = sotkInline.classList.toggle('is-open');
      sotkToggle.setAttribute('aria-expanded', String(open));
      sotkToggle.textContent = open ? 'Sembunyikan Bagan SOTK' : 'Tampilkan Bagan SOTK';
    });
  }

  /* ------------------------------------------------------------------------
     8. Interactive UMKM Showcase (6 Jamu Variants + 2 Lele Photos) & Lightbox
     ---------------------------------------------------------------------- */
  var JAMU_VARIANTS = [
    {
      name: 'Peluntur Lemak',
      src: 'image/jamu/peluntur-lemak.jpeg',
      title: 'Jamu Peluntur Lemak (Jamu Tradisional Faiz)',
      benefits: 'Membantu menurunkan berat badan, melancarkan pencernaan, menurunkan kolesterol dan kadar lemak darah, serta mengurangi rasa kembung.'
    },
    {
      name: 'Pegel Linu',
      src: 'image/jamu/pegel-linu.jpeg',
      title: 'Jamu Pegel Linu (Jamu Tradisional Faiz)',
      benefits: 'Membantu menjaga kelenturan tubuh, melancarkan peredaran darah, menyegarkan badan, meredakan pegel linu, dan mengurangi rasa lelah.'
    },
    {
      name: 'Kunyit Asem',
      src: 'image/jamu/kunyit-asem.jpeg',
      title: 'Jamu Kunyit Asem Manjakani (Jamu Tradisional Faiz)',
      benefits: 'Menjaga daya tahan tubuh, membantu menjaga kesehatan kulit, menyegarkan badan, melancarkan pencernaan, dan meredakan nyeri haid.'
    },
    {
      name: 'Serai Jeruk Nipis',
      src: 'image/jamu/serai-jeruk.jpeg',
      title: 'Jamu Serai Jeruk Nipis (Jamu Tradisional Faiz)',
      benefits: 'Membantu menghangatkan dan menyegarkan tubuh dengan aroma segar alami, melancarkan pencernaan, dan mengurangi rasa kembung.'
    },
    {
      name: 'Ekstra Manjakani',
      src: 'image/jamu/kunyit-asem-manjakani.jpeg',
      title: 'Jamu Kunyit Asem Ekstra Manjakani (Jamu Tradisional Faiz)',
      benefits: 'Menjaga daya tahan tubuh, membantu menghaluskan kulit, meredakan nyeri saat haid, dan mendukung kesehatan kewanitaan.'
    },
    {
      name: 'Kunyit Original',
      src: 'image/jamu/kunyit-og.jpeg',
      title: 'Jamu Kunyit Original Lambung (Jamu Tradisional Faiz)',
      benefits: 'Membantu menjaga kesehatan lambung, melindungi lapisan lambung, melancarkan pencernaan, dan menjaga daya tahan tubuh.'
    }
  ];

  var LELE_PHOTOS = [
    {
      name: 'Kolam Bioflok Bundar',
      src: 'image/lele/ternak-lele1.jpeg',
      title: 'Budidaya Ikan Lele: Kolam Terpal Bundar Desa Pasekan',
      note: 'Deretan kolam terpal bundar berkapasitas padat di Blok 3 Dampyang untuk produksi lele segar berkelanjutan.'
    },
    {
      name: 'Area Kolam & Sawah',
      src: 'image/lele/ternak-lele2.jpeg',
      title: 'Budidaya Ikan Lele: Kolam Pembesaran Berdampingan Sawah',
      note: 'Kolam pembesaran berdampingan langsung dengan hamparan persawahan Desa Pasekan.'
    }
  ];

  var activeJamuIdx = 0;
  var activeLeleIdx = 0;
  var jamuImg = document.getElementById('jamuMainImg');
  var jamuBenefitTitle = document.getElementById('jamuBenefitTitle');
  var jamuBenefitDesc = document.getElementById('jamuBenefitDesc');
  var jamuBtns = Array.prototype.slice.call(document.querySelectorAll('[data-jamu-idx]'));

  function selectJamu(idx) {
    activeJamuIdx = idx;
    var item = JAMU_VARIANTS[idx];
    if (!item) return;
    if (jamuImg) {
      jamuImg.src = item.src;
      jamuImg.alt = item.title;
    }
    if (jamuBenefitTitle) jamuBenefitTitle.textContent = item.title;
    if (jamuBenefitDesc) jamuBenefitDesc.textContent = item.benefits;
    jamuBtns.forEach(function (b, i) {
      var active = i === idx;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  jamuBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      selectJamu(parseInt(b.getAttribute('data-jamu-idx'), 10));
    });
  });

  var leleImg = document.getElementById('leleMainImg');
  var leleNote = document.getElementById('lelePhotoNote');
  var leleBtns = Array.prototype.slice.call(document.querySelectorAll('[data-lele-idx]'));

  function selectLele(idx) {
    activeLeleIdx = idx;
    var item = LELE_PHOTOS[idx];
    if (!item) return;
    if (leleImg) {
      leleImg.src = item.src;
      leleImg.alt = item.title;
    }
    if (leleNote) leleNote.textContent = item.note;
    leleBtns.forEach(function (b, i) {
      var active = i === idx;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  leleBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      selectLele(parseInt(b.getAttribute('data-lele-idx'), 10));
    });
  });

  /* Accessible Fullscreen Lightbox */
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbTitle = document.getElementById('lbTitle');
  var lbCounter = document.getElementById('lbCounter');
  var lbCaption = document.getElementById('lbCaption');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var lbItems = [];
  var lbIndex = 0;
  var lbReturnFocus = null;

  function renderLightbox() {
    if (!lbItems.length) return;
    var item = lbItems[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbCounter.textContent = (lbIndex + 1) + ' / ' + lbItems.length;
    lbCaption.textContent = item.caption || '';
    var showNav = lbItems.length > 1;
    lbPrev.style.visibility = showNav ? 'visible' : 'hidden';
    lbNext.style.visibility = showNav ? 'visible' : 'hidden';
  }

  function openLightbox(items, startIdx, triggerEl) {
    lbItems = items;
    lbIndex = startIdx || 0;
    lbReturnFocus = triggerEl || document.activeElement;
    renderLightbox();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lbReturnFocus && lbReturnFocus.focus) {
      lbReturnFocus.focus();
    }
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function () {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    renderLightbox();
  });
  if (lbNext) lbNext.addEventListener('click', function () {
    lbIndex = (lbIndex + 1) % lbItems.length;
    renderLightbox();
  });

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.classList.contains('lightbox__img-wrap')) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      closeDrawer();
    }
    if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowRight' && lbItems.length > 1) {
        lbIndex = (lbIndex + 1) % lbItems.length;
        renderLightbox();
      } else if (e.key === 'ArrowLeft' && lbItems.length > 1) {
        lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
        renderLightbox();
      }
    }
  });

  var jamuStage = document.getElementById('jamuStage');
  if (jamuStage) {
    var openJamuLb = function () {
      openLightbox(JAMU_VARIANTS.map(function (v) {
        return { src: v.src, title: v.title, caption: v.benefits };
      }), activeJamuIdx, jamuStage);
    };
    jamuStage.addEventListener('click', openJamuLb);
    jamuStage.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openJamuLb(); }
    });
  }

  var leleStage = document.getElementById('leleStage');
  if (leleStage) {
    var openLeleLb = function () {
      openLightbox(LELE_PHOTOS.map(function (v) {
        return { src: v.src, title: v.title, caption: v.note };
      }), activeLeleIdx, leleStage);
    };
    leleStage.addEventListener('click', openLeleLb);
    leleStage.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLeleLb(); }
    });
  }

  var sotkZoomTriggers = Array.prototype.slice.call(document.querySelectorAll('[data-open-sotk]'));
  sotkZoomTriggers.forEach(function (el) {
    el.addEventListener('click', function () {
      openLightbox([{
        src: 'image/perangkat desa/struktur organisasi.png',
        title: 'Bagan Struktur Organisasi dan Tata Kerja (SOTK) Desa Pasekan',
        caption: 'Susunan resmi Pemerintah Desa Pasekan dan Badan Permusyawaratan Desa (BPD).'
      }], 0, el);
    });
  });

  /* ------------------------------------------------------------------------
     9. Interactive 5-Tab Civic Data Explorer (Demografi Peak)
     ---------------------------------------------------------------------- */
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll('.tab-btn'));
  var tabPanels = Array.prototype.slice.call(document.querySelectorAll('.explorer-panel'));

  function activateTab(btn) {
    var targetId = btn.getAttribute('aria-controls');
    tabBtns.forEach(function (b) {
      var selected = b === btn;
      b.setAttribute('aria-selected', String(selected));
      b.setAttribute('tabindex', selected ? '0' : '-1');
    });
    tabPanels.forEach(function (panel) {
      var active = panel.id === targetId;
      panel.classList.toggle('is-active', active);
      if (active && !prefersReduced) {
        var bars = panel.querySelectorAll('.bar-fill');
        bars.forEach(function (bar) {
          bar.style.transform = 'scaleX(0)';
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              bar.style.transform = 'scaleX(1)';
            });
          });
        });
      }
    });
  }

  tabBtns.forEach(function (btn, idx) {
    btn.addEventListener('click', function () { activateTab(btn); });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        var next = tabBtns[(idx + 1) % tabBtns.length];
        activateTab(next);
        next.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        var prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
        activateTab(prev);
        prev.focus();
      }
    });
  });
})();
