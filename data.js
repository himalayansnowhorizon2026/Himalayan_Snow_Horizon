const DESTINATIONS = [
    // ==================== UTTARAKHAND (32) ====================
    {
        id: 'uk-01',
        name: 'Kedarkantha',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '6 Days',
        altitude: '12,500 ft',
        baseCamp: 'Sankri',
        price: '₹6,499',
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
        tagline: 'Classic snow ridge trek with 360° Garhwal summit views.',
        highlights: 'Pine forests, Juda Ka Talab camp, snow summit ridge climb, and views of Swargarohini and Bandarpoonch.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sankri Drive', desc: 'Morning 6:30 AM reporting at Dehradun Railway Station, scenic drive via Purola and Mori to Sankri base village.' },
            { day: 'Day 2', title: 'Sankri to Juda Ka Talab', desc: 'Gentle forest trail through oak and pine trees to the high alpine lake campsite.' },
            { day: 'Day 3', title: 'Juda Ka Talab to Kedarkantha Base', desc: 'Short climb across snowy clearings to the base camp beneath the summit ridge.' },
            { day: 'Day 4', title: 'Summit Push & Return to Hargaon / Sankri', desc: 'Early alpine start for the 12,500 ft summit sunrise, then descend to lower camp.' },
            { day: 'Day 5', title: 'Descend to Sankri', desc: 'Relaxed morning walk back into Sankri village.' },
            { day: 'Day 6', title: 'Sankri to Dehradun Return', desc: 'Drive back to Dehradun by evening.' }
        ]
    },
    {
        id: 'uk-02',
        name: 'Brahmatal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '6 Days',
        altitude: '12,250 ft',
        baseCamp: 'Lohajung',
        price: '₹7,299',
        image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=900&q=80',
        tagline: 'Frozen alpine lakes and sweeping views of Trishul & Nanda Ghunti.',
        highlights: 'Rhododendron & oak forest trails, Bekaltal and Brahmatal lakes, and wide views of Mt. Trishul.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Lohajung', desc: '6:30 AM reporting at Dehradun Railway Station and drive via Rishikesh and Karnaprayag to Lohajung.' },
            { day: 'Day 2', title: 'Lohajung to Bekaltal', desc: 'Steady ascent through mixed forest to the tranquil Bekaltal lake clearing.' },
            { day: 'Day 3', title: 'Bekaltal to Brahmatal', desc: 'Ridge walk with Himalayan views arriving at the high Brahmatal camp.' },
            { day: 'Day 4', title: 'Brahmatal Top & Return to Camp', desc: 'Climb Brahmatal ridge for panoramic snow peaks and return to camp.' },
            { day: 'Day 5', title: 'Descend to Lohajung', desc: 'Descent through forest trails back to Lohajung.' },
            { day: 'Day 6', title: 'Lohajung to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-03',
        name: 'Kuari Pass (Lord Curzon Trail)',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '6 Days',
        altitude: '12,516 ft',
        baseCamp: 'Joshimath / Ghat',
        price: '₹8,499',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
        tagline: 'Historic high-ridge pass facing Nanda Devi, Kamet, and Dronagiri.',
        highlights: 'Gorson Bugyal meadows, Khullara camp, and sweeping Garhwal & Kumaon massif views.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath', desc: '6:30 AM reporting at Dehradun Railway Station and scenic mountain drive along the Alaknanda and Bhagirathi valleys.' },
            { day: 'Day 2', title: 'Joshimath to Gulling / Tugasi', desc: 'Drive to trailhead and hike up to the forest camp.' },
            { day: 'Day 3', title: 'Gulling to Khullara', desc: 'Ascend through oak and rhododendron woods to Khullara campsite.' },
            { day: 'Day 4', title: 'Khullara to Kuari Pass & Return', desc: 'Traverse Gorson Bugyal to Kuari Pass for grand peak views and return.' },
            { day: 'Day 5', title: 'Descend to Joshimath', desc: 'Hike down to the roadhead and return to Joshimath.' },
            { day: 'Day 6', title: 'Joshimath to Dehradun', desc: 'Full-day scenic return to Dehradun.' }
        ]
    },
    {
        id: 'uk-04',
        name: 'Dayara Bugyal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '5 Days',
        altitude: '11,900 ft',
        baseCamp: 'Raithal / Barsu',
        price: '₹5,999',
        image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=80',
        tagline: 'Vast rolling alpine meadows beneath Draupadi Ka Danda and Srikanth.',
        highlights: 'Barnala talab, endless undulating bugyals, and crisp sunrise views over Gangotri range peaks.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Raithal', desc: '6:30 AM reporting at Dehradun Railway Station and drive via Uttarkashi to Raithal.' },
            { day: 'Day 2', title: 'Raithal to Gui Camp', desc: 'Climb through shaded forest trails up to Gui meadow camp.' },
            { day: 'Day 3', title: 'Gui to Dayara Bugyal & Back', desc: 'Explore the expansive alpine meadows and ridge viewpoints.' },
            { day: 'Day 4', title: 'Descend to Raithal', desc: 'Trek down to Raithal village.' },
            { day: 'Day 5', title: 'Raithal to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-05',
        name: 'Chopta Chandrashila & Deoria Tal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '4 Days',
        altitude: '13,100 ft',
        baseCamp: 'Sari / Chopta',
        price: '₹5,499',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
        tagline: 'Reflection lake Deoria Tal and Tungnath–Chandrashila ridge sunrise.',
        highlights: 'Chaukhamba reflections at Deoria Tal, Tungnath temple trail, and Chandrashila summit.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sari & Deoria Tal', desc: '6:30 AM reporting at Dehradun Railway Station, drive to Sari, and short hike to Deoria Tal.' },
            { day: 'Day 2', title: 'Deoria Tal to Chopta via Sari', desc: 'Descend to Sari and drive up to Chopta.' },
            { day: 'Day 3', title: 'Chandrashila Summit & Chopta', desc: 'Early climb past Tungnath to Chandrashila peak for panoramic Himalayan views.' },
            { day: 'Day 4', title: 'Chopta to Dehradun', desc: 'Scenic return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-06',
        name: 'Nag Tibba Winter Trail',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '2 Days',
        altitude: '9,915 ft',
        baseCamp: 'Pantwari',
        price: '₹2,999',
        image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=900&q=80',
        tagline: 'Quick weekend high-point escape overlooking Bandarpoonch and Swargarohini.',
        highlights: 'Pantwari trailhead, ridge camp, and crisp weekend snow or clear ridge views.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Pantwari & Nag Tibba Base', desc: '6:30 AM reporting at Dehradun Railway Station, drive to Pantwari, and trek to base camp.' },
            { day: 'Day 2', title: 'Nag Tibba Summit & Return to Dehradun', desc: 'Morning summit push to 9,915 ft followed by descent and drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-07',
        name: 'Kedar Dome Base & Tapovan',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '14,200 ft',
        baseCamp: 'Gangotri',
        price: '₹11,499',
        image: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?auto=format&fit=crop&w=900&q=80',
        tagline: 'High glacial meadow Tapovan facing Shivling and Kedar Dome.',
        highlights: 'Chirbasa and Bhojbasa trail, Gaumukh glacier source, and dramatic close-ups of Mt. Shivling.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Uttarkashi', desc: '6:30 AM reporting at Dehradun Railway Station and drive along the Bhagirathi river to Uttarkashi.' },
            { day: 'Day 2', title: 'Uttarkashi to Gangotri', desc: 'Drive through Harsil valley to Gangotri and acclimatize.' },
            { day: 'Day 3', title: 'Gangotri to Chirbasa', desc: 'Begin trek beside the Bhagirathi river into pine forest.' },
            { day: 'Day 4', title: 'Chirbasa to Bhojbasa', desc: 'Walk across moraine terrain to Bhojbasa.' },
            { day: 'Day 5', title: 'Bhojbasa to Tapovan via Gaumukh', desc: 'Visit Gaumukh and climb to the high Tapovan meadow.' },
            { day: 'Day 6', title: 'Tapovan to Gangotri', desc: 'Retrace steps back toward Gangotri.' },
            { day: 'Day 7', title: 'Gangotri to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-08',
        name: 'Gaumukh Tapovan',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '14,600 ft',
        baseCamp: 'Gangotri',
        price: '₹10,999',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
        tagline: 'Sacred source of the Ganga and high alpine meadows below Shivling.',
        highlights: 'Gangotri temple, Gaumukh snout, and sunrise alpenglow over Bhagirathi peaks.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Uttarkashi', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Uttarkashi.' },
            { day: 'Day 2', title: 'Uttarkashi to Gangotri', desc: 'Drive to Gangotri and complete registration and briefing.' },
            { day: 'Day 3', title: 'Gangotri to Chirbasa', desc: 'Trek along the river gorge to Chirbasa.' },
            { day: 'Day 4', title: 'Chirbasa to Bhojbasa', desc: 'Ascend to Bhojbasa with views of Bhagirathi peaks.' },
            { day: 'Day 5', title: 'Bhojbasa – Gaumukh – Tapovan', desc: 'Visit Gaumukh and ascend to Tapovan.' },
            { day: 'Day 6', title: 'Tapovan to Gangotri', desc: 'Descend back to Gangotri.' },
            { day: 'Day 7', title: 'Gangotri to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-09',
        name: 'Pangarchulla Peak',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '15,069 ft',
        baseCamp: 'Joshimath',
        price: '₹11,999',
        image: 'https://images.unsplash.com/photo-1465188162813-82bd580155f7?auto=format&fit=crop&w=900&q=80',
        tagline: 'Demanding snow-and-rock summit climb above Khullara and Gorson.',
        highlights: 'Steep snow couloir push, high-altitude endurance, and 360° views of Nanda Devi and Hathi Ghodi.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Joshimath.' },
            { day: 'Day 2', title: 'Joshimath to Gulling', desc: 'Drive to trailhead and hike to Gulling.' },
            { day: 'Day 3', title: 'Gulling to Khullara', desc: 'Ascend through forest to Khullara camp.' },
            { day: 'Day 4', title: 'Khullara to Pangarchulla Base / Camp', desc: 'Move camp closer to the upper ridge and acclimatize.' },
            { day: 'Day 5', title: 'Pangarchulla Summit & Return to Khullara', desc: 'Pre-dawn summit climb to 15,069 ft and return to Khullara.' },
            { day: 'Day 6', title: 'Khullara to Joshimath', desc: 'Descend to roadhead and drive to Joshimath.' },
            { day: 'Day 7', title: 'Joshimath to Dehradun', desc: 'Return to Dehradun.' }
        ]
    },
    {
        id: 'uk-10',
        name: 'Bali Pass',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '8 Days',
        altitude: '16,200 ft',
        baseCamp: 'Sankri',
        price: '₹14,499',
        image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=900&q=80',
        tagline: 'Thrilling crossover pass linking Yamunotri valley with Har Ki Dun / Ruinsara.',
        highlights: 'Ruinsara Tal, steep pass ascent, and dramatic views of Bandarpoonch and Kalanag.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sankri', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Sankri.' },
            { day: 'Day 2', title: 'Sankri to Taluka / Seema', desc: 'Drive to trailhead and trek along the Supin river.' },
            { day: 'Day 3', title: 'Seema to Ruinsara Tal', desc: 'Hike up to the serene Ruinsara Tal campsite.' },
            { day: 'Day 4', title: 'Acclimatization / Odari Camp', desc: 'Rest and acclimatize or advance toward Odari.' },
            { day: 'Day 5', title: 'Odari to Bali Pass Base', desc: 'Ascend to the high camp below Bali Pass.' },
            { day: 'Day 6', title: 'Cross Bali Pass (16,200 ft) to Lower Camp', desc: 'Early pass crossing and descent to camp on the far side.' },
            { day: 'Day 7', title: 'Descend to Yamunotri / Jankichatti', desc: 'Complete descent out of the high pass.' },
            { day: 'Day 8', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-11',
        name: 'Auden’s Col',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '14 Days',
        altitude: '17,457 ft',
        baseCamp: 'Gangotri',
        price: '₹26,999',
        image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
        tagline: 'Expedition-grade high col crossing between Gangotri and Kedarnath massifs.',
        highlights: 'Glacial moraines, technical col traverse, and true remote Garhwal high-altitude mountaineering.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Uttarkashi', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Uttarkashi.' },
            { day: 'Day 2', title: 'Uttarkashi to Gangotri', desc: 'Drive to Gangotri and complete permits and gear check.' },
            { day: 'Day 3', title: 'Gangotri to Chirbasa', desc: 'Trek along Bhagirathi river to Chirbasa.' },
            { day: 'Day 4', title: 'Chirbasa to Bhojbasa', desc: 'Ascend to Bhojbasa camp.' },
            { day: 'Day 5', title: 'Bhojbasa to Kedar Kharak', desc: 'Move toward the high glacier basin.' },
            { day: 'Day 6', title: 'Kedar Kharak to Auden’s Col Base', desc: 'Approach camp below the high col.' },
            { day: 'Day 7', title: 'Acclimatization & Load Ferry', desc: 'High-altitude acclimatization day.' },
            { day: 'Day 8', title: 'Cross Auden’s Col (17,457 ft)', desc: 'Summit col crossing and descent to Khatling glacier side.' },
            { day: 'Day 9', title: 'Khatling Glacier Camp', desc: 'Glacier camp and route consolidation.' },
            { day: 'Day 10', title: 'Khatling Glacier to Chowki', desc: 'Descend along the Bhilangna source valley.' },
            { day: 'Day 11', title: 'Chowki to Masar Tal', desc: 'Hike to the alpine Masar Tal lake.' },
            { day: 'Day 12', title: 'Masar Tal to Vasuki Tal / Ghuttu', desc: 'Continue descent toward Ghuttu roadhead.' },
            { day: 'Day 13', title: 'Ghuttu to Dehradun', desc: 'Drive back to Dehradun.' },
            { day: 'Day 14', title: 'Buffer / Departure Day', desc: 'Weather buffer and departure from Dehradun.' }
        ]
    },
    {
        id: 'uk-12',
        name: 'Satopanth Tal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '14,300 ft',
        baseCamp: 'Badrinath / Mana',
        price: '₹12,499',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
        tagline: 'Triangular high-altitude glacial lake above Mana near Badrinath.',
        highlights: 'Vasudhara falls, Lakshmivan camp, and towering views of Chaukhamba and Neelkanth.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath / Pipalkoti', desc: '6:30 AM reporting at Dehradun Railway Station and drive up the Alaknanda valley.' },
            { day: 'Day 2', title: 'Drive to Mana & Trek to Lakshmivan', desc: 'Pass Badrinath and Mana village to camp at Lakshmivan.' },
            { day: 'Day 3', title: 'Lakshmivan to Chakratirtha', desc: 'Ascend through alpine boulders to Chakratirtha.' },
            { day: 'Day 4', title: 'Chakratirtha to Satopanth Tal & Return', desc: 'Visit the glacial Satopanth lake and return to Chakratirtha.' },
            { day: 'Day 5', title: 'Chakratirtha to Badrinath / Mana', desc: 'Descend back to the Badrinath belt.' },
            { day: 'Day 6', title: 'Badrinath to Rudraprayag / Srinagar', desc: 'Drive down the mountain highway.' },
            { day: 'Day 7', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-13',
        name: 'Har Ki Dun',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '11,700 ft',
        baseCamp: 'Sankri',
        price: '₹7,999',
        image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80',
        tagline: 'Cradle-shaped ancient valley beneath Swargarohini peaks.',
        highlights: 'Osla heritage village, Tons river valley, and sweeping views of Hata peak and Swargarohini.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sankri', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Sankri.' },
            { day: 'Day 2', title: 'Sankri to Pauni Garaat / Seema', desc: 'Drive to Taluka and hike along the river to camp.' },
            { day: 'Day 3', title: 'Seema to Kalkattiyadhar / Har Ki Dun', desc: 'Trek past Osla into the scenic Har Ki Dun valley.' },
            { day: 'Day 4', title: 'Explore Har Ki Dun & Jaundhar Glacier View', desc: 'Day hike around the valley floor and viewpoints.' },
            { day: 'Day 5', title: 'Har Ki Dun to Seema / Puani', desc: 'Begin return trek through the valley.' },
            { day: 'Day 6', title: 'Return to Sankri', desc: 'Hike back to Sankri village.' },
            { day: 'Day 7', title: 'Sankri to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-14',
        name: 'Ruinsara Tal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '11,800 ft',
        baseCamp: 'Sankri',
        price: '₹8,999',
        image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=80',
        tagline: 'Secluded alpine lake framed by dense forests and snow peaks.',
        highlights: 'Quiet wilderness trail, crystal lake reflections, and views toward Bandarpoonch.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sankri', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Sankri.' },
            { day: 'Day 2', title: 'Sankri to Seema', desc: 'Drive to roadhead and trek to Seema.' },
            { day: 'Day 3', title: 'Seema to Ruinsara Tal', desc: 'Climb through forest to Ruinsara Tal campsite.' },
            { day: 'Day 4', title: 'Lake Exploration Day', desc: 'Relax by the lake or hike toward Kalanag base views.' },
            { day: 'Day 5', title: 'Ruinsara Tal to Seema', desc: 'Descend to Seema camp.' },
            { day: 'Day 6', title: 'Seema to Sankri', desc: 'Trek out to roadhead and return to Sankri.' },
            { day: 'Day 7', title: 'Sankri to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-15',
        name: 'Dodital & Darwa Top',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '6 Days',
        altitude: '13,650 ft',
        baseCamp: 'Sangamchatti / Agoda',
        price: '₹7,499',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
        tagline: 'Emerald forest lake Dodital and high ridge pass Darwa Top.',
        highlights: 'Agoda and Majhi camps, Dodital lake, and wide Garhwal range views from Darwa Top.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sangamchatti', desc: '6:30 AM reporting at Dehradun Railway Station and drive via Uttarkashi to Sangamchatti.' },
            { day: 'Day 2', title: 'Sangamchatti to Bebar / Majhi', desc: 'Hike up through forest trail to camp.' },
            { day: 'Day 3', title: 'Trek to Dodital Lake', desc: 'Reach the serene Dodital lake surrounded by tall trees.' },
            { day: 'Day 4', title: 'Darwa Top Excursion & Return to Dodital', desc: 'Climb to Darwa Top (13,650 ft) for mountain views and return to lake camp.' },
            { day: 'Day 5', title: 'Dodital to Sangamchatti', desc: 'Descend back to the roadhead.' },
            { day: 'Day 6', title: 'Sangamchatti to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-16',
        name: 'Buran Ghati Pass',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '15,000 ft',
        baseCamp: 'Janglik / Pabbar Valley',
        price: '₹12,999',
        image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80',
        tagline: 'Varied high pass featuring waterfalls, Chandranahan lake, and snow descent.',
        highlights: 'Dayara meadow, Chandranahan glacial lake, pass crossing, and thrilling snow slope.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Janglik / Chirgaon', desc: '6:30 AM reporting at Dehradun Railway Station and drive toward the Pabbar / Chakrata corridor.' },
            { day: 'Day 2', title: 'Janglik to Dayara Camp', desc: 'Ascend through pine and oak forest to Dayara camp.' },
            { day: 'Day 3', title: 'Dayara to Litham', desc: 'Trek along the valley to Litham base camp.' },
            { day: 'Day 4', title: 'Litham to Chandranahan Lake / Dhunda', desc: 'Visit Chandranahan lake and camp below the pass.' },
            { day: 'Day 5', title: 'Cross Buran Ghati Pass to Munshi / Barua', desc: 'Summit the pass at 15,000 ft and descend to camp.' },
            { day: 'Day 6', title: 'Descend to Roadhead', desc: 'Complete trek descent to pickup point.' },
            { day: 'Day 7', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-17',
        name: 'Valley of Flowers & Hemkund Sahib',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Monsoon',
        duration: '6 Days',
        altitude: '14,100 ft',
        baseCamp: 'Govindghat / Ghangaria',
        price: '₹8,999',
        image: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=900&q=80',
        tagline: 'UNESCO alpine flower valley paired with high glacial Hemkund Sahib.',
        highlights: 'Seasonal wildflowers, Pushpawati river valley, and glacial lake at Hemkund Sahib.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Rudraprayag / Joshimath', desc: '6:30 AM reporting at Dehradun Railway Station and mountain drive along the rivers.' },
            { day: 'Day 2', title: 'Drive to Govindghat & Trek to Ghangaria', desc: 'Reach Govindghat and hike to Ghangaria base.' },
            { day: 'Day 3', title: 'Valley of Flowers Trek', desc: 'Explore the protected alpine flower valley and return to Ghangaria.' },
            { day: 'Day 4', title: 'Hemkund Sahib Trek', desc: 'Steep climb to Hemkund Sahib (14,100 ft) and return to Ghangaria.' },
            { day: 'Day 5', title: 'Ghangaria to Govindghat & Joshimath', desc: 'Descend to Govindghat and drive back toward Joshimath / Pipalkoti.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-18',
        name: 'Roopkund (Mystery Lake)',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Monsoon',
        duration: '8 Days',
        altitude: '15,750 ft',
        baseCamp: 'Lohajung',
        price: '₹13,999',
        image: 'https://images.unsplash.com/photo-1464278533981-56406d102fb0?auto=format&fit=crop&w=900&q=80',
        tagline: 'Iconic high-altitude glacial lake beneath Trishul and Nanda Ghunti.',
        highlights: 'Ali Bugyal and Bedni Bugyal meadows, Junargali ridge, and high glacial lake basin.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Lohajung', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Lohajung.' },
            { day: 'Day 2', title: 'Lohajung to Didna / Ali Bugyal', desc: 'Trek up to the vast Ali Bugyal meadow.' },
            { day: 'Day 3', title: 'Ali Bugyal to Patar Nachuni', desc: 'Traverse Bedni and Patar Nachuni camps.' },
            { day: 'Day 4', title: 'Patar Nachuni to Bhagwabasa', desc: 'Ascend to the high glacial camp at Bhagwabasa.' },
            { day: 'Day 5', title: 'Roopkund Lake & Return to Patar Nachuni', desc: 'Climb via Junargali to Roopkund (15,750 ft) and descend to Patar Nachuni.' },
            { day: 'Day 6', title: 'Patar Nachuni to Wan / Lohajung', desc: 'Descend back toward the roadhead.' },
            { day: 'Day 7', title: 'Lohajung to Rudraprayag / Rishikesh', desc: 'Begin return drive.' },
            { day: 'Day 8', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-19',
        name: 'Bedni Bugyal & Ali Bugyal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Monsoon',
        duration: '5 Days',
        altitude: '11,500 ft',
        baseCamp: 'Lohajung / Wan',
        price: '₹6,799',
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=80',
        tagline: 'Sweeping high pastures of Garhwal with direct views of Mt. Trishul.',
        highlights: 'Open rolling meadows, crisp mountain air, and comfortable elevation profile.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Lohajung', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Lohajung.' },
            { day: 'Day 2', title: 'Lohajung to Ali Bugyal', desc: 'Climb into the sprawling Ali Bugyal grassland.' },
            { day: 'Day 3', title: 'Ali Bugyal to Bedni Bugyal', desc: 'Walk across the interconnected high meadows to Bedni Bugyal.' },
            { day: 'Day 4', title: 'Bedni Bugyal to Lohajung via Wan', desc: 'Descend through forest trail back to Lohajung.' },
            { day: 'Day 5', title: 'Lohajung to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-20',
        name: 'Kyarkoti Bugyal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Monsoon',
        duration: '6 Days',
        altitude: '12,000 ft',
        baseCamp: 'Dunda / Uttarkashi',
        price: '₹7,899',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
        tagline: 'Offbeat high meadow in Uttarkashi with quiet forest and ridge views.',
        highlights: 'Less-crowded trail, deep oak and conifer woods, and panoramic Garhwal peaks.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Dunda / Uttarkashi', desc: '6:30 AM reporting at Dehradun Railway Station and drive toward Uttarkashi.' },
            { day: 'Day 2', title: 'Drive to Trailhead & Hike to Lower Camp', desc: 'Start trekking through scenic hillside trails.' },
            { day: 'Day 3', title: 'Ascend to Kyarkoti Bugyal', desc: 'Reach the high Kyarkoti meadow camp.' },
            { day: 'Day 4', title: 'Ridge Exploration around Kyarkoti', desc: 'Explore high ridges and viewpoints.' },
            { day: 'Day 5', title: 'Descend to Roadhead', desc: 'Trek down to pickup point.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-21',
        name: 'Panwali Kantha',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Monsoon',
        duration: '5 Days',
        altitude: '11,200 ft',
        baseCamp: 'Ghansali / Binsar',
        price: '₹6,499',
        image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=900&q=80',
        tagline: 'Historic ridge trail linking Ghansali and Kedarnath valleys.',
        highlights: 'Traditional stone paths, high ridge pastures, and distant views of Kedarnath and Chaukhamba.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Ghansali / Binsar', desc: '6:30 AM reporting at Dehradun Railway Station and drive toward Ghansali.' },
            { day: 'Day 2', title: 'Hike to Panwali Kantha Ridge', desc: 'Steady ascent onto the high ridge trail.' },
            { day: 'Day 3', title: 'Ridge Traverse & High Camp', desc: 'Walk along the ridge with wide valley vistas.' },
            { day: 'Day 4', title: 'Descend to Roadhead', desc: 'Hike down to vehicle pickup.' },
            { day: 'Day 5', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-22',
        name: 'Khatling Glacier',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Monsoon',
        duration: '8 Days',
        altitude: '12,200 ft',
        baseCamp: 'Ghuttu / Reeh',
        price: '₹11,999',
        image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=80',
        tagline: 'Source glacier of the Bhilangna river set amidst rugged peaks.',
        highlights: 'Reeh village, Tambakund, and dramatic glacial ice walls.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Ghuttu', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Ghuttu.' },
            { day: 'Day 2', title: 'Ghuttu to Reeh', desc: 'Short drive and trek into the upper valley.' },
            { day: 'Day 3', title: 'Reeh to Gangi / Kharsoli', desc: 'Hike along the Bhilangna river trail.' },
            { day: 'Day 4', title: 'Kharsoli to Chowki', desc: 'Ascend through alpine terrain to Chowki.' },
            { day: 'Day 5', title: 'Chowki to Khatling Glacier & Return', desc: 'Visit the glacier snout and return to Chowki.' },
            { day: 'Day 6', title: 'Chowki to Gangi / Reeh', desc: 'Begin descent down the valley.' },
            { day: 'Day 7', title: 'Reeh to Ghuttu / Tehri', desc: 'Complete trek and drive down.' },
            { day: 'Day 8', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-23',
        name: 'Pindari Glacier',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '6 Days',
        altitude: '12,300 ft',
        baseCamp: 'Khati / Song',
        price: '₹8,499',
        image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=900&q=80',
        tagline: 'Accessible Kumaon glacier trek with waterfalls and snow peaks.',
        highlights: 'Khati village, Dwali confluence, and Pindari glacier zero point.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Almora / Kausani / Bageshwar Belt', desc: '6:30 AM reporting at Dehradun Railway Station and travel toward Kumaon base.' },
            { day: 'Day 2', title: 'Drive to Song / Saung & Trek to Loharkhet / Khati', desc: 'Start trekking along the Pindar valley.' },
            { day: 'Day 3', title: 'Khati to Dwali', desc: 'Hike beside the Pindar river to Dwali.' },
            { day: 'Day 4', title: 'Dwali to Pindari Glacier Zero Point & Return', desc: 'Visit the glacier viewpoint and return to Dwali or Khati.' },
            { day: 'Day 5', title: 'Descend to Roadhead', desc: 'Trek back to vehicle pickup point.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Return journey to Dehradun.' }
        ]
    },
    {
        id: 'uk-24',
        name: 'Kafni Glacier',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '6 Days',
        altitude: '12,600 ft',
        baseCamp: 'Khati / Dwali',
        price: '₹8,999',
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
        tagline: 'Peaceful Kumaon glacier trail branching from Dwali.',
        highlights: 'Quiet forest walk, Kafni river gorge, and dramatic snow peaks at the head.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Kumaon Base Transit', desc: '6:30 AM reporting at Dehradun Railway Station and travel toward Kumaon.' },
            { day: 'Day 2', title: 'Drive to Roadhead & Trek to Khati', desc: 'Hike into the Pindar valley to Khati.' },
            { day: 'Day 3', title: 'Khati to Dwali', desc: 'Trek to the Pindar–Kafni confluence.' },
            { day: 'Day 4', title: 'Dwali to Kafni Glacier & Return', desc: 'Hike up the Kafni valley to the glacier viewpoint and return.' },
            { day: 'Day 5', title: 'Descend to Roadhead', desc: 'Trek out to pickup point.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-25',
        name: 'Sunderdhunga Glacier',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '7 Days',
        altitude: '13,500 ft',
        baseCamp: 'Dwali / Khati',
        price: '₹10,499',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
        tagline: 'Valley of Sundhunga offering raw high-altitude Kumaon scenery.',
        highlights: 'Jatoli camp, Maiktoli and Panwali Dwar peaks, and uncrowded trail.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Kumaon Transit', desc: '6:30 AM reporting at Dehradun Railway Station and travel toward base.' },
            { day: 'Day 2', title: 'Drive to Roadhead & Trek to Khati', desc: 'Trek to Khati village.' },
            { day: 'Day 3', title: 'Khati to Dwali', desc: 'Hike to Dwali campsite.' },
            { day: 'Day 4', title: 'Dwali to Jatoli', desc: 'Ascend into the Sunderdhunga valley.' },
            { day: 'Day 5', title: 'Jatoli to Sunderdhunga Glacier & Return', desc: 'Visit the glacier and return to camp.' },
            { day: 'Day 6', title: 'Descend toward Khati / Roadhead', desc: 'Retrace steps down the valley.' },
            { day: 'Day 7', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-26',
        name: 'Milam Glacier',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '8 Days',
        altitude: '13,800 ft',
        baseCamp: 'Munsiyari',
        price: '₹13,499',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
        tagline: 'Gori Ganga valley trek into the historic Johar trading route and Milam glacier.',
        highlights: 'Munsiyari views of Panchachuli, Martoli & Burfu villages, and Milam glacier.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Kumaon / Munsiyari Route', desc: '6:30 AM reporting at Dehradun Railway Station and start journey toward Munsiyari.' },
            { day: 'Day 2', title: 'Arrive Munsiyari & Acclimatize', desc: 'Enjoy Panchachuli peak views and prepare permits.' },
            { day: 'Day 3', title: 'Drive to Trailhead & Trek to Lilam / Bugdiar', desc: 'Enter the Gori Ganga gorge.' },
            { day: 'Day 4', title: 'Trek to Martoli / Burfu', desc: 'Walk along the high valley trail.' },
            { day: 'Day 5', title: 'Trek to Milam Glacier & Return', desc: 'Reach the glacier snout and return to camp.' },
            { day: 'Day 6', title: 'Descend toward Lilam / Munsiyari', desc: 'Hike back out of the valley.' },
            { day: 'Day 7', title: 'Munsiyari to Haldwani / Kathgodam / Transit', desc: 'Begin return drive.' },
            { day: 'Day 8', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-27',
        name: 'Ralam Glacier',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '7 Days',
        altitude: '12,800 ft',
        baseCamp: 'Munsiyari',
        price: '₹11,999',
        image: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?auto=format&fit=crop&w=900&q=80',
        tagline: 'Secluded Munsiyari glacier trail through deep forests and alpine meadows.',
        highlights: 'Ralam village, quiet mountain trail, and dramatic Kumaon peaks.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Kumaon Route', desc: '6:30 AM reporting at Dehradun Railway Station and travel toward Munsiyari.' },
            { day: 'Day 2', title: 'Arrive Munsiyari', desc: 'Rest and complete local trail briefing.' },
            { day: 'Day 3', title: 'Munsiyari to Ralam Trail Camp', desc: 'Begin trek into the Ralam valley.' },
            { day: 'Day 4', title: 'Trek to Ralam Glacier', desc: 'Ascend to the glacier camp.' },
            { day: 'Day 5', title: 'Glacier Viewpoint & Return Camp', desc: 'Explore the upper basin and descend to lower camp.' },
            { day: 'Day 6', title: 'Return to Munsiyari', desc: 'Hike back to roadhead and Munsiyari.' },
            { day: 'Day 7', title: 'Return to Dehradun', desc: 'Travel back to Dehradun.' }
        ]
    },
    {
        id: 'uk-28',
        name: 'Namik Glacier',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '6 Days',
        altitude: '12,100 ft',
        baseCamp: 'Gogina / Bageshwar',
        price: '₹8,999',
        image: 'https://images.unsplash.com/photo-1465188162813-82bd580155f7?auto=format&fit=crop&w=900&q=80',
        tagline: 'Scenic Kumaon trek through Gogina village to Namik glacier.',
        highlights: 'Waterfall viewpoints, Gogina village culture, and glacier views.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Bageshwar / Base Route', desc: '6:30 AM reporting at Dehradun Railway Station and drive toward base.' },
            { day: 'Day 2', title: 'Drive to Gogina & Trek to Camp', desc: 'Reach Gogina and hike up the trail.' },
            { day: 'Day 3', title: 'Trek to Namik Glacier', desc: 'Ascend toward the glacier viewpoint.' },
            { day: 'Day 4', title: 'Namik Glacier & Descent', desc: 'Spend morning at the glacier and trek down.' },
            { day: 'Day 5', title: 'Return to Roadhead / Base', desc: 'Complete trail descent.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-29',
        name: 'Adi Kailash & Om Parvat Yatra',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '6 Days',
        altitude: '15,500 ft',
        baseCamp: 'Dharchula / Pithoragarh',
        price: '₹19,999',
        image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=900&q=80',
        tagline: 'High-altitude spiritual circuit across Kumaon’s border valleys.',
        highlights: 'Gunji, Adi Kailash, Parvati Sarovar, and Om Parvat viewpoint.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Pithoragarh / Dharchula Route', desc: '6:30 AM reporting at Dehradun Railway Station and begin scenic journey.' },
            { day: 'Day 2', title: 'Drive toward Dharchula / Gunji', desc: 'Travel through high river valleys.' },
            { day: 'Day 3', title: 'Adi Kailash & Parvati Sarovar Darshan', desc: 'Visit sacred Adi Kailash and Parvati Sarovar.' },
            { day: 'Day 4', title: 'Om Parvat Darshan', desc: 'Visit the Om Parvat viewpoint and return toward base.' },
            { day: 'Day 5', title: 'Return Drive toward Base', desc: 'Descend along the mountain highway.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-30',
        name: 'Bageshwar – Sunderdhunga Circuit',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '7 Days',
        altitude: '13,500 ft',
        baseCamp: 'Bageshwar / Loharkhet',
        price: '₹10,999',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
        tagline: 'Extended Kumaon circuit combining valley approaches with glacial viewpoints.',
        highlights: 'Traditional villages, alpine ridges, and serene Kumaon mountain camps.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Bageshwar / Base', desc: '6:30 AM reporting at Dehradun Railway Station and travel to Kumaon.' },
            { day: 'Day 2', title: 'Drive to Trailhead & Trek to Camp', desc: 'Start trekking into the upper valley.' },
            { day: 'Day 3', title: 'Ascend to High Meadow Camp', desc: 'Gain altitude through forest and meadow.' },
            { day: 'Day 4', title: 'Glacier Basin Excursion', desc: 'Day hike to high glacial viewpoint and return.' },
            { day: 'Day 5', title: 'Descend to Lower Camp', desc: 'Begin return descent.' },
            { day: 'Day 6', title: 'Trek Out to Roadhead', desc: 'Complete hike and drive toward base.' },
            { day: 'Day 7', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-31',
        name: 'Binsar – Jageshwar Heritage Trail',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '3 Days',
        altitude: '7,900 ft',
        baseCamp: 'Almora / Binsar',
        price: '₹4,999',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
        tagline: 'Cedar forests, ancient temple complexes, and panoramic Kumaon peak views.',
        highlights: 'Binsar wildlife sanctuary ridge, Jageshwar deodar groves, and easy family-friendly pace.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Almora / Binsar', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Kumaon hills.' },
            { day: 'Day 2', title: 'Binsar Ridge Walk & Jageshwar Visit', desc: 'Enjoy mountain viewpoints and explore Jageshwar temple complex.' },
            { day: 'Day 3', title: 'Return to Dehradun', desc: 'Drive back to Dehradun by evening.' }
        ]
    },
    {
        id: 'uk-32',
        name: 'Chandrashila Winter Expedition',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '4 Days',
        altitude: '13,100 ft',
        baseCamp: 'Chopta',
        price: '₹5,799',
        image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80',
        tagline: 'Crisp winter snow climb to Chandrashila peak above Chopta.',
        highlights: 'Snow-dusted deodar trees, Tungnath route, and high winter ridge views.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Chopta', desc: '6:30 AM reporting at Dehradun Railway Station and scenic drive to Chopta.' },
            { day: 'Day 2', title: 'Chandrashila Summit Climb', desc: 'Morning winter ascent to Chandrashila and return to Chopta.' },
            { day: 'Day 3', title: 'Chopta Meadows & Deoria Tal Option', desc: 'Explore high-altitude trails and camp.' },
            { day: 'Day 4', title: 'Chopta to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },

    // ==================== HIMACHAL PRADESH (18) ====================
    {
        id: 'hp-01',
        name: 'Hampta Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '5 Days',
        altitude: '14,100 ft',
        baseCamp: 'Manali / Jobra',
        price: '₹7,999',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
        tagline: 'Dramatic contrast from lush Kullu green meadows to barren Lahaul & Chandratal.',
        highlights: 'Chika and Balu Ka Ghera camps, pass crossing, and optional Chandratal lake visit.',
        days: [
            { day: 'Day 1', title: 'Dehradun / Manali Hub to Jobra & Chika', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated travel/batch briefing and trek to Chika.' },
            { day: 'Day 2', title: 'Chika to Balu Ka Ghera', desc: 'Hike alongside the Rani nallah stream to Balu Ka Ghera.' },
            { day: 'Day 3', title: 'Cross Hampta Pass to Shea Goru', desc: 'Ascend to 14,100 ft pass and descend into the Lahaul side.' },
            { day: 'Day 4', title: 'Shea Goru to Chatru & Chandratal', desc: 'Descend to Chatru and visit Chandratal subject to road/weather.' },
            { day: 'Day 5', title: 'Return via Rohtang / Atal Tunnel', desc: 'Return toward Manali and onward journey.' }
        ]
    },
    {
        id: 'hp-02',
        name: 'Bhrigu Lake',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '4 Days',
        altitude: '14,009 ft',
        baseCamp: 'Gulaba / Manali',
        price: '₹6,499',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
        tagline: 'Rapid alpine meadow climb above Manali overlooking Pir Panjal & Dhauladhar.',
        highlights: 'Rolla meadow camp, fast elevation gain, and high glacial lake views.',
        days: [
            { day: 'Day 1', title: 'Base Reporting & Gulaba to Rolla', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start and hike to Rolla.' },
            { day: 'Day 2', title: 'Rolla to Bhrigu Lake & Return', desc: 'Climb to 14,009 ft Bhrigu Lake for wide mountain panoramas and return to camp.' },
            { day: 'Day 3', title: 'Descend to Gulaba & Base', desc: 'Hike down through open meadows to roadhead.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-03',
        name: 'Pin Parvati Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '11 Days',
        altitude: '17,457 ft',
        baseCamp: 'Barsheni (Parvati Valley)',
        price: '₹24,999',
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
        tagline: 'Iconic high-altitude trans-Himalayan crossing from Parvati Valley into Spiti.',
        highlights: 'Khirganga, Tunda Bhuj, Mantalai, 17,457 ft pass crossing, and Mud village in Spiti.',
        days: [
            { day: 'Day 1', title: 'Reporting & Drive to Barsheni', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start and move to Barsheni.' },
            { day: 'Day 2', title: 'Barsheni to Rudranag / Kheerganga', desc: 'Begin ascent into the Parvati valley.' },
            { day: 'Day 3', title: 'Kheerganga to Tunda Bhuj', desc: 'Trek through forested valley to Tunda Bhuj.' },
            { day: 'Day 4', title: 'Tunda Bhuj to Thakur Kuan', desc: 'Continue up the river gorge.' },
            { day: 'Day 5', title: 'Thakur Kuan to Odi Thach / Mantalai', desc: 'Approach the upper glacier basin.' },
            { day: 'Day 6', title: 'Acclimatization / Base Camp', desc: 'Prepare for the high pass crossing.' },
            { day: 'Day 7', title: 'Cross Pin Parvati Pass to Spiti Camp', desc: 'High pass crossing at 17,457 ft into Spiti.' },
            { day: 'Day 8', title: 'Descend toward Wichkurung Thach', desc: 'Hike down the Spiti side.' },
            { day: 'Day 9', title: 'Wichkurung to Mud Village', desc: 'Reach Mud village in Pin Valley.' },
            { day: 'Day 10', title: 'Mud to Kaza / Manali Transit', desc: 'Drive out of Spiti valley.' },
            { day: 'Day 11', title: 'Return & Dispersal', desc: 'Complete return journey.' }
        ]
    },
    {
        id: 'hp-04',
        name: 'Sar Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '5 Days',
        altitude: '13,850 ft',
        baseCamp: 'Kasol / Grahan',
        price: '₹7,499',
        image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=900&q=80',
        tagline: 'Parvati valley classic with pine trails, snow ridges, and slide descents.',
        highlights: 'Grahan village, Nagaru camp, high ridge views, and Bhandak Thach.',
        days: [
            { day: 'Day 1', title: 'Reporting & Kasol to Grahan', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start and hike to Grahan.' },
            { day: 'Day 2', title: 'Grahan to Min Thach', desc: 'Climb through dense forest to Min Thach.' },
            { day: 'Day 3', title: 'Min Thach to Nagaru', desc: 'Steep ascent to high ridge camp Nagaru.' },
            { day: 'Day 4', title: 'Nagaru – Sar Pass – Bhandak Thach', desc: 'Cross Sar Pass and descend to Bhandak Thach.' },
            { day: 'Day 5', title: 'Bhandak Thach to Barshaini / Kasol', desc: 'Complete descent and return.' }
        ]
    },
    {
        id: 'hp-05',
        name: 'Kheerganga Trek',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '2 Days',
        altitude: '9,700 ft',
        baseCamp: 'Barsheni / Kasol',
        price: '₹3,499',
        image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=80',
        tagline: 'Forest waterfall trail in Parvati Valley leading to natural hot springs.',
        highlights: 'Nakthan and Rudranag waterfalls, river bridges, and pine-surrounded clearing.',
        days: [
            { day: 'Day 1', title: 'Reporting, Barsheni & Trek to Kheerganga', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start and hike to Kheerganga.' },
            { day: 'Day 2', title: 'Kheerganga to Barsheni & Return', desc: 'Morning views and trek back to roadhead.' }
        ]
    },
    {
        id: 'hp-06',
        name: 'Beas Kund',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '4 Days',
        altitude: '12,772 ft',
        baseCamp: 'Solang / Dhundi',
        price: '₹5,999',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
        tagline: 'Glacial origin lake of the Beas river framed by Hanuman Tibba and Friendship Peak.',
        highlights: 'Dhundi and Bakarthach camps, moraine walk, and dramatic alpine peaks.',
        days: [
            { day: 'Day 1', title: 'Reporting & Solang to Dhundi / Bakarthach', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start and hike to camp.' },
            { day: 'Day 2', title: 'Bakarthach to Beas Kund & Return', desc: 'Ascend to Beas Kund glacial lake and return to camp.' },
            { day: 'Day 3', title: 'Descend to Solang', desc: 'Trek back to Solang valley.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-07',
        name: 'Friendship Peak Base & Ridge',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '6 Days',
        altitude: '15,200 ft',
        baseCamp: 'Solang / Dhundi',
        price: '₹13,999',
        image: 'https://images.unsplash.com/photo-1465188162813-82bd580155f7?auto=format&fit=crop&w=900&q=80',
        tagline: 'High-altitude Solang ridge ascent facing Ladakhi Peak and Shitidhar.',
        highlights: 'Bakarthach and Lady Leg camps, high alpine terrain, and crisp Solang views.',
        days: [
            { day: 'Day 1', title: 'Reporting & Move to Solang / Dhundi', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Hike to Bakarthach', desc: 'Ascend through boulder and meadow trail.' },
            { day: 'Day 3', title: 'Climb to High Camp / Ridge', desc: 'Gain elevation toward upper ridge camp.' },
            { day: 'Day 4', title: 'High Ridge Ascent & Return', desc: 'Morning climb to high viewpoint and return.' },
            { day: 'Day 5', title: 'Descend to Solang', desc: 'Hike back down to Solang.' },
            { day: 'Day 6', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-08',
        name: 'Indrasan Base Camp',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Autumn',
        duration: '7 Days',
        altitude: '14,500 ft',
        baseCamp: 'Manali / Jagatsukh',
        price: '₹13,499',
        image: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?auto=format&fit=crop&w=900&q=80',
        tagline: 'Remote Jagatsukh valley trek toward the towering peak of Indrasan.',
        highlights: 'Jagatsukh stream trail, high glacial moraines, and quiet Manali wilderness.',
        days: [
            { day: 'Day 1', title: 'Reporting & Base Arrival', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Jagatsukh to Tilgan / Base Trail', desc: 'Enter the Jagatsukh valley and hike to camp.' },
            { day: 'Day 3', title: 'Ascend to Upper Valley Camp', desc: 'Climb through alpine terrain.' },
            { day: 'Day 4', title: 'Indrasan Base Excursion & Return', desc: 'Hike toward the base camp viewpoint and return.' },
            { day: 'Day 5', title: 'Descend to Lower Camp', desc: 'Begin return descent.' },
            { day: 'Day 6', title: 'Return to Jagatsukh / Base', desc: 'Complete trek out of valley.' },
            { day: 'Day 7', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-09',
        name: 'Kareri Lake',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '4 Days',
        altitude: '10,800 ft',
        baseCamp: 'Dharamshala / Kareri Village',
        price: '₹5,499',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
        tagline: 'Dhauladhar foothill lake trek with pine forests and stream crossings.',
        highlights: 'Kareri village, gentle to moderate ascent, and clear alpine lake camp.',
        days: [
            { day: 'Day 1', title: 'Reporting & Drive to Kareri Village', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Kareri Village to Kareri Lake', desc: 'Hike through forest and rocky trail to Kareri Lake.' },
            { day: 'Day 3', title: 'Lake Morning & Descent to Kareri', desc: 'Enjoy morning lake views and hike back to village.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-10',
        name: 'Triund & Indrahar Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '5 Days',
        altitude: '14,250 ft',
        baseCamp: 'McLeod Ganj',
        price: '₹8,499',
        image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=80',
        tagline: 'Dhauladhar ridge walk from Triund and Laka Got to Indrahar Pass.',
        highlights: 'Snowline camp, Lahesh cave, and views into the Ravi valley and Chamba.',
        days: [
            { day: 'Day 1', title: 'Reporting & McLeod Ganj to Triund', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start and hike to Triund.' },
            { day: 'Day 2', title: 'Triund to Laka Got / Lahesh Cave', desc: 'Ascend through oak/rhododendron ridge to high camp.' },
            { day: 'Day 3', title: 'Indrahar Pass & Return to Camp', desc: 'Climb to Indrahar Pass (14,250 ft) for grand views and return.' },
            { day: 'Day 4', title: 'Descend to McLeod Ganj', desc: 'Trek down to McLeod Ganj.' },
            { day: 'Day 5', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-11',
        name: 'Chandrakhani Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Autumn',
        duration: '5 Days',
        altitude: '12,010 ft',
        baseCamp: 'Naggar / Rumsu',
        price: '₹6,999',
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=80',
        tagline: 'Kullu valley pass famous for Deo Tibba, Pir Panjal, and Parvati views.',
        highlights: 'Rumsu village, open ridge meadows, and sweeping Kullu valley vistas.',
        days: [
            { day: 'Day 1', title: 'Reporting & Drive to Naggar / Rumsu', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Rumsu to Chiklani / Camp', desc: 'Hike up through forest trail to camp.' },
            { day: 'Day 3', title: 'Chandrakhani Pass & Descent', desc: 'Reach 12,010 ft pass for peak views and descend to camp.' },
            { day: 'Day 4', title: 'Descend to Rumsu / Naggar', desc: 'Complete trek descent.' },
            { day: 'Day 5', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-12',
        name: 'Kinner Kailash Circuit',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '7 Days',
        altitude: '15,500 ft',
        baseCamp: 'Kalpa (Kinnaur)',
        price: '₹14,999',
        image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=900&q=80',
        tagline: 'High Kinnaur mountain trail beneath the dramatic granite spire of Kinner Kailash.',
        highlights: 'Kalpa apple orchards, steep mountain switchbacks, and high altitude views.',
        days: [
            { day: 'Day 1', title: 'Reporting & Journey toward Kinnaur', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Arrive Kalpa & Acclimatize', desc: 'View Kinner Kailash peaks and prepare for trail.' },
            { day: 'Day 3', title: 'Drive to Trailhead & Hike to Camp', desc: 'Start trekking toward upper camp.' },
            { day: 'Day 4', title: 'Ascend to High Camp', desc: 'Gain altitude along the mountain ridge.' },
            { day: 'Day 5', title: 'High Viewpoint & Descent', desc: 'Morning views and begin descent.' },
            { day: 'Day 6', title: 'Return to Kalpa / Base', desc: 'Complete trek descent.' },
            { day: 'Day 7', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-13',
        name: 'Rupin Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '8 Days',
        altitude: '15,250 ft',
        baseCamp: 'Dhaula / Sangla',
        price: '₹14,999',
        image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80',
        tagline: 'Diverse crossover from Uttarakhand forest villages to Kinnaur’s Sangla valley.',
        highlights: 'Hanging villages, multi-tier waterfalls, snow bridge at upper camp, and Sangla finish.',
        days: [
            { day: 'Day 1', title: 'Reporting & Drive to Base', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Drive to Dhaula & Trek to Sewa', desc: 'Begin trek along the Rupin river.' },
            { day: 'Day 3', title: 'Sewa to Jiskun / Jhaka', desc: 'Hike to dramatic hanging camp Jhaka.' },
            { day: 'Day 4', title: 'Jhaka to Udainchal / Saruwas Thach', desc: 'Climb past waterfalls into open meadow.' },
            { day: 'Day 5', title: 'Saruwas Thach to Ronti Gad', desc: 'Trek to the high camp below Rupin Pass.' },
            { day: 'Day 6', title: 'Cross Rupin Pass to Sangla Kanda', desc: 'Climb to 15,250 ft pass and descend toward Sangla.' },
            { day: 'Day 7', title: 'Sangla Kanda to Sangla', desc: 'Descend into Sangla valley.' },
            { day: 'Day 8', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-14',
        name: 'Malana & Rashol Trek',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '3 Days',
        altitude: '10,200 ft',
        baseCamp: 'Kasol / Jari',
        price: '₹4,499',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
        tagline: 'Forest ridges and hilltop hamlets in the Parvati–Malana corridor.',
        highlights: 'Rashol meadow ridge, pine and cedar woods, and Parvati valley views.',
        days: [
            { day: 'Day 1', title: 'Reporting & Kasol to Rashol / Camp', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Ridge Exploration & Descent', desc: 'Walk along the high forest ridge and descend.' },
            { day: 'Day 3', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-15',
        name: 'Prashar Lake Winter Trek',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Winter',
        duration: '2 Days',
        altitude: '8,950 ft',
        baseCamp: 'Baggi / Mandi',
        price: '₹3,299',
        image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80',
        tagline: 'Accessible high-lake escape with Dhauladhar views and pagoda-style temple.',
        highlights: 'Calm alpine lake, snowy winter meadows, and easy weekend pacing.',
        days: [
            { day: 'Day 1', title: 'Reporting & Drive to Baggi / Prashar Lake', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Sunrise at Prashar Lake & Return', desc: 'Enjoy morning views and begin return trip.' }
        ]
    },
    {
        id: 'hp-16',
        name: 'Manimahesh Yatra Trek',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '5 Days',
        altitude: '13,400 ft',
        baseCamp: 'Bharmour / Hadsar',
        price: '₹8,999',
        image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
        tagline: 'High-altitude pilgrimage trek below the granite peak of Manimahesh Kailash.',
        highlights: 'Bharmour heritage temples, Hadsar to Dhancho trail, and sacred lake.',
        days: [
            { day: 'Day 1', title: 'Reporting & Travel toward Bharmour', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Hadsar to Dhancho', desc: 'Begin trek up the valley to Dhancho.' },
            { day: 'Day 3', title: 'Dhancho to Manimahesh Lake & Return', desc: 'Trek to the high lake and return toward camp.' },
            { day: 'Day 4', title: 'Descend to Hadsar / Bharmour', desc: 'Complete trek descent.' },
            { day: 'Day 5', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-17',
        name: 'Churdhar Peak Trek',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Autumn',
        duration: '3 Days',
        altitude: '11,965 ft',
        baseCamp: 'Nauradhar / Nohradhar',
        price: '₹4,999',
        image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=900&q=80',
        tagline: 'Highest peak of the outer Himalayas in Sirmaur with sweeping ridge views.',
        highlights: 'Dense oak forest climb, summit ridge shrine, and wide views toward Shimla and Garhwal.',
        days: [
            { day: 'Day 1', title: 'Reporting & Drive to Nauradhar / Base', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start.' },
            { day: 'Day 2', title: 'Churdhar Summit Climb & Return', desc: 'Ascend to 11,965 ft peak and return to base camp.' },
            { day: 'Day 3', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-18',
        name: 'Lamadugh & Rani Sui Meadow',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '3 Days',
        altitude: '10,400 ft',
        baseCamp: 'Manali',
        price: '₹4,299',
        image: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=900&q=80',
        tagline: 'Cedar forest trail above Old Manali opening into sweeping alpine meadows.',
        highlights: 'Gentle gradient, Old Manali views, and lush high pastures.',
        days: [
            { day: 'Day 1', title: 'Reporting & Hike to Lamadugh Meadow', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start and ascend to Lamadugh.' },
            { day: 'Day 2', title: 'Rani Sui Meadow Walk & Descent', desc: 'Traverse upper pasture and hike down to Manali.' },
            { day: 'Day 3', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    }
];

const FIXED_BATCHES = [
    {
        trekId: 'uk-01',
        title: 'Kedarkantha',
        meta: '6 Days • 12,500 ft',
        region: 'Uttarakhand',
        status: 'Seats Filling Fast',
        dates: 'Dec 19, Dec 26, Jan 02, Jan 09',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹6,499'
    },
    {
        trekId: 'uk-02',
        title: 'Brahmatal',
        meta: '6 Days • 12,250 ft',
        region: 'Uttarakhand',
        status: 'Open for Booking',
        dates: 'Dec 21, Dec 28, Jan 04, Jan 11',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹7,299'
    },
    {
        trekId: 'uk-13',
        title: 'Har Ki Dun',
        meta: '7 Days • 11,700 ft',
        region: 'Uttarakhand',
        status: 'Open for Booking',
        dates: 'Mar 14, Mar 21, Mar 28, Apr 04',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹7,999'
    },
    {
        trekId: 'hp-01',
        title: 'Hampta Pass',
        meta: '5 Days • 14,100 ft',
        region: 'Himachal Pradesh',
        status: 'Open for Booking',
        dates: 'Jul 05, Jul 12, Jul 19, Jul 26',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹7,999'
    },
    {
        trekId: 'uk-23',
        title: 'Pindari Glacier',
        meta: '6 Days • 12,300 ft',
        region: 'Uttarakhand',
        status: 'Open for Booking',
        dates: 'Oct 03, Oct 10, Oct 17, Oct 24',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹8,499'
    }
];

const GEAR_CHECKLIST = [
    { id: 'gear-1', label: 'Ankle-Support Waterproof Trekking Shoes', note: 'Broken-in grip sole' },
    { id: 'gear-2', label: '3-Layer Cold Weather System', note: 'Thermal, fleece, wind/rain shell' },
    { id: 'gear-3', label: 'Padded Down / Winter Jacket', note: 'Essential for high & winter camps' },
    { id: 'gear-4', label: '2x Reusable Water Bottles / Hydration', note: 'Minimum 2L trail capacity' },
    { id: 'gear-5', label: 'Headlamp + Spare Batteries', note: 'Early summit & camp visibility' },
    { id: 'gear-6', label: 'UV Sunglasses, Sun Cap & Sunscreen', note: 'High-altitude glare protection' },
    { id: 'gear-7', label: 'Quick-Dry Trek Pants & Wool Socks', note: 'Extra dry pair in waterproof bag' },
    { id: 'gear-8', label: 'Valid Govt ID + Personal Meds', note: 'Permit ID & doctor-approved kit' }
];

const FAQS = [
    {
        cat: 'booking-pickup',
        q: 'Where and at what time does reporting take place?',
        a: 'Group reporting and scheduled pickup take place at Dehradun Railway Station at 6:30 AM before road movement toward the mountain base. Exact day-by-day details are listed inside each destination itinerary modal and batch schedule.'
    },
    {
        cat: 'booking-pickup',
        q: 'How do I book a trek or request a custom group batch?',
        a: 'You can click any Book on WhatsApp button, use the Request Callback form on this page, or message Sanoj Rana directly on +91 7579264714 to check live batch availability or plan a private/group departure.'
    },
    {
        cat: 'safety-weather',
        q: 'How do you handle high altitude, SpO2 checks, and bad weather?',
        a: 'Our local Pahadi trail leaders monitor SpO2 and pulse regularly, pace ascents sensibly, carry emergency oxygen, and may adjust daily schedules or camps if mountain weather or forest regulations require.'
    },
    {
        cat: 'safety-weather',
        q: 'Are forest and route permits managed for us?',
        a: 'Applicable forest and route permits are coordinated as part of expedition operations, subject to local authority rules, weather windows, and valid government ID submitted by trekkers.'
    },
    {
        cat: 'gear-fitness',
        q: 'What fitness level is needed before joining a Himalayan trek?',
        a: 'Beginners and regular walkers can prepare comfortably by building steady walking stamina, uphill endurance, and basic cardio fitness several weeks prior to departure, matching the trek to its altitude and duration.'
    },
    {
        cat: 'gear-fitness',
        q: 'What camping equipment is provided on the trail?',
        a: 'Shared high-altitude expedition equipment—such as weather-resistant tents, sleeping bags rated for cold camps, and hot Pahadi meals on route—is provided as specified for each trek.'
    },
    {
        cat: 'payments-policies',
        q: 'What do starting prices include and exclude?',
        a: 'Listed prices are starting package fares covering guided trail support, camp/lodge stays as per itinerary, trail meals, and shared camp gear. Travel to/from Dehradun, personal shoes/apparel, and personal emergencies are excluded.'
    },
    {
        cat: 'payments-policies',
        q: 'Where can I review your Terms, Privacy, and Cancellation rules?',
        a: 'You can open Terms & Conditions, Privacy Policy, and Cancellation & Refund anytime from the Policies links in the footer.'
    }
];

const POLICIES = {
    terms: {
        title: 'Terms & Conditions',
        blocks: [
            'Himalayan Snow Horizon organizes guided mountain treks and yatras across Uttarakhand and Himachal Pradesh, founded by Sanoj Rana.',
            'All mountain schedules, summit pushes, and camp locations remain subject to weather conditions, trail safety assessments, and forest/local authority regulations.',
            'Trekkers must carry valid government photo identification and disclose relevant medical conditions prior to departure.'
        ]
    },
    privacy: {
        title: 'Privacy Policy',
        blocks: [
            'Information shared via callback forms, email, or WhatsApp (such as name, phone number, preferred trek, dates, and group details) is used solely to coordinate enquiries, batch schedules, and expedition logistics.',
            'We do not sell personal contact details to unrelated third-party marketers.'
        ]
    },
    cancellation: {
        title: 'Cancellation & Refund Policy',
        blocks: [
            'Batch confirmations, date shifts, cancellations, or weather/permit adjustments are coordinated directly with our coordinator desk (+91 7579264714 / himalayansnowhorizon2026@gmail.com) based on advance permit, transport, and camp commitments.',
            'If a route is modified or halted due to severe weather or government restrictions, safety and ground feasibility take priority.'
        ]
    }
};
