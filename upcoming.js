window.HSH_UPCOMING_BATCHES = [
    {
        title: "Kedarkantha Winter Batch",
        meta: "6 Days • 12,500 ft",
        region: "Uttarakhand • Winter",
        dates: "Every Saturday (Dec – Feb)",
        pickup: "Dehradun Railway Station • 6:30 AM",
        price: "₹6,499"
    },
    {
        title: "Brahmatal Snow Batch",
        meta: "6 Days • 12,250 ft",
        region: "Uttarakhand • Winter",
        dates: "10th, 20th & 30th",
        pickup: "Dehradun Railway Station • 6:30 AM",
        price: "₹6,999"
    },
    {
        title: "Chopta – Tungnath Batch",
        meta: "5 Days • 13,100 ft",
        region: "Uttarakhand • Winter",
        dates: "Every Friday (Dec – Feb)",
        pickup: "Dehradun Railway Station • 6:30 AM",
        price: "₹5,999"
    }
];

(function renderSmallUpcoming() {
    const listEl = document.getElementById("fixed-batches-list");
    if (!listEl) return;

    listEl.innerHTML = window.HSH_UPCOMING_BATCHES.map((b) => `
        <div class="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
                <h3 class="text-lg font-bold text-white">${b.title} <span class="text-xs font-normal text-[#A1A1A6]">(${b.meta})</span></h3>
                <p class="text-xs text-[#2997FF] mt-1">${b.region} • ${b.dates}</p>
                <p class="text-xs text-[#A1A1A6] mt-0.5">${b.pickup}</p>
            </div>
            <div class="flex items-center gap-4">
                <span class="text-lg font-bold text-white">${b.price}</span>
                <a href="https://wa.me/917579264714?text=${encodeURIComponent("Hello Sanoj Rana, I want details for " + b.title)}"
                   target="_blank" rel="noopener noreferrer"
                   class="bg-[#2997FF] text-white text-xs font-semibold px-4 py-2 rounded-full">
                    Book
                </a>
            </div>
        </div>
    `).join("");
})();
