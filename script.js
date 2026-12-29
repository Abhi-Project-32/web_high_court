/* ==========================================================================
   LEGAL POINT ASSOCIATES — Interactive Logic
   High Court of Judicature at Allahabad, Lucknow Bench
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Structured Data — Practice Areas, Districts & Reported Matters
     ------------------------------------------------------------------------ */
  const PRACTICE_AREAS = {
    constitutional: {
      cat: 'Constitutional & Public',
      title: 'Constitutional Writs (Art. 226 & 227)',
      summary:
        'Representation before Division and Single Benches in writ petitions challenging arbitrary executive action, municipal demolitions, statutory notifications, and fundamental rights violations.',
      forums: 'Allahabad High Court (Lucknow Bench) — Writ-C, Writ-A, PIL & Misc. Bench',
      remedies: [
        'Certiorari, Mandamus, Prohibition, Quo Warranto & Habeas Corpus petitions',
        'Urgent interim stay against demolition, recovery citations, and blacklisting',
        'Public Interest Litigation (PIL) on civic, environmental, and governance issues',
        'Supervisory petitions under Article 227 against lower court/tribunal orders'
      ],
      documents: [
        'Impugned order, notice, or recovery citation (certified/typed copy)',
        'Complete representation letters sent earlier with postal receipts',
        'Chronology of events and supporting government notifications/GOs',
        'Identity proof and notarised affidavit particulars of the petitioner'
      ]
    },
    criminal: {
      cat: 'Criminal & Bail',
      title: 'Criminal Appeals & Urgent Bail',
      summary:
        'Dedicated defence and complainant representation across urgent bail applications, anticipatory bail, quashing of FIRs under Section 528 BNSS (formerly 482 CrPC), and criminal appeals.',
      forums: 'Lucknow Bench — Bail, Anticipatory Bail, Criminal Appeal & Govt. Appeal Benches',
      remedies: [
        'Regular & Anticipatory Bail applications including urgent out-of-turn mentions',
        'Quashing of FIRs, charge-sheets, and summoning orders under Sec. 528 BNSS',
        'Criminal Appeals against conviction and suspension of sentence petitions',
        'Criminal Revisions, NDPS, PMLA, and Economic Offences defence'
      ],
      documents: [
        'Copy of FIR, GD entry, charge-sheet, or summoning order',
        'Lower Court / Sessions Court bail rejection order (free or certified copy)',
        'Medical reports, alibi proof, or CCTV/electronic correspondence if relevant',
        'Details of criminal history, if any, and surety particulars'
      ]
    },
    service: {
      cat: 'Constitutional & Public',
      title: 'Service, Pension & Administrative Law',
      summary:
        'Advising State Government employees, teachers, police personnel, university faculty, and PSU officers on seniority, disciplinary inquiries, suspension, transfer, and retiral dues.',
      forums: 'High Court Lucknow Bench (Writ-A), CAT Lucknow Bench & UP State Public Services Tribunal',
      remedies: [
        'Challenges to suspension, termination, dismissal, and disproportionate penalties',
        'Compassionate appointment, regularisation, and pay-scale parity writs',
        'Delayed pension, gratuity, GPF, and leave encashment recovery petitions',
        'Transfer orders violating statutory rules or departmental policies'
      ],
      documents: [
        'Appointment letter, confirmation order, and service book extracts',
        'Charge-sheet, inquiry report, show-cause notice, and reply submitted',
        'Final punishment or transfer order under challenge',
        'Applicable UP Service Rules / Departmental Government Orders'
      ]
    },
    civil: {
      cat: 'Civil & Commercial',
      title: 'Civil Appeals, Property & Land Law',
      summary:
        'Handling complex land title disputes, first and second appeals, injunction suits, land acquisition compensation enhancement, and revenue board challenges across Avadh.',
      forums: 'Lucknow Bench (FA, SA, FAFO), UP Board of Revenue & Land Acquisition Tribunals',
      remedies: [
        'First Appeals (FA), Second Appeals (SA), and First Appeal From Order (FAFO)',
        'NHAI / State Land Acquisition compensation enhancement proceedings',
        'Mutation, Chakbandi (consolidation), and ceiling matters before Revenue Courts',
        'Partition, specific performance, and ancestral property injunction defence'
      ],
      documents: [
        'Certified copy of Trial Court / Appellate decree and judgment',
        'Registered sale deeds, title chain, Khatauni / Khasra revenue records',
        'Approved site plan, municipal map, and possession proofs',
        'Acquisition notification (Sec. 4/11/19) and award copy where applicable'
      ]
    },
    corporate: {
      cat: 'Civil & Commercial',
      title: 'Corporate, Commercial & IBC Disputes',
      summary:
        'Strategic litigation and advisory for enterprises, directors, MSMEs, and lenders covering contractual disputes, insolvency proceedings, shareholder deadlocks, and commercial writs.',
      forums: 'Commercial Court Lucknow, High Court Commercial Division, NCLT & DRT Lucknow',
      remedies: [
        'Commercial suits, summary recovery actions, and urgent injunction reliefs',
        'IBC Section 7 & 9 representation before NCLT and appeals before NCLAT',
        'SARFAESI & DRT challenges against auction notices and NPA classification',
        'Shareholder oppression/mismanagement disputes and MSME Samadhaan claims'
      ],
      documents: [
        'Executed contracts, MOUs, invoices, ledgers, and board resolutions',
        'Demand notices, Section 13(2)/13(4) SARFAESI notices, or statutory replies',
        'Email/correspondence trail documenting breach or payment defaults',
        'Certificate of incorporation, GST registration, and authorisation letter'
      ]
    },
    family: {
      cat: 'Civil & Commercial',
      title: 'Family, Matrimonial & Guardianship',
      summary:
        'Discreet, sensitive counsel in matrimonial appeals, maintenance disputes, child custody, domestic violence proceedings, and mutual-consent settlements before the Family & High Courts.',
      forums: 'High Court Lucknow Bench (First Appeal — Family) & Family Courts, Lucknow',
      remedies: [
        'High Court appeals against divorce, restitution, and custody decrees',
        'Interim maintenance, alimony, and Section 144 BNSS (125 CrPC) revisions',
        'Transfer petitions consolidating proceedings across UP districts',
        'Mediation-assisted amicable settlements and quashing of matrimonial FIRs'
      ],
      documents: [
        'Marriage certificate, photographs, or relevant registration proof',
        'Copies of pending petitions, Family Court orders, or compromise deeds',
        'Income affidavit / ITRs (where maintenance is in dispute)',
        'Details of minor children’s schooling and residence for custody matters'
      ]
    },
    tax: {
      cat: 'Tribunals',
      title: 'Taxation, GST & Revenue Matters',
      summary:
        'Challenging wrongful GST assessments, ITC reversals, e-way bill seizures, income tax reassessment notices, and UP VAT/Excise demands through writ petitions and appellate forums.',
      forums: 'High Court Tax Bench (Writ-Tax), GST Appellate Authorities & ITAT Lucknow',
      remedies: [
        'Writ petitions against time-barred or jurisdiction-defective SCNs (Sec. 73/74/148)',
        'Release of detained goods/vehicles under Section 129 CGST/UPGST Act',
        'Input Tax Credit (ITC) mismatch disputes and refund claim enforcement',
        'Appeals and rectification before Commissioner (Appeals) and ITAT'
      ],
      documents: [
        'Show-cause notice, detention memo (MOV-06/07), or final assessment order',
        'Filed GST returns (GSTR-1, 2B, 3B), e-way bills, and tax invoices',
        'Reconciliation statements and earlier reply acknowledgements',
        'Registration details and electronic credit/cash ledger screenshots'
      ]
    },
    arbitration: {
      cat: 'Tribunals',
      title: 'Arbitration & Government Tenders',
      summary:
        'End-to-end representation for infrastructure contractors, EPC bidders, and PSUs in domestic arbitration, Section 9/11/34/37 applications, and public procurement writ challenges.',
      forums: 'High Court Lucknow Bench (Arbitration & Tender Bench) & Commercial Court',
      remedies: [
        'Appointment of sole arbitrator petitions under Section 11(6) of A&C Act',
        'Interim protective relief under Section 9 (bank guarantee invocation stay)',
        'Challenges to arbitral awards under Section 34 and appeals under Section 37',
        'Writ petitions against arbitrary tender disqualification or blacklisting'
      ],
      documents: [
        'Agreement containing the arbitration clause or Tender/RFP document',
        'Notice invoking arbitration (Sec. 21) and correspondence on defaults',
        'Bank guarantee copy, work orders, RA bills, and measurement books',
        'Technical bid evaluation summary or disqualification communication'
      ]
    }
  };

  const DISTRICTS = [
    {
      name: 'Lucknow',
      distance: '~8 km from Central Lucknow',
      courts: 'District & Sessions Court (Kaiserbagh), CAT, DRT & Commercial Court',
      note: 'Seat of the Lucknow Bench at Vibhuti Khand, Gomti Nagar. Direct filing for civil, criminal, writ, commercial, and administrative matters originating within Lucknow district.',
      filings: 'Art. 226 Writs, Urgent Bails, First Appeals & PILs'
    },
    {
      name: 'Barabanki',
      distance: '~32 km • ~50 min',
      courts: 'District & Sessions Court, Barabanki & Revenue Authorities',
      note: 'Adjoining Avadh district with rapid morning brief coordination. Regular representation in land acquisition, highway compensation, criminal bail, and municipal writ matters.',
      filings: 'Land Acquisition, Criminal Bail & Civil Appeals'
    },
    {
      name: 'Unnao',
      distance: '~68 km • ~1 hr 20 min',
      courts: 'District & Sessions Court, Unnao & Consolidation Courts',
      note: 'All High Court appeals, writs, and criminal bail matters from Unnao fall directly under the Lucknow Bench territorial jurisdiction.',
      filings: 'Chakbandi Writs, Bail & Service Matters'
    },
    {
      name: 'Rae Bareli',
      distance: '~84 km • ~1 hr 40 min',
      courts: 'District & Sessions Court, Rae Bareli & Family Court',
      note: 'Consistent High Court representation for property title disputes, educational institution writs, service seniority, and sessions bail appeals.',
      filings: 'Property Appeals, Service Writs & Family Appeals'
    },
    {
      name: 'Sitapur',
      distance: '~92 km • ~1 hr 50 min',
      courts: 'District & Sessions Court, Sitapur & Sugar/Cooperative Tribunals',
      note: 'Matters arising from Sitapur District Courts and statutory authorities are exclusively adjudicated before the Lucknow Bench.',
      filings: 'Cooperative/Education Writs, Bail & Title Disputes'
    },
    {
      name: 'Hardoi',
      distance: '~112 km • ~2 hr 15 min',
      courts: 'District & Sessions Court, Hardoi & Revenue Courts',
      note: 'Comprehensive representation in criminal revisions, Section 528 BNSS quashing, revenue appeals, and primary teacher service petitions.',
      filings: 'Criminal Quashing, Revenue & Teacher Service Writs'
    },
    {
      name: 'Ayodhya',
      distance: '~134 km • ~2 hr 20 min',
      courts: 'District & Sessions Court, Ayodhya (formerly Faizabad)',
      note: 'High volume of infrastructure land acquisition, urban development authority writs, trust/property appeals, and urgent bail matters.',
      filings: 'Development/Demolition Writs, Compensation & Civil Appeals'
    },
    {
      name: 'Sultanpur',
      distance: '~142 km • ~2 hr 25 min',
      courts: 'District & Sessions Court, Sultanpur & MACT',
      note: 'Full appellate and writ support via the Purvanchal corridor for civil decrees, motor accident appeals, and criminal defence.',
      filings: 'FAFO / MACT Appeals, Criminal Appeals & Bail'
    },
    {
      name: 'Amethi',
      distance: '~136 km • ~2 hr 30 min',
      courts: 'District & Sessions Court, Amethi (Gauriganj)',
      note: 'High Court remedies from Amethi fall under the Lucknow Bench for constitutional writs, service petitions, and bail applications.',
      filings: 'Writ Petitions, Anticipatory Bail & Family Matters'
    },
    {
      name: 'Gonda',
      distance: '~126 km • ~2 hr 30 min',
      courts: 'District & Sessions Court, Gonda & Devipatan Commissionerate',
      note: 'Regular representation in Commissioner-level revenue challenges, panchayat/local body writs, and sessions criminal appeals.',
      filings: 'Revenue Writs, Panchayat Matters & Criminal Bail'
    },
    {
      name: 'Ambedkar Nagar',
      distance: '~190 km • ~3 hr',
      courts: 'District & Sessions Court, Ambedkar Nagar (Akbarpur)',
      note: 'Efficient remote briefing and document verification options for litigants from Akbarpur and surrounding tehsils.',
      filings: 'Service Petitions, Civil Appeals & Writ-C'
    },
    {
      name: 'Bahraich',
      distance: '~132 km • ~2 hr 40 min',
      courts: 'District & Sessions Court, Bahraich & Forest/NDPS Courts',
      note: 'Specialized assistance in forest land disputes, NDPS bail appeals, customs/border matters, and UP Board of Revenue revisions.',
      filings: 'NDPS/Criminal Bail, Forest & Revenue Writs'
    },
    {
      name: 'Balrampur',
      distance: '~168 km • ~3 hr 15 min',
      courts: 'District & Sessions Court, Balrampur',
      note: 'Representation for educational trusts, municipal disputes, agricultural land titles, and urgent bail mentions at Lucknow Bench.',
      filings: 'Trust/Education Writs, Title Appeals & Bail'
    },
    {
      name: 'Shravasti',
      distance: '~172 km • ~3 hr 20 min',
      courts: 'District & Sessions Court, Shravasti (Bhinga)',
      note: 'Digital brief submission enables fast filing before the Lucknow Bench without requiring multiple in-person trips to Lucknow.',
      filings: 'Writ Petitions, Regular Bail & Land Disputes'
    },
    {
      name: 'Lakhimpur Kheri',
      distance: '~145 km • ~2 hr 45 min',
      courts: 'District & Sessions Court, Lakhimpur Kheri',
      note: 'Broad practice covering sugarcane/cooperative dues writs, forest/wildlife proceedings, criminal appeals, and agricultural title suits.',
      filings: 'Cooperative/Tax Writs, Criminal Appeals & Revenue'
    }
  ];

  /* ------------------------------------------------------------------------
     2. Bar Council of India (BCI) Rule 36 Disclaimer Gate
     ------------------------------------------------------------------------ */
  const bciModal = document.getElementById('bciModal');
  const bciAgreeBtn = document.getElementById('bciAgreeBtn');
  const bciDeclineBtn = document.getElementById('bciDeclineBtn');
  const reopenDisclaimerBtn = document.getElementById('reopenDisclaimerBtn');
  const BCI_KEY = 'lpa_bci_acknowledged_v1';

  function openModal(el) {
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal(el) {
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-overlay.open')) {
      document.body.classList.remove('modal-open');
    }
  }

  if (bciModal && !sessionStorage.getItem(BCI_KEY)) {
    openModal(bciModal);
  }

  if (bciAgreeBtn) {
    bciAgreeBtn.addEventListener('click', () => {
      sessionStorage.setItem(BCI_KEY, 'true');
      closeModal(bciModal);
    });
  }

  if (bciDeclineBtn) {
    bciDeclineBtn.addEventListener('click', () => {
      const msg = bciModal.querySelector('.bci-decline-note');
      if (msg) {
        msg.style.display = 'block';
      }
    });
  }

  if (reopenDisclaimerBtn) {
    reopenDisclaimerBtn.addEventListener('click', () => openModal(bciModal));
  }

  /* ------------------------------------------------------------------------
     3. Sticky Header, Active Nav & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (backToTop) backToTop.classList.toggle('show', y > 520);
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function setDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('modal-open', open);
  }

  if (mobileToggle) mobileToggle.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawer(false));
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  // Scroll Spy
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Reveal Animations & Realistic Animated Counters
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  const counterEls = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString('en-IN') + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('en-IN') + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  if (counterEls.length && 'IntersectionObserver' in window) {
    const cObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counterEls.forEach((el) => cObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Practice Area Filter & Detail Modal
     ------------------------------------------------------------------------ */
  const practiceTabs = document.querySelectorAll('#practiceTabs .filter-tab');
  const practiceCards = document.querySelectorAll('#practicesGrid .practice-card');

  practiceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      practiceTabs.forEach((t) => t.classList.toggle('active', t === tab));
      practiceCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? 'flex' : 'none';
      });
    });
  });

  const practiceModal = document.getElementById('practiceModal');
  const practiceModalTitle = document.getElementById('practiceModalTitle');
  const practiceModalCat = document.getElementById('practiceModalCat');
  const practiceModalBody = document.getElementById('practiceModalBody');
  const practiceModalConsult = document.getElementById('practiceModalConsult');
  const practiceModalClose = document.getElementById('practiceModalClose');
  const practiceModalCloseBtn = document.getElementById('practiceModalCloseBtn');
  let activePracticeKey = '';

  practiceCards.forEach((card) => {
    const openCard = () => {
      const key = card.dataset.practice;
      const info = PRACTICE_AREAS[key];
      if (!info || !practiceModal) return;
      activePracticeKey = info.title;
      practiceModalCat.textContent = info.cat;
      practiceModalTitle.textContent = info.title;
      practiceModalBody.innerHTML = `
        <p>${info.summary}</p>
        <h4>Primary Forums</h4>
        <p style="font-weight:600;color:var(--navy-900);margin-bottom:6px;">${info.forums}</p>
        <h4>Key Remedies &amp; Proceedings</h4>
        <ul>${info.remedies.map((item) => `<li>${item}</li>`).join('')}</ul>
        <h4>Recommended Documents for Consultation</h4>
        <ul>${info.documents.map((item) => `<li>${item}</li>`).join('')}</ul>
      `;
      openModal(practiceModal);
    };
    card.addEventListener('click', openCard);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCard();
      }
    });
  });

  if (practiceModalClose) practiceModalClose.addEventListener('click', () => closeModal(practiceModal));
  if (practiceModalCloseBtn) practiceModalCloseBtn.addEventListener('click', () => closeModal(practiceModal));
  if (practiceModal) {
    practiceModal.addEventListener('click', (e) => {
      if (e.target === practiceModal) closeModal(practiceModal);
    });
  }

  if (practiceModalConsult) {
    practiceModalConsult.addEventListener('click', () => {
      closeModal(practiceModal);
      const matterSelect = document.getElementById('matterType');
      if (matterSelect && activePracticeKey) {
        const match = Array.from(matterSelect.options).find((opt) =>
          activePracticeKey.toLowerCase().includes(opt.dataset.match || '___')
        );
        if (match) matterSelect.value = match.value;
      }
      document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     6. Interactive Lucknow Bench 15-District Jurisdiction Explorer
     ------------------------------------------------------------------------ */
  const districtPillsWrap = document.getElementById('districtPills');
  const dName = document.getElementById('districtName');
  const dDist = document.getElementById('districtDistance');
  const dNote = document.getElementById('districtNote');
  const dCourts = document.getElementById('districtCourts');
  const dFilings = document.getElementById('districtFilings');

  function renderDistrict(index) {
    const d = DISTRICTS[index];
    if (!d || !dName) return;
    dName.textContent = `${d.name} District`;
    dDist.textContent = d.distance;
    dNote.textContent = d.note;
    dCourts.textContent = d.courts;
    dFilings.textContent = d.filings;
    document.querySelectorAll('.district-pill').forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });
  }

  if (districtPillsWrap) {
    DISTRICTS.forEach((d, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'district-pill' + (idx === 0 ? ' active' : '');
      btn.textContent = d.name;
      btn.addEventListener('click', () => renderDistrict(idx));
      districtPillsWrap.appendChild(btn);
    });
    renderDistrict(0);
  }

  // Populate district dropdown in consultation form
  const districtSelect = document.getElementById('clientDistrict');
  if (districtSelect) {
    DISTRICTS.forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d.name;
      opt.textContent = `${d.name} (Lucknow Bench Jurisdiction)`;
      districtSelect.appendChild(opt);
    });
    const other = document.createElement('option');
    other.value = 'Other UP / Outside State';
    other.textContent = 'Other UP District / Outside State';
    districtSelect.appendChild(other);
  }

  /* ------------------------------------------------------------------------
     7. Reported Matters Filter
     ------------------------------------------------------------------------ */
  const caseTabs = document.querySelectorAll('#caseTabs .filter-tab');
  const caseCards = document.querySelectorAll('#casesGrid .case-card');

  caseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      caseTabs.forEach((t) => t.classList.toggle('active', t === tab));
      caseCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? 'flex' : 'none';
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const ans = other.querySelector('.faq-answer');
        const q = other.querySelector('.faq-question');
        if (ans) ans.style.maxHeight = null;
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 32 + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Refit the open answer when the screen is rotated or resized
  window.addEventListener('resize', () => {
    const answer = document.querySelector('.faq-item.open .faq-answer');
    if (answer) answer.style.maxHeight = answer.scrollHeight + 32 + 'px';
  });

  /* ------------------------------------------------------------------------
     9. Consultation Request Form — Direct WhatsApp Dispatch
     ------------------------------------------------------------------------ */
  const WHATSAPP_NUMBER = '918114277368';
  const form = document.getElementById('consultationForm');
  const formMsg = document.getElementById('formMessage');

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  if (form && formMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formMsg.className = 'form-message';
      formMsg.textContent = '';

      const name = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const district = document.getElementById('clientDistrict').value || 'Not specified';
      const matter = document.getElementById('matterType').value;
      const mode = document.getElementById('consultMode').value;
      const brief = document.getElementById('caseBrief').value.trim();
      const consent = document.getElementById('formConsent').checked;

      const phoneDigits = phone.replace(/\D/g, '');
      if (name.length < 3) {
        formMsg.classList.add('error');
        formMsg.textContent = 'Please enter your full name (at least 3 characters).';
        return;
      }
      if (phoneDigits.length < 10) {
        formMsg.classList.add('error');
        formMsg.textContent = 'Please enter a valid 10-digit Indian mobile or phone number.';
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formMsg.classList.add('error');
        formMsg.textContent = 'Please enter a valid email address or leave it blank.';
        return;
      }
      if (!matter) {
        formMsg.classList.add('error');
        formMsg.textContent = 'Please select the category of your legal matter.';
        return;
      }
      if (!consent) {
        formMsg.classList.add('error');
        formMsg.textContent = 'Please confirm the voluntary inquiry acknowledgement box before submitting.';
        return;
      }

      const refNum = `LPA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const messageLines = [
        '*New Consultation Request — Legal Point Associates*',
        `Ref No: ${refNum}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        `District: ${district}`,
        `Matter Category: ${matter}`,
        `Preferred Mode: ${mode}`,
        'Fee Package: Consultation Fee + Affidavit Filing (₹3,500)',
        brief ? `Case Summary: ${brief}` : 'Case Summary: (Will share during consultation)',
        '',
        'Sent via Legal Point Associates Website (Block-B, Advocate Hall, High Court, Lucknow).'
      ].filter((line) => line !== null);

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageLines.join('\n'))}`;

      window.open(waUrl, '_blank', 'noopener,noreferrer');

      formMsg.classList.add('success');
      formMsg.innerHTML = `
        <strong>WhatsApp Ready — Reference No. ${refNum}</strong><br>
        Thank you, ${escapeHtml(name)}. Your consultation request regarding <em>${escapeHtml(matter)}</em>
        (${escapeHtml(district)}) has been prepared with the <strong>₹3,500 Consultation + Affidavit Filing</strong> package
        and opened in WhatsApp (<strong>+91 81142 77368</strong>).<br>
        <a class="wa-inline-btn" href="${waUrl}" target="_blank" rel="noopener noreferrer">Open Message in WhatsApp ↗</a>
      `;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     10. Escape Key Close for Modals/Drawer
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (practiceModal && practiceModal.classList.contains('open')) {
        closeModal(practiceModal);
      }
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        setDrawer(false);
      }
    }
  });

  // Dynamic footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
