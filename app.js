const WHATSAPP_NUMBER = '917579264714';
const FOUNDER_NAME = 'Sanoj Rana';
const STORAGE_CHECKLIST_KEY = 'hsh_gear_checklist_v1';

const FALLBACK_DESTINATIONS_60 = Array.isArray(window.HSH_DESTINATIONS_60)
    ? window.HSH_DESTINATIONS_60
    : [];

function normalizeDestination(raw, index) {
    const safeRaw = raw && typeof raw === 'object' ? raw : {};
    const isUk = String(safeRaw.region || safeRaw.state || '').toLowerCase().includes('uttarakhand');
    const region = safeRaw.region || (isUk ? 'uttarakhand' : 'himachal');
    const regionLabel = safeRaw.regionLabel || safeRaw.state || (region === 'uttarakhand' ? 'Uttarakhand' : 'Himachal Pradesh');
    const name = safeRaw.name || `Destination ${index + 1}`;
    const id = safeRaw.id || `${region === 'uttarakhand' ? 'uk' : 'hp'}-${String(index + 1).padStart(2, '0')}`;
    const image = safeRaw.image || `${index + 1}.jpg`;
    const season = safeRaw.season || 'Spring';
    const altitude = safeRaw.altitude || '9,500 ft';
    const duration = safeRaw.duration || '5 Days';
    const price = safeRaw.price || '₹6,499';
    const tagline = safeRaw.tagline || safeRaw.highlights || `Guided ${regionLabel} mountain route with reporting from Dehradun Railway Station.`;
    const highlights = safeRaw.highlights || tagline;
    const baseCamp = safeRaw.baseCamp || (safeRaw.route ? String(safeRaw.route).split('→')[1]?.trim() || regionLabel : regionLabel);
    const days = Array.isArray(safeRaw.days) && safeRaw.days.length
        ? safeRaw.days
        : [
            {
                day: 'Day 1',
                title: `Dehradun Reporting & Drive Toward ${baseCamp}`,
                desc: `Report at Dehradun Railway Station at 6:30 AM and travel along the mountain highway (${safeRaw.route || name}).`
            },
            {
                day: 'Day 2',
                title: `Acclimatization & Trail Progress for ${name}`,
                desc: `Steady altitude gain, SpO2 check, camp/stay setup, and warm Pahadi meals.`
            },
            {
                day: 'Final Day',
                title: `Return to Dehradun Railway Station`,
                desc: `Complete the ${name} route and head back toward Dehradun.`
            }
        ];

    return {
        ...safeRaw,
        id,
        name,
        image,
        region,
        regionLabel,
        category: safeRaw.category || 'Trek',
        season,
        altitude,
        duration,
        price,
        tagline,
        highlights,
        baseCamp,
        days
    };
}

const RAW_DESTINATIONS = (typeof window.DESTINATIONS !== 'undefined' && Array.isArray(window.DESTINATIONS) && window.DESTINATIONS.length)
    ? window.DESTINATIONS
    : FALLBACK_DESTINATIONS_60;

const DESTINATIONS = RAW_DESTINATIONS.map(normalizeDestination);

const FIXED_BATCHES = (typeof window.FIXED_BATCHES !== 'undefined' && Array.isArray(window.FIXED_BATCHES) && window.FIXED_BATCHES.length)
    ? window.FIXED_BATCHES
    : [
        {
            title: 'Kedarkantha',
            meta: '6 Days • 12,500 ft',
            region: 'Uttarakhand • Winter',
            status: 'Seats Filling Fast',
            dates: 'Every Saturday (Dec – Feb)',
            pickup: 'Dehradun Railway Station • 6:30 AM',
            price: '₹6,499'
        },
        {
            title: 'Brahmatal',
            meta: '6 Days • 12,250 ft',
            region: 'Uttarakhand • Winter',
            status: 'Open for Booking',
            dates: '10th, 20th & 30th of Month',
            pickup: 'Dehradun Railway Station • 6:30 AM',
            price: '₹6,999'
        },
        {
            title: 'Chopta – Chandrashila – Tungnath',
            meta: '5 Days • 13,100 ft',
            region: 'Uttarakhand • Winter',
            status: 'Open for Booking',
            dates: 'Every Friday (Dec – Feb)',
            pickup: 'Dehradun Railway Station • 6:30 AM',
            price: '₹5,999'
        }
    ];

