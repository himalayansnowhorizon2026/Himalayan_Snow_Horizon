window.HSH_DESTINATIONS_LIST = [
    { id: "uk-01", name: "Kedarkantha", region: "Uttarakhand", season: "Winter", altitude: "12,500 ft", duration: "6 Days", price: "₹6,499", image: "1.jpg" },
    { id: "uk-03", name: "Chopta – Chandrashila", region: "Uttarakhand", season: "Winter", altitude: "13,100 ft", duration: "5 Days", price: "₹5,999", image: "3.jpg" },
    { id: "uk-04", name: "Brahmatal", region: "Uttarakhand", season: "Winter", altitude: "12,250 ft", duration: "6 Days", price: "₹6,999", image: "4.jpg" },
    { id: "uk-07", name: "Dayara Bugyal", region: "Uttarakhand", season: "Winter", altitude: "12,057 ft", duration: "5 Days", price: "₹5,999", image: "7.jpg" },
    { id: "hp-38", name: "Hampta Pass", region: "Himachal Pradesh", season: "Monsoon", altitude: "14,100 ft", duration: "6 Days", price: "₹7,999", image: "41.jpg" }
];

(function renderSmallDestinations() {
    const box = document.getElementById("destinations-carousel");
    if (!box) return;

    box.innerHTML = window.HSH_DESTINATIONS_LIST.map((d) => `
        <div class="snap-start shrink-0 w-72 bg-[#111113] text-white rounded-3xl p-5 border border-white/15">
            <img src="${d.image}" alt="${d.name}" onerror="this.style.display='none'" class="w-full h-40 object-cover rounded-2xl mb-3">
            <div class="text-xs text-[#2997FF] font-semibold">${d.region} • ${d.season}</div>
            <h3 class="text-xl font-bold mt-1">${d.name}</h3>
            <p class="text-xs text-[#A1A1A6] mt-1">${d.duration} • ${d.altitude}</p>
            <div class="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                <span class="font-bold text-base">${d.price}</span>
                <button type="button" onclick="openItinerary('${d.id}')" class="text-xs font-semibold text-[#2997FF]">Itinerary ›</button>
            </div>
        </div>
    `).join("");
})();