const GEAR_CHECKLIST = (typeof window.GEAR_CHECKLIST !== 'undefined' && Array.isArray(window.GEAR_CHECKLIST) && window.GEAR_CHECKLIST.length)
    ? window.GEAR_CHECKLIST
    : [
        { id: 'shoes', label: 'High-Ankle Trekking Shoes', note: 'Good grip sole, broken in before departure' },
        { id: 'layers', label: 'Thermal Base + Fleece + Down/Puffer Jacket', note: 'Layering system for cold mornings & camps' },
        { id: 'rain', label: 'Poncho / Waterproof Shell', note: 'Protection against rain, wind, or snow' },
        { id: 'socks', label: '3–4 Pairs Trekking Socks + Wool Pairs', note: 'Keep extra dry pair inside waterproof pouch' },
        { id: 'bag', label: '40–50L Daypack / Rucksack + Rain Cover', note: 'Comfortable shoulder & hip straps' },
        { id: 'water', label: '2 Reusable Water Bottles / Hydration', note: 'Stay hydrated on every ascent' },
        { id: 'headlamp', label: 'LED Headlamp / Torch + Extra Cells', note: 'Essential for camp & early summit starts' },
        { id: 'id-meds', label: 'Original Govt ID + Personal Meds', note: 'Required for permits & personal health' }
    ];

const FAQS = (typeof window.FAQS !== 'undefined' && Array.isArray(window.FAQS) && window.FAQS.length)
    ? window.FAQS
    : [
        {
            cat: 'booking-pickup',
            q: 'Where and at what time is the reporting and pickup?',
            a: 'Reporting and pickup take place at Dehradun Railway Station at 6:30 AM before departing toward the mountain route.'
        },
        {
            cat: 'safety-weather',
            q: 'What safety checks and gear are maintained on batches?',
            a: 'Batches follow twice-daily SpO2 monitoring, emergency oxygen support, local leadership, and Green Trails zero-waste practices. Mountain routes adapt to weather and forest permits.'
        },
        {
            cat: 'gear-fitness',
            q: 'What fitness level is needed for high-altitude routes?',
            a: 'Basic cardiovascular stamina and regular walking/jogging conditioning help you enjoy the trail comfortably, especially on passes and summits above 11,500 ft.'
        },
        {
            cat: 'payments-policies',
            q: 'How do bookings, cancellations, and refunds work?',
            a: 'You can inquire or book directly via WhatsApp (+91 7579264714) or email (himalayansnowhorizon2026@gmail.com). Cancellation, rescheduling, and permit/weather terms are shared transparently before confirmation.'
        }
    ];

const POLICIES = (typeof window.POLICIES !== 'undefined' && window.POLICIES)
    ? window.POLICIES
    : {
        terms: {
            title: 'Terms & Conditions',
            blocks: [
                'Himalayan Snow Horizon expeditions operate across Uttarakhand and Himachal Pradesh with reporting at Dehradun Railway Station at 6:30 AM.',
                'Route schedules, campsites, and summit/pass attempts are subject to local weather, road conditions, and forest or administrative permits.'
            ]
        },
        privacy: {
            title: 'Privacy Policy',
            blocks: [
                'Details shared via callback forms or WhatsApp enquiries are used only to assist you with itineraries, batch schedules, and booking coordination.',
                'We do not sell your personal contact details to third-party advertisers.'
            ]
        },
        cancellation: {
            title: 'Cancellation & Refund Policy',
            blocks: [
                'If a trekker requests cancellation or batch transfer, applicable terms depend on how far in advance the request is raised and non-refundable permit or local bookings already made.',
                'In cases of severe weather, natural disruptions, or official closures, route adjustments or rescheduling options are coordinated directly with Sanoj Rana on +91 7579264714.'
            ]
        }
    };

let currentRegion = 'all';
let currentSeason = 'All Seasons';
let currentSearch = '';
let currentFaqCat = 'all';
let activeCallbackTrekName = '';

function buildWaUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function getFilteredDestinations() {
    return DESTINATIONS.filter((d) => {
        const matchesRegion = currentRegion === 'all' || d.region === currentRegion;
        const matchesSeason = currentSeason === 'All Seasons' || d.season === currentSeason;
        const q = currentSearch.trim().toLowerCase();
        const matchesSearch = !q ||
            d.name.toLowerCase().includes(q) ||
            d.regionLabel.toLowerCase().includes(q) ||
            d.season.toLowerCase().includes(q) ||
            d.baseCamp.toLowerCase().includes(q) ||
            d.tagline.toLowerCase().includes(q);
        return matchesRegion && matchesSeason && matchesSearch;
    });
}

function renderDestinationsCarousel() {
    const track = document.getElementById('destinations-carousel');
    const counter = document.getElementById('result-counter');
    const noResults = document.getElementById('no-results-box');
    if (!track) return;

    const list = getFilteredDestinations();
    if (counter) {
        counter.textContent = `Showing ${list.length} of ${DESTINATIONS.length}`;
    }

    if (!list.length) {
        track.innerHTML = '';
        if (noResults) noResults.classList.remove('hidden');
        updateCarouselControls();
        return;
    }

    if (noResults) noResults.classList.add('hidden');

    track.innerHTML = list.map((d) => {
        const waMsg = `Hello ${FOUNDER_NAME}, I would like to book the ${d.name} (${d.regionLabel}, ${d.duration}, ${d.altitude}) trek starting from ${d.price} with Himalayan Snow Horizon.`;
        return `
            <article class="snap-start shrink-0 w-[84vw] sm:w-[370px] md:w-[390px] bg-[#111113] text-white rounded-[28px] overflow-hidden apple-border-dark flex flex-col justify-between shadow-lg transition-transform duration-300 hover:-translate-y-1">
                <div>
                    <div class="relative h-52 sm:h-56 w-full overflow-hidden bg-[#18181B]">
                        <img src="${escapeHtml(d.image)}"
                             alt="${escapeHtml(d.name)} — ${escapeHtml(d.regionLabel)}"
                             loading="lazy"
                             onerror="this.src='https://placehold.co/800x500/18181B/FFFFFF?text=${encodeURIComponent(d.name)}'"
                             class="w-full h-full object-cover transition-transform duration-700 hover:scale-105">
                        <div class="absolute inset-0 bg-gradient-to-t from-[#111113] via-black/20 to-transparent"></div>
                        <span class="top-4 left-4 inline-flex items-center gap-1.5 bg-black/75 backdrop-blur-md text-white text-xs font-semibold px-3.5 py-1.5 rounded-full border border-white/15 absolute">
                            ${escapeHtml(d.duration)} • ${escapeHtml(d.altitude)}
                        </span>
                    </div>

                    <div class="p-6 pb-4">
                        <div class="flex items-center justify-between gap-2 mb-2">
                            <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2997FF]">
                                ${escapeHtml(d.regionLabel)}
                            </span>
                            <span class="text-xs font-medium text-[#D1D1D6] bg-white/[0.08] border border-white/15 px-3 py-0.5 rounded-full">
                                ${escapeHtml(d.season)}
                            </span>
                        </div>

                        <h3 class="text-2xl font-bold tracking-appleHeading text-white mb-2">
                            ${escapeHtml(d.name)}
                        </h3>

                        <p class="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed mb-4">
                            ${escapeHtml(d.tagline)}
                        </p>

                        <div class="flex items-center justify-between gap-2 pt-1">
                            <span class="inline-flex items-center gap-1.5 text-xs font-medium text-[#D1D1D6] bg-[#1B1B1F] border border-white/10 px-3 py-1.5 rounded-full">
                                <i class="fa-solid fa-mountain text-[#2997FF] text-[11px]"></i>
                                ${escapeHtml(d.baseCamp)} • ${escapeHtml(d.altitude)}
                            </span>
                            <button type="button"
                                    onclick="openItinerary('${escapeHtml(d.id)}')"
                                    class="text-xs sm:text-sm font-semibold text-[#2997FF] hover:underline inline-flex items-center gap-1">
                                <span>View Itinerary</span>
                                <span>›</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div class="px-6 pb-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div>
                        <span class="text-[11px] text-[#86868B] block">Starting From</span>
                        <span class="text-lg sm:text-xl font-bold text-white">${escapeHtml(d.price)}</span>
                    </div>
                    <a href="${buildWaUrl(waMsg)}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="bg-[#2997FF] hover:bg-[#0077ED] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition inline-flex items-center gap-1.5 shrink-0">
                        <i class="fa-brands fa-whatsapp text-sm"></i>
                        <span>Book on WhatsApp</span>
                    </a>
                </div>
            </article>
        `;
    }).join('');

    track.scrollLeft = 0;
    updateCarouselControls();
}

function updateCarouselControls() {
    const track = document.getElementById('destinations-carousel');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const progress = document.getElementById('carousel-progress');
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const currentScroll = track.scrollLeft;

    if (prevBtn) prevBtn.disabled = currentScroll <= 4;
    if (nextBtn) nextBtn.disabled = maxScroll <= 4 || currentScroll >= maxScroll - 4;

    if (progress) {
        if (maxScroll <= 0) {
            progress.style.width = '100%';
        } else {
            const pct = Math.min(100, Math.max(12, Math.round((currentScroll / maxScroll) * 100)));
            progress.style.width = `${pct}%`;
        }
    }
}

function initCarouselControls() {
    const track = document.getElementById('destinations-carousel');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    if (!track) return;

    const step = () => Math.max(300, Math.round(track.clientWidth * 0.78));

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -step(), behavior: 'smooth' });
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: step(), behavior: 'smooth' });
        });
    }
    track.addEventListener('scroll', updateCarouselControls, { passive: true });
    window.addEventListener('resize', updateCarouselControls);
}

function initDestinationFilters() {
    const regionBtns = document.querySelectorAll('.region-pill');
    const seasonBtns = document.querySelectorAll('.season-pill');
    const searchInput = document.getElementById('trek-search');
    const clearBtn = document.getElementById('clear-search');

    regionBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            currentRegion = btn.dataset.region || 'all';
            regionBtns.forEach((b) => {
                b.classList.remove('active', 'bg-white', 'text-[#1D1D1F]', 'shadow-sm', 'font-semibold');
                b.classList.add('text-[#6E6E73]', 'font-medium');
            });
            btn.classList.add('active', 'bg-white', 'text-[#1D1D1F]', 'shadow-sm', 'font-semibold');
            btn.classList.remove('text-[#6E6E73]', 'font-medium');
            renderDestinationsCarousel();
        });
    });

    seasonBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            currentSeason = btn.dataset.season || 'All Seasons';
            seasonBtns.forEach((b) => {
                b.classList.remove('active', 'bg-[#1D1D1F]', 'text-white', 'font-semibold');
                b.classList.add('bg-white', 'text-[#1D1D1F]', 'apple-border-light', 'font-medium');
            });
            btn.classList.add('active', 'bg-[#1D1D1F]', 'text-white', 'font-semibold');
            btn.classList.remove('bg-white', 'text-[#1D1D1F]', 'apple-border-light', 'font-medium');
            renderDestinationsCarousel();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            currentSearch = searchInput.value;
            if (clearBtn) clearBtn.classList.toggle('hidden', !currentSearch.trim());
            renderDestinationsCarousel();
        });
    }

    if (clearBtn && searchInput) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            currentSearch = '';
            clearBtn.classList.add('hidden');
            renderDestinationsCarousel();
        });
    }
}

function resetAllFilters() {
    currentRegion = 'all';
    currentSeason = 'All Seasons';
    currentSearch = '';

    const searchInput = document.getElementById('trek-search');
    const clearBtn = document.getElementById('clear-search');
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');

    document.querySelectorAll('.region-pill').forEach((b) => {
        const isAll = b.dataset.region === 'all';
        b.classList.toggle('active', isAll);
        b.classList.toggle('bg-white', isAll);
        b.classList.toggle('text-[#1D1D1F]', isAll);
        b.classList.toggle('shadow-sm', isAll);
        b.classList.toggle('font-semibold', isAll);
        b.classList.toggle('text-[#6E6E73]', !isAll);
        b.classList.toggle('font-medium', !isAll);
    });

    document.querySelectorAll('.season-pill').forEach((b) => {
        const isAll = b.dataset.season === 'All Seasons';
        b.classList.toggle('active', isAll);
        b.classList.toggle('bg-[#1D1D1F]', isAll);
        b.classList.toggle('text-white', isAll);
        b.classList.toggle('font-semibold', isAll);
        b.classList.toggle('bg-white', !isAll);
        b.classList.toggle('text-[#1D1D1F]', !isAll);
        b.classList.toggle('apple-border-light', !isAll);
        b.classList.toggle('font-medium', !isAll);
    });

    renderDestinationsCarousel();
}

function jumpToRegion(region) {
    resetAllFilters();
    const targetBtn = document.querySelector(`.region-pill[data-region="${region}"]`);
    if (targetBtn) targetBtn.click();
}

function jumpToSeason(season) {
    resetAllFilters();
    const targetBtn = document.querySelector(`.season-pill[data-season="${season}"]`);
    if (targetBtn) targetBtn.click();
}

function renderFixedBatches() {
    const container = document.getElementById('fixed-batches-list');
    if (!container) return;

    container.innerHTML = FIXED_BATCHES.map((batch) => {
        const statusText = String(batch.status || 'Open for Booking');
        const isUrgent = statusText.toLowerCase().includes('filling');
        const statusClass = isUrgent
            ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
            : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30';

        const waMsg = `Hello ${FOUNDER_NAME}, I would like to inquire about the ${batch.title} (${batch.meta}) batch on dates ${batch.dates} starting from ${batch.price} with reporting at ${batch.pickup}.`;

        return `
            <div class="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:bg-white/[0.02] transition">
                <div class="space-y-2.5">
                    <h3 class="text-xl sm:text-2xl font-bold text-white tracking-appleHeading">
                        ${escapeHtml(batch.title)} <span class="font-semibold text-[#D1D1D6]">(${escapeHtml(batch.meta)})</span>
                    </h3>

                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-xs font-semibold text-[#2997FF] bg-[#2997FF]/15 border border-[#2997FF]/30 px-3 py-1 rounded-full">
                            ${escapeHtml(batch.region)}
                        </span>
                        <span class="text-xs font-semibold border px-3 py-1 rounded-full ${statusClass}">
                            ${escapeHtml(statusText)}
                        </span>
                    </div>

                    <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#A1A1A6] pt-0.5">
                        <span class="inline-flex items-center gap-1.5">
                            <i class="fa-regular fa-calendar text-[#2997FF]"></i>
                            <span>Departure Dates: <strong class="text-white font-semibold">${escapeHtml(batch.dates)}</strong></span>
                        </span>
                        <span class="hidden sm:inline text-white/30">•</span>
                        <span class="inline-flex items-center gap-1.5">
                            <i class="fa-solid fa-train text-[#2997FF]"></i>
                            <span>${escapeHtml(batch.pickup)}</span>
                        </span>
                    </div>
                </div>

                <div class="flex items-center justify-between md:justify-end gap-5 pt-2 md:pt-0 border-t md:border-t-0 border-white/10 shrink-0">
                    <div class="text-left md:text-right">
                        <span class="text-xl sm:text-2xl font-bold text-white block leading-tight">${escapeHtml(batch.price)}</span>
                        <span class="text-xs text-[#86868B] block">starting fare</span>
                    </div>
                    <a href="${buildWaUrl(waMsg)}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="bg-[#2997FF] hover:bg-[#0077ED] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full transition inline-flex items-center gap-2 whitespace-nowrap">
                        <i class="fa-brands fa-whatsapp text-base"></i>
                        <span>Inquire on WhatsApp</span>
                    </a>
                </div>
            </div>
        `;
    }).join('');
}

function getCheckedGearIds() {
    try {
        const raw = localStorage.getItem(STORAGE_CHECKLIST_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
        return [];
    }
}

function saveCheckedGearIds(ids) {
    try {
        localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify(ids));
    } catch (_) {}
}

function renderGearChecklist() {
    const grid = document.getElementById('gear-checklist-grid');
    const progressEl = document.getElementById('checklist-progress');
    if (!grid) return;

    const checkedIds = getCheckedGearIds();
    if (progressEl) {
        progressEl.textContent = `${checkedIds.length} / ${GEAR_CHECKLIST.length} Packed`;
    }

    grid.innerHTML = GEAR_CHECKLIST.map((item) => {
        const isPacked = checkedIds.includes(item.id);
        return `
            <button type="button"
                    data-gear-id="${escapeHtml(item.id)}"
                    class="gear-item-btn w-full text-left rounded-2xl p-4 transition flex items-start gap-3 border ${
                        isPacked
                            ? 'bg-emerald-50 border-emerald-400 text-[#1D1D1F]'
                            : 'bg-[#F9F9FB] hover:bg-[#F0F0F4] border-black/10 text-[#1D1D1F]'
                    }">
                <span class="w-5 h-5 rounded-md mt-0.5 flex items-center justify-center shrink-0 border ${
                    isPacked
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white border-black/25 text-transparent'
                }">
                    <i class="fa-solid fa-check text-[11px]"></i>
                </span>
                <span class="min-w-0">
                    <span class="block text-xs sm:text-sm font-semibold ${isPacked ? 'line-through text-[#6E6E73]' : 'text-[#1D1D1F]'}">
                        ${escapeHtml(item.label)}
                    </span>
                    <span class="block text-[11px] text-[#6E6E73] mt-0.5">${escapeHtml(item.note)}</span>
                </span>
            </button>
        `;
    }).join('');

    grid.querySelectorAll('.gear-item-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.gearId;
            let current = getCheckedGearIds();
            if (current.includes(id)) {
                current = current.filter((x) => x !== id);
            } else {
                current.push(id);
            }
            saveCheckedGearIds(current);
            renderGearChecklist();
        });
    });
}

function initGearChecklistReset() {
    const resetBtn = document.getElementById('reset-checklist-btn');
    if (!resetBtn) return;
    resetBtn.addEventListener('click', () => {
        saveCheckedGearIds([]);
        renderGearChecklist();
    });
}

function populateCallbackTrekSelect() {
    const select = document.getElementById('cb-trek');
    if (!select) return;

    select.innerHTML = DESTINATIONS.map((d) =>
        `<option value="${escapeHtml(d.name)}">${escapeHtml(d.name)} (${escapeHtml(d.regionLabel)} • ${escapeHtml(d.duration)} • ${escapeHtml(d.price)})</option>`
    ).join('');
}

function initCallbackForm() {
    const form = document.getElementById('callback-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cb-name')?.value.trim() || '';
        const phone = document.getElementById('cb-phone')?.value.trim() || '';
        const trek = document.getElementById('cb-trek')?.value || 'Kedarkantha';
        const month = document.getElementById('cb-month')?.value || 'Flexible / Custom Dates';
        const trekkers = document.getElementById('cb-trekkers')?.value || '1';
        const notes = document.getElementById('cb-notes')?.value.trim() || '';

        if (!name || !phone) return;

        const message = [
            `Hello ${FOUNDER_NAME}, I would like to request a callback and itinerary details for Himalayan Snow Horizon.`,
            `Name: ${name}`,
            `Phone/WhatsApp: ${phone}`,
            `Trek: ${trek}`,
            `Preferred Window: ${month}`,
            `Trekkers: ${trekkers}`,
            `Reporting Hub: Dehradun Railway Station (6:30 AM)`,
            notes ? `Notes: ${notes}` : null
        ].filter(Boolean).join('\n');

        window.open(buildWaUrl(message), '_blank', 'noopener,noreferrer');
    });
}

function renderFaqs() {
    const container = document.getElementById('faq-container');
    if (!container) return;

    const list = currentFaqCat === 'all'
        ? FAQS
        : FAQS.filter((item) => item.cat === currentFaqCat);

    container.innerHTML = list.map((item, idx) => `
        <div class="faq-card bg-[#111113] apple-border-dark rounded-2xl overflow-hidden">
            <button type="button"
                    aria-expanded="false"
                    class="faq-trigger w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition">
                <span class="text-sm sm:text-base font-semibold text-white">
                    ${escapeHtml(item.q)}
                </span>
                <i class="fa-solid fa-chevron-down text-xs text-[#2997FF] transition-transform duration-200 faq-chevron shrink-0"></i>
            </button>
            <div class="faq-panel hidden px-5 sm:px-6 pb-5 text-xs sm:text-sm text-[#A1A1A6] leading-relaxed border-t border-white/10 pt-3.5" data-faq-index="${idx}">
                ${escapeHtml(item.a)}
            </div>
        </div>
    `).join('');

    container.querySelectorAll('.faq-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.faq-card');
            const panel = card?.querySelector('.faq-panel');
            const chevron = btn.querySelector('.faq-chevron');
            if (!panel) return;

            const isOpen = !panel.classList.contains('hidden');
            panel.classList.toggle('hidden', isOpen);
            btn.setAttribute('aria-expanded', String(!isOpen));
            if (chevron) chevron.classList.toggle('rotate-180', !isOpen);
        });
    });
}

function initFaqTabs() {
    const tabs = document.querySelectorAll('.faq-tab');
    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            currentFaqCat = tab.dataset.faqcat || 'all';
            tabs.forEach((t) => {
                t.classList.remove('active', 'bg-[#2997FF]', 'text-white', 'font-semibold');
                t.classList.add('text-[#A1A1A6]', 'font-medium');
            });
            tab.classList.add('active', 'bg-[#2997FF]', 'text-white', 'font-semibold');
            tab.classList.remove('text-[#A1A1A6]', 'font-medium');
            renderFaqs();
        });
    });
}

function openItinerary(id) {
    const d = DESTINATIONS.find((item) => item.id === id) || DESTINATIONS[0];
    const modal = document.getElementById('itinerary-modal');
    if (!d || !modal) return;

    activeCallbackTrekName = d.name;

    document.getElementById('modal-tag').textContent = `${d.regionLabel.toUpperCase()} • ${d.season.toUpperCase()}`;
    document.getElementById('modal-title').textContent = d.name;
    document.getElementById('modal-duration-box').textContent = d.duration;
    document.getElementById('modal-altitude-box').textContent = `${d.altitude} • ${d.season}`;
    document.getElementById('modal-price').textContent = d.price;
    document.getElementById('modal-route-highlight').textContent = `Base Camp: ${d.baseCamp} • ${d.tagline}`;
    document.getElementById('modal-highlights').textContent = d.highlights;
    document.getElementById('modal-scope').textContent = 'Includes local trail leadership, camp/lodge stays as per route, hot Pahadi meals on trail, applicable forest/route permits, and shared high-altitude camp gear. Excludes transit to/from Dehradun, personal shoes/apparel, and personal medical costs.';
    document.getElementById('modal-advisory').textContent = 'Group reporting at Dehradun Railway Station at 6:30 AM. Regular SpO2 checks, emergency oxygen support, and basic pre-trek stamina preparation recommended.';

    const daysEl = document.getElementById('modal-days');
    if (daysEl) {
        daysEl.innerHTML = d.days.map((step) => `
            <div class="relative">
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#2997FF] block">${escapeHtml(step.day)}</span>
                <h5 class="text-sm font-bold text-white mt-0.5">${escapeHtml(step.title)}</h5>
                <p class="text-xs text-[#A1A1A6] leading-relaxed mt-0.5">${escapeHtml(step.desc)}</p>
            </div>
        `).join('');
    }

    const waBtn = document.getElementById('modal-wa-btn');
    if (waBtn) {
        const msg = `Hello ${FOUNDER_NAME}, I would like to book ${d.name} (${d.regionLabel}, ${d.duration}, ${d.altitude}) starting from ${d.price} with reporting at Dehradun Railway Station (6:30 AM).`;
        waBtn.href = buildWaUrl(msg);
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeItineraryModal() {
    const modal = document.getElementById('itinerary-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

function openPolicyModal(key) {
    const policy = POLICIES[key];
    const modal = document.getElementById('policy-modal');
    if (!policy || !modal) return;

    document.getElementById('policy-title').textContent = policy.title;
    document.getElementById('policy-body').innerHTML = policy.blocks
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join('');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closePolicyModal() {
    const modal = document.getElementById('policy-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

function initModals() {
    const closeItinBtn = document.getElementById('close-itinerary-modal');
    const itinModal = document.getElementById('itinerary-modal');
    const callbackBtn = document.getElementById('modal-callback-btn');

    if (closeItinBtn) closeItinBtn.addEventListener('click', closeItineraryModal);
    if (itinModal) {
        itinModal.addEventListener('click', (e) => {
            if (e.target === itinModal) closeItineraryModal();
        });
    }

    if (callbackBtn) {
        callbackBtn.addEventListener('click', () => {
            closeItineraryModal();
            const trekSelect = document.getElementById('cb-trek');
            if (trekSelect && activeCallbackTrekName) {
                trekSelect.value = activeCallbackTrekName;
            }
            const section = document.getElementById('callback-section');
            if (section) section.scrollIntoView({ behavior: 'smooth' });
        });
    }

    const closePolBtn = document.getElementById('close-policy-modal');
    const polModal = document.getElementById('policy-modal');
    if (closePolBtn) closePolBtn.addEventListener('click', closePolicyModal);
    if (polModal) {
        polModal.addEventListener('click', (e) => {
            if (e.target === polModal) closePolicyModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeItineraryModal();
            closePolicyModal();
        }
    });
}

function initMobileDrawer() {
    const toggle = document.getElementById('mobile-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
        drawer.classList.toggle('hidden');
    });

    drawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            drawer.classList.add('hidden');
        });
    });
}

function initRevealAnimations() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
}

function initHeroParallax() {
    const bg = document.getElementById('hero-parallax-bg');
    if (!bg) return;

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
            bg.style.transform = `translate3d(0, ${Math.round(y * 0.18)}px, 0) scale(1.05)`;
        }
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
    renderDestinationsCarousel();
    initCarouselControls();
    initDestinationFilters();
    renderFixedBatches();
    renderGearChecklist();
    initGearChecklistReset();
    populateCallbackTrekSelect();
    initCallbackForm();
    renderFaqs();
    initFaqTabs();
    initModals();
    initMobileDrawer();
    initRevealAnimations();
    initHeroParallax();
});
