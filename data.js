const DESTINATIONS = [
    // ==================== UTTARAKHAND (37) ====================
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
        image: '1.jpg',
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
        name: 'Valley of Flowers',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Monsoon',
        duration: '6 Days',
        altitude: '14,100 ft',
        baseCamp: 'Govindghat / Ghangaria',
        price: '₹8,999',
        image: '2.jpg',
        tagline: 'UNESCO high-altitude alpine meadow valley famous for monsoon wildflowers.',
        highlights: 'Pushpawati river valley, seasonal Himalayan flora, and serene mountain meadows.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath / Pipalkoti', desc: '6:30 AM reporting at Dehradun Railway Station and drive along the river valleys.' },
            { day: 'Day 2', title: 'Drive to Govindghat & Trek to Ghangaria', desc: 'Reach Govindghat and hike up to Ghangaria base.' },
            { day: 'Day 3', title: 'Valley of Flowers Trek', desc: 'Explore the high alpine meadow valley and return to Ghangaria.' },
            { day: 'Day 4', title: 'Optional Second Valley Trail / Rest', desc: 'Flexible meadow walk or acclimatization day.' },
            { day: 'Day 5', title: 'Ghangaria to Govindghat & Joshimath', desc: 'Descend to Govindghat and drive back toward Joshimath / Pipalkoti.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-03',
        name: 'Chopta – Chandrashila – Tungnath (with Deoriatal)',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '5 Days',
        altitude: '13,100 ft',
        baseCamp: 'Sari / Chopta',
        price: '₹5,999',
        image: '3.jpg',
        tagline: 'Reflection lake Deoria Tal and Tungnath–Chandrashila ridge sunrise.',
        highlights: 'Chaukhamba reflections at Deoria Tal, Tungnath temple trail, and Chandrashila summit.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sari & Deoria Tal', desc: '6:30 AM reporting at Dehradun Railway Station, drive to Sari, and hike to Deoria Tal.' },
            { day: 'Day 2', title: 'Deoria Tal to Chopta via Sari', desc: 'Descend to Sari and drive up to Chopta.' },
            { day: 'Day 3', title: 'Tungnath & Chandrashila Summit', desc: 'Climb past Tungnath to Chandrashila peak for panoramic Himalayan views.' },
            { day: 'Day 4', title: 'Chopta Meadows & Ridge Walk', desc: 'Explore high ridges and camp.' },
            { day: 'Day 5', title: 'Chopta to Dehradun', desc: 'Scenic return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-04',
        name: 'Brahmatal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '6 Days',
        altitude: '12,250 ft',
        baseCamp: 'Lohajung',
        price: '₹7,299',
        image: '4.jpg',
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
        id: 'uk-05',
        name: 'Kuari Pass',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '6 Days',
        altitude: '12,516 ft',
        baseCamp: 'Joshimath / Ghat',
        price: '₹8,499',
        image: '5.jpg',
        tagline: 'Historic high-ridge pass facing Nanda Devi, Kamet, and Dronagiri.',
        highlights: 'Gorson Bugyal meadows, Khullara camp, and sweeping Garhwal & Kumaon massif views.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath', desc: '6:30 AM reporting at Dehradun Railway Station and scenic mountain drive.' },
            { day: 'Day 2', title: 'Joshimath to Gulling / Tugasi', desc: 'Drive to trailhead and hike up to the forest camp.' },
            { day: 'Day 3', title: 'Gulling to Khullara', desc: 'Ascend through oak and rhododendron woods to Khullara campsite.' },
            { day: 'Day 4', title: 'Khullara to Kuari Pass & Return', desc: 'Traverse Gorson Bugyal to Kuari Pass for grand peak views and return.' },
            { day: 'Day 5', title: 'Descend to Joshimath', desc: 'Hike down to the roadhead and return to Joshimath.' },
            { day: 'Day 6', title: 'Joshimath to Dehradun', desc: 'Full-day scenic return to Dehradun.' }
        ]
    },
    {
        id: 'uk-06',
        name: 'Har Ki Dun',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '11,700 ft',
        baseCamp: 'Sankri',
        price: '₹7,999',
        image: '6.jpg',
        tagline: 'Cradle-shaped ancient valley beneath Swargarohini peaks.',
        highlights: 'Osla heritage village, Tons river valley, and sweeping views of Hata peak and Swargarohini.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sankri', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Sankri.' },
            { day: 'Day 2', title: 'Sankri to Pauni Garaat / Seema', desc: 'Drive to Taluka and hike along the river to camp.' },
            { day: 'Day 3', title: 'Seema to Kalkattiyadhar / Har Ki Dun', desc: 'Trek past Osla into the scenic Har Ki Dun valley.' },
            { day: 'Day 4', title: 'Explore Har Ki Dun & Jaundhar Glacier View', desc: 'Day hike around the valley floor and viewpoints.' },
            { day: 'Day 5', title: 'Har Ki Dun to Seema / Pauni', desc: 'Begin return trek through the valley.' },
            { day: 'Day 6', title: 'Return to Sankri', desc: 'Hike back to Sankri village.' },
            { day: 'Day 7', title: 'Sankri to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-07',
        name: 'Dayara Bugyal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '5 Days',
        altitude: '12,057 ft',
        baseCamp: 'Raithal / Barsu',
        price: '₹5,999',
        image: '7.jpg',
        tagline: 'Vast rolling alpine meadows beneath Draupadi Ka Danda and Srikanth.',
        highlights: 'Barnala talab, endless undulating bugyals, and crisp sunrise views over Gangotri range peaks.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Raithal / Barsu', desc: '6:30 AM reporting at Dehradun Railway Station and drive via Uttarkashi.' },
            { day: 'Day 2', title: 'Trek to Gui / Barnala Camp', desc: 'Climb through shaded forest trails up to meadow camp.' },
            { day: 'Day 3', title: 'Dayara Bugyal Top & Back', desc: 'Explore the expansive alpine meadows and ridge viewpoints.' },
            { day: 'Day 4', title: 'Descend to Village', desc: 'Trek down to roadhead village.' },
            { day: 'Day 5', title: 'Return to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-08',
        name: 'Phulara Ridge',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '6 Days',
        altitude: '12,100 ft',
        baseCamp: 'Sankri',
        price: '₹7,499',
        image: '8.jpg',
        tagline: 'Continuous high ridge walk with wide valley vistas on both sides.',
        highlights: 'Taluka and Seema trail, open ridge traverse, and Pushtara camp.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sankri', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Sankri.' },
            { day: 'Day 2', title: 'Sankri to Taluka / Seema', desc: 'Drive to roadhead and hike along the Tons valley.' },
            { day: 'Day 3', title: 'Seema to Pushtara', desc: 'Ascend through forest to Pushtara camp.' },
            { day: 'Day 4', title: 'Phulara Ridge Traverse & Return', desc: 'Walk along the broad ridge for 360° valley views.' },
            { day: 'Day 5', title: 'Descend to Sankri', desc: 'Trek back to Sankri.' },
            { day: 'Day 6', title: 'Sankri to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-09',
        name: 'Gulabi Kantha',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '6 Days',
        altitude: '12,400 ft',
        baseCamp: 'Hanumanchatti / Kandola',
        price: '₹7,299',
        image: '9.jpg',
        tagline: 'Quiet Yamuna valley ridge trail with clear autumn mountain views.',
        highlights: 'Kandola meadow, peaceful forest trail, and views of Bandarpoonch.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Barkot / Hanumanchatti', desc: '6:30 AM reporting at Dehradun Railway Station and drive toward Yamuna valley.' },
            { day: 'Day 2', title: 'Hike to Kandola Camp', desc: 'Climb through forest trail to Kandola.' },
            { day: 'Day 3', title: 'Ascend to Gulabi Kantha Ridge', desc: 'Reach high ridge camp with wide peak views.' },
            { day: 'Day 4', title: 'Ridge Morning & Descent', desc: 'Enjoy morning views and begin descent.' },
            { day: 'Day 5', title: 'Return to Roadhead', desc: 'Complete trail walk to pickup point.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-10',
        name: 'Ali Bedni Bugyal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '6 Days',
        altitude: '11,500 ft',
        baseCamp: 'Lohajung / Wan',
        price: '₹7,499',
        image: '10.jpg',
        tagline: 'Vast rolling alpine bugyals facing the Eastern Garhwal peaks.',
        highlights: 'Ali Bugyal and Bedni Bugyal meadows, crisp autumn air, and Mt. Trishul views.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Lohajung', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Lohajung.' },
            { day: 'Day 2', title: 'Lohajung to Ali Bugyal', desc: 'Climb into the expansive Ali Bugyal meadow.' },
            { day: 'Day 3', title: 'Ali Bugyal to Bedni Bugyal', desc: 'Walk across interconnected meadows to Bedni Bugyal.' },
            { day: 'Day 4', title: 'Bedni Exploration & Descent', desc: 'Enjoy mountain views and begin return walk.' },
            { day: 'Day 5', title: 'Return to Lohajung', desc: 'Descend back to Lohajung.' },
            { day: 'Day 6', title: 'Lohajung to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-11',
        name: 'Pangarchulla Peak',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '15,069 ft',
        baseCamp: 'Joshimath',
        price: '₹11,999',
        image: '11.jpg',
        tagline: 'Demanding snow-and-rock summit climb above Khullara and Gorson.',
        highlights: 'Steep snow couloir push, high-altitude endurance, and 360° views of Nanda Devi and Hathi Ghodi.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Joshimath.' },
            { day: 'Day 2', title: 'Joshimath to Gulling', desc: 'Drive to trailhead and hike to Gulling.' },
            { day: 'Day 3', title: 'Gulling to Khullara', desc: 'Ascend through forest to Khullara camp.' },
            { day: 'Day 4', title: 'Khullara to Upper Camp', desc: 'Move camp closer to the upper ridge and acclimatize.' },
            { day: 'Day 5', title: 'Pangarchulla Summit & Return', desc: 'Pre-dawn summit climb to 15,069 ft and return to camp.' },
            { day: 'Day 6', title: 'Descend to Joshimath', desc: 'Hike down to roadhead and drive to Joshimath.' },
            { day: 'Day 7', title: 'Joshimath to Dehradun', desc: 'Return to Dehradun.' }
        ]
    },
    {
        id: 'uk-12',
        name: 'Gaumukh Tapovan',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '14,600 ft',
        baseCamp: 'Gangotri',
        price: '₹10,999',
        image: '12.jpg',
        tagline: 'Sacred source of the Ganga and high alpine meadows below Shivling.',
        highlights: 'Chirbasa and Bhojbasa trail, Gaumukh glacier snout, and close views of Mt. Shivling.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Uttarkashi', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Uttarkashi.' },
            { day: 'Day 2', title: 'Uttarkashi to Gangotri', desc: 'Drive to Gangotri and complete registration and briefing.' },
            { day: 'Day 3', title: 'Gangotri to Chirbasa', desc: 'Trek along the Bhagirathi river gorge to Chirbasa.' },
            { day: 'Day 4', title: 'Chirbasa to Bhojbasa', desc: 'Ascend to Bhojbasa with views of Bhagirathi peaks.' },
            { day: 'Day 5', title: 'Bhojbasa – Gaumukh – Tapovan', desc: 'Visit Gaumukh and ascend to Tapovan.' },
            { day: 'Day 6', title: 'Tapovan to Gangotri', desc: 'Descend back to Gangotri.' },
            { day: 'Day 7', title: 'Gangotri to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-13',
        name: 'Bali Pass',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '8 Days',
        altitude: '16,200 ft',
        baseCamp: 'Sankri',
        price: '₹14,499',
        image: '13.jpg',
        tagline: 'Thrilling crossover pass linking Yamunotri valley with Har Ki Dun / Ruinsara.',
        highlights: 'Ruinsara Tal, steep pass ascent, and dramatic views of Bandarpoonch and Kalanag.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sankri', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Sankri.' },
            { day: 'Day 2', title: 'Sankri to Seema', desc: 'Drive to roadhead and trek along the river.' },
            { day: 'Day 3', title: 'Seema to Ruinsara Tal', desc: 'Hike up to the serene Ruinsara Tal campsite.' },
            { day: 'Day 4', title: 'Acclimatization / Odari Camp', desc: 'Rest and acclimatize or advance toward Odari.' },
            { day: 'Day 5', title: 'Odari to Bali Pass Base', desc: 'Ascend to the high camp below Bali Pass.' },
            { day: 'Day 6', title: 'Cross Bali Pass (16,200 ft) to Lower Camp', desc: 'Early pass crossing and descent to camp on the far side.' },
            { day: 'Day 7', title: 'Descend to Yamunotri / Jankichatti', desc: 'Complete descent out of the high pass.' },
            { day: 'Day 8', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-14',
        name: 'Nag Tibba',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '2 Days',
        altitude: '9,915 ft',
        baseCamp: 'Pantwari',
        price: '₹2,999',
        image: '14.jpg',
        tagline: 'Quick weekend high-point escape overlooking Bandarpoonch and Swargarohini.',
        highlights: 'Pantwari trailhead, ridge camp, and crisp weekend snow or clear ridge views.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Pantwari & Nag Tibba Base', desc: '6:30 AM reporting at Dehradun Railway Station, drive to Pantwari, and trek to base camp.' },
            { day: 'Day 2', title: 'Nag Tibba Summit & Return to Dehradun', desc: 'Morning summit push to 9,915 ft followed by descent and drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-15',
        name: 'Kedartal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '7 Days',
        altitude: '15,500 ft',
        baseCamp: 'Gangotri',
        price: '₹10,499',
        image: '15.jpg',
        tagline: 'Steep glacial lake trek above Gangotri reflecting Thalay Sagar peaks.',
        highlights: 'Bhojkharak and Kedar Kharaks, boulder climb, and high glacial lake at 15,500 ft.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Uttarkashi', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Uttarkashi.' },
            { day: 'Day 2', title: 'Uttarkashi to Gangotri', desc: 'Drive to Gangotri and acclimatize.' },
            { day: 'Day 3', title: 'Gangotri to Bhojkharak', desc: 'Climb above Gangotri to Bhojkharak camp.' },
            { day: 'Day 4', title: 'Bhojkharak to Kedar Kharaks', desc: 'Ascend through alpine terrain to Kedar Kharaks.' },
            { day: 'Day 5', title: 'Kedartal Lake & Return to Camp', desc: 'Reach Kedartal lake for peak views and return.' },
            { day: 'Day 6', title: 'Descend to Gangotri', desc: 'Trek back down to Gangotri.' },
            { day: 'Day 7', title: 'Gangotri to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-16',
        name: 'Roopkund',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '8 Days',
        altitude: '15,750 ft',
        baseCamp: 'Lohajung',
        price: '₹13,999',
        image: '16.jpg',
        tagline: 'Iconic high-altitude glacial lake beneath Trishul and Nanda Ghunti.',
        highlights: 'Ali Bugyal and Bedni Bugyal meadows, Junargali ridge, and high glacial lake basin.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Lohajung', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Lohajung.' },
            { day: 'Day 2', title: 'Lohajung to Ali Bugyal', desc: 'Trek up to the vast Ali Bugyal meadow.' },
            { day: 'Day 3', title: 'Ali Bugyal to Patar Nachuni', desc: 'Traverse Bedni and Patar Nachuni camps.' },
            { day: 'Day 4', title: 'Patar Nachuni to Bhagwabasa', desc: 'Ascend to the high glacial camp at Bhagwabasa.' },
            { day: 'Day 5', title: 'Roopkund Lake & Return to Patar Nachuni', desc: 'Climb via Junargali to Roopkund (15,750 ft) and descend.' },
            { day: 'Day 6', title: 'Patar Nachuni to Lohajung', desc: 'Descend back toward the roadhead.' },
            { day: 'Day 7', title: 'Lohajung to Rudraprayag / Transit', desc: 'Begin return drive.' },
            { day: 'Day 8', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-17',
        name: 'Pindari Glacier',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '6 Days',
        altitude: '12,300 ft',
        baseCamp: 'Khati / Song',
        price: '₹8,499',
        image: '17.jpg',
        tagline: 'Accessible Kumaon glacier trek with waterfalls and snow peaks.',
        highlights: 'Khati village, Dwali confluence, and Pindari glacier zero point.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Kumaon Transit', desc: '6:30 AM reporting at Dehradun Railway Station and travel toward Kumaon base.' },
            { day: 'Day 2', title: 'Drive to Song & Trek to Khati', desc: 'Start trekking along the Pindar valley.' },
            { day: 'Day 3', title: 'Khati to Dwali', desc: 'Hike beside the Pindar river to Dwali.' },
            { day: 'Day 4', title: 'Dwali to Pindari Glacier Zero Point & Return', desc: 'Visit the glacier viewpoint and return to camp.' },
            { day: 'Day 5', title: 'Descend to Roadhead', desc: 'Trek back to vehicle pickup point.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Return journey to Dehradun.' }
        ]
    },
    {
        id: 'uk-18',
        name: 'Ruinsara Tal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '7 Days',
        altitude: '11,800 ft',
        baseCamp: 'Sankri',
        price: '₹8,999',
        image: '18.jpg',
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
        id: 'uk-19',
        name: 'Gorson Bugyal',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '4 Days',
        altitude: '10,000 ft',
        baseCamp: 'Joshimath / Auli',
        price: '₹5,499',
        image: '19.jpg',
        tagline: 'Oak and conifer meadow trail above Auli with wide peak panoramas.',
        highlights: 'Auli ridge, Gorson meadow, and views of Nanda Devi and Kamet.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Joshimath.' },
            { day: 'Day 2', title: 'Joshimath to Auli & Gorson Bugyal', desc: 'Head to Auli and hike up to Gorson meadow.' },
            { day: 'Day 3', title: 'Gorson Meadow & Return to Joshimath', desc: 'Enjoy morning peak views and descend.' },
            { day: 'Day 4', title: 'Joshimath to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-20',
        name: 'Dodital',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '6 Days',
        altitude: '10,850 ft',
        baseCamp: 'Sangamchatti / Agoda',
        price: '₹7,499',
        image: '20.jpg',
        tagline: 'Emerald forest lake Dodital in Uttarkashi surrounded by oak and pine.',
        highlights: 'Agoda and Majhi camps, peaceful lake trail, and Garhwal forest scenery.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Sangamchatti', desc: '6:30 AM reporting at Dehradun Railway Station and drive via Uttarkashi.' },
            { day: 'Day 2', title: 'Sangamchatti to Agoda / Majhi', desc: 'Hike up through forest trail to camp.' },
            { day: 'Day 3', title: 'Trek to Dodital Lake', desc: 'Reach the serene Dodital lake campsite.' },
            { day: 'Day 4', title: 'Around Dodital Lake', desc: 'Relax by the lake or hike to nearby ridge viewpoints.' },
            { day: 'Day 5', title: 'Dodital to Sangamchatti', desc: 'Descend back to the roadhead.' },
            { day: 'Day 6', title: 'Sangamchatti to Dehradun', desc: 'Drive back to Dehradun.' }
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
        image: '21.jpg',
        tagline: 'Historic ridge trail linking Ghansali and Kedarnath valleys.',
        highlights: 'Traditional stone paths, high ridge pastures, and views of Kedarnath and Chaukhamba.',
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
        name: 'Kagbhusandi Lake',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '7 Days',
        altitude: '14,300 ft',
        baseCamp: 'Govindghat / Bhyundar',
        price: '₹10,499',
        image: '22.jpg',
        tagline: 'High-altitude emerald lake trail in the Chamoli range.',
        highlights: 'Rajkharak camp, rugged alpine trail, and secluded glacial lake.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath / Pipalkoti', desc: '6:30 AM reporting at Dehradun Railway Station and drive up the valley.' },
            { day: 'Day 2', title: 'Drive to Govindghat & Trek to Bhyundar / Camp', desc: 'Begin trail ascent.' },
            { day: 'Day 3', title: 'Ascend to Rajkharak', desc: 'Climb above treeline to Rajkharak camp.' },
            { day: 'Day 4', title: 'Kagbhusandi Lake & Return', desc: 'Hike to the high lake at 14,300 ft and return to camp.' },
            { day: 'Day 5', title: 'Descend toward Valley Base', desc: 'Begin return descent.' },
            { day: 'Day 6', title: 'Return to Govindghat & Drive', desc: 'Complete trek and start return drive.' },
            { day: 'Day 7', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-23',
        name: 'Panchachuli Base Camp',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '7 Days',
        altitude: '13,970 ft',
        baseCamp: 'Munsiyari',
        price: '₹9,999',
        image: '25.jpg',
        tagline: 'Kumaon trek facing the five dramatic peaks of Panchachuli.',
        highlights: 'Munsiyari base, Darkot trail, and close views of the Panchachuli massif.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Kumaon / Munsiyari Route', desc: '6:30 AM reporting at Dehradun Railway Station and begin travel toward Munsiyari.' },
            { day: 'Day 2', title: 'Arrive Munsiyari & Acclimatize', desc: 'Rest and complete local briefing.' },
            { day: 'Day 3', title: 'Drive to Trailhead & Trek to Camp', desc: 'Start trek toward Panchachuli valley.' },
            { day: 'Day 4', title: 'Ascend to Base Camp', desc: 'Reach high camp facing the peaks.' },
            { day: 'Day 5', title: 'Base Camp Morning & Descent', desc: 'Enjoy sunrise views and descend to lower camp.' },
            { day: 'Day 6', title: 'Return to Munsiyari', desc: 'Complete trek out to Munsiyari.' },
            { day: 'Day 7', title: 'Return to Dehradun', desc: 'Travel back to Dehradun.' }
        ]
    },
    {
        id: 'uk-24',
        name: 'Nanda Devi Base Camp (Milam Glacier)',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '8 Days',
        altitude: '13,800 ft',
        baseCamp: 'Munsiyari',
        price: '₹13,499',
        image: '26.jpg',
        tagline: 'Historic Johar valley route along the Gori Ganga river toward Milam.',
        highlights: 'Martoli and Burfu villages, high glacial valley, and remote Kumaon heritage.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Munsiyari Route', desc: '6:30 AM reporting at Dehradun Railway Station and start journey toward Munsiyari.' },
            { day: 'Day 2', title: 'Arrive Munsiyari & Acclimatize', desc: 'Prepare permits and rest.' },
            { day: 'Day 3', title: 'Trek into Gori Ganga Gorge', desc: 'Hike toward Lilam / Bugdiar.' },
            { day: 'Day 4', title: 'Trek to Martoli / Burfu', desc: 'Walk along the historic Johar trail.' },
            { day: 'Day 5', title: 'Trek to Milam Glacier & Return', desc: 'Reach upper glacier zone and return to camp.' },
            { day: 'Day 6', title: 'Descend toward Munsiyari', desc: 'Hike back out of the valley.' },
            { day: 'Day 7', title: 'Begin Return Transit', desc: 'Drive down from Munsiyari.' },
            { day: 'Day 8', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-25',
        name: 'Kedarnath Dham',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '5 Days',
        altitude: '11,755 ft',
        baseCamp: 'Guptkashi / Sonprayag / Gaurikund',
        price: '₹8,999',
        image: '28.jpg',
        tagline: 'Guided Char Dham yatra to Kedarnath with structured pacing.',
        highlights: 'Mandakini valley route, Gaurikund–Kedarnath trail, and high-altitude safety support.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Rudraprayag / Guptkashi', desc: '6:30 AM reporting at Dehradun Railway Station and drive up the valley.' },
            { day: 'Day 2', title: 'Proceed to Sonprayag / Gaurikund & Trek to Kedarnath', desc: 'Complete yatra formalities and trek to Kedarnath.' },
            { day: 'Day 3', title: 'Kedarnath Darshan & Return toward Base', desc: 'Morning darshan and descend toward Gaurikund / Guptkashi.' },
            { day: 'Day 4', title: 'Return Drive toward Rudraprayag / Rishikesh', desc: 'Scenic drive along the river.' },
            { day: 'Day 5', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-26',
        name: 'Badrinath Dham',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '5 Days',
        altitude: '10,827 ft',
        baseCamp: 'Joshimath / Badrinath',
        price: '₹8,499',
        image: '29.jpg',
        tagline: 'Alaknanda valley pilgrimage route to Badrinath Dham.',
        highlights: 'Joshimath corridor, Badrinath temple, and nearby Mana valley highlights.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Rudraprayag / Joshimath', desc: '6:30 AM reporting at Dehradun Railway Station and drive along the Alaknanda.' },
            { day: 'Day 2', title: 'Drive to Badrinath & Mana', desc: 'Travel to Badrinath Dham and explore nearby Mana.' },
            { day: 'Day 3', title: 'Badrinath Darshan & Drive toward Joshimath / Pipalkoti', desc: 'Morning darshan and descend to lower elevation.' },
            { day: 'Day 4', title: 'Drive toward Srinagar / Rishikesh', desc: 'Continue return journey along the highway.' },
            { day: 'Day 5', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-27',
        name: 'Gangotri Dham',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '4 Days',
        altitude: '10,200 ft',
        baseCamp: 'Uttarkashi / Harsil',
        price: '₹6,999',
        image: '30.jpg',
        tagline: 'Scenic Bhagirathi valley yatra to Gangotri temple.',
        highlights: 'Uttarkashi, Harsil deodar belt, and Gangotri Dham.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Uttarkashi', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Uttarkashi.' },
            { day: 'Day 2', title: 'Uttarkashi to Gangotri & Back to Harsil / Uttarkashi', desc: 'Visit Gangotri Dham and return to comfortable stay.' },
            { day: 'Day 3', title: 'Harsil / Uttarkashi Exploration', desc: 'Relax by the Bhagirathi river and local valleys.' },
            { day: 'Day 4', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-28',
        name: 'Yamunotri Dham',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '4 Days',
        altitude: '10,804 ft',
        baseCamp: 'Barkot / Jankichatti',
        price: '₹6,999',
        image: '31.jpg',
        tagline: 'Western Garhwal pilgrimage route to the source of Yamuna.',
        highlights: 'Barkot, Jankichatti trail, and Yamunotri Dham.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Barkot', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Barkot.' },
            { day: 'Day 2', title: 'Drive to Jankichatti, Trek to Yamunotri & Return', desc: 'Complete Yamunotri darshan and return toward Barkot.' },
            { day: 'Day 3', title: 'Barkot Rest & Valley Walk', desc: 'Relaxed day in the Yamuna valley.' },
            { day: 'Day 4', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-29',
        name: 'Hemkund Sahib',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Monsoon',
        duration: '6 Days',
        altitude: '15,200 ft',
        baseCamp: 'Govindghat / Ghangaria',
        price: '₹8,999',
        image: '32.jpg',
        tagline: 'High-altitude glacial lake gurudwara trek above Ghangaria.',
        highlights: 'Steady stone-step climb, high glacial lake, and Chamoli mountain scenery.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath / Pipalkoti', desc: '6:30 AM reporting at Dehradun Railway Station and mountain drive.' },
            { day: 'Day 2', title: 'Drive to Govindghat & Trek to Ghangaria', desc: 'Reach Govindghat and hike to Ghangaria.' },
            { day: 'Day 3', title: 'Hemkund Sahib Trek & Return', desc: 'Climb to Hemkund Sahib and return to Ghangaria.' },
            { day: 'Day 4', title: 'Ghangaria to Govindghat & Joshimath', desc: 'Descend and drive back toward Joshimath.' },
            { day: 'Day 5', title: 'Drive toward Rudraprayag / Rishikesh', desc: 'Continue return journey.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-30',
        name: 'Adi Kailash & Om Parvat',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '6 Days',
        altitude: '15,500 ft',
        baseCamp: 'Dharchula / Pithoragarh',
        price: '₹19,999',
        image: '33.jpg',
        tagline: 'High-altitude spiritual circuit across Kumaon’s border valleys.',
        highlights: 'Gunji, Adi Kailash, Parvati Sarovar, and Om Parvat viewpoint.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Pithoragarh / Dharchula Route', desc: '6:30 AM reporting at Dehradun Railway Station and begin journey.' },
            { day: 'Day 2', title: 'Drive toward Dharchula / Gunji', desc: 'Travel through high river valleys.' },
            { day: 'Day 3', title: 'Adi Kailash & Parvati Sarovar Darshan', desc: 'Visit sacred Adi Kailash and Parvati Sarovar.' },
            { day: 'Day 4', title: 'Om Parvat Darshan', desc: 'Visit the Om Parvat viewpoint and return toward base.' },
            { day: 'Day 5', title: 'Return Drive toward Base', desc: 'Descend along the mountain highway.' },
            { day: 'Day 6', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-31',
        name: 'Mussoorie',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '3 Days',
        altitude: '6,580 ft',
        baseCamp: 'Mussoorie / Landour',
        price: '₹4,999',
        image: '34.jpg',
        tagline: 'Classic Garhwal hill station escape close to Dehradun.',
        highlights: 'Landour ridge walks, Garhwal views, and easy weekend getaway.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Mussoorie', desc: '6:30 AM reporting at Dehradun Railway Station and drive up to Mussoorie.' },
            { day: 'Day 2', title: 'Landour & Ridge Walk', desc: 'Morning walk around Landour and viewpoints.' },
            { day: 'Day 3', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-32',
        name: 'Nainital',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Spring',
        duration: '3 Days',
        altitude: '6,837 ft',
        baseCamp: 'Nainital',
        price: '₹5,499',
        image: '35.jpg',
        tagline: 'Lake town hub in Kumaon with surrounding ridges and viewpoints.',
        highlights: 'Naini lake promenade, surrounding hill ridges, and Kumaon air.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Nainital Route', desc: '6:30 AM reporting at Dehradun Railway Station and travel toward Kumaon.' },
            { day: 'Day 2', title: 'Lake & Ridge Viewpoints', desc: 'Explore Nainital town and surrounding viewpoints.' },
            { day: 'Day 3', title: 'Return to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-33',
        name: 'Rishikesh',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '2 Days',
        altitude: '1,220 ft',
        baseCamp: 'Rishikesh / Tapovan',
        price: '₹3,499',
        image: '36.jpg',
        tagline: 'Ganga valley gateway for outdoor conditioning and river retreats.',
        highlights: 'Ganga ghats, riverside walks, and quick weekend reset near Dehradun.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Rishikesh', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Rishikesh.' },
            { day: 'Day 2', title: 'Riverside Morning & Return to Dehradun', desc: 'Morning walk along the Ganga and return to Dehradun.' }
        ]
    },
    {
        id: 'uk-34',
        name: 'Auli',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '4 Days',
        altitude: '10,000 ft',
        baseCamp: 'Joshimath / Auli',
        price: '₹6,999',
        image: '37.jpg',
        tagline: 'High-altitude alpine slopes and snow views in Chamoli.',
        highlights: 'Nanda Devi & Kamet views, Auli meadow slopes, and winter snow.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Joshimath', desc: '6:30 AM reporting at Dehradun Railway Station and drive to Joshimath.' },
            { day: 'Day 2', title: 'Joshimath to Auli Slopes', desc: 'Spend the day at Auli enjoying snow slopes and peak views.' },
            { day: 'Day 3', title: 'Auli / Gorson Trail & Joshimath', desc: 'Short ridge walk and return to stay.' },
            { day: 'Day 4', title: 'Joshimath to Dehradun', desc: 'Return drive to Dehradun.' }
        ]
    },
    {
        id: 'uk-35',
        name: 'Harsil Valley',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '4 Days',
        altitude: '8,600 ft',
        baseCamp: 'Harsil / Uttarkashi',
        price: '₹6,499',
        image: '38.jpg',
        tagline: 'Apple orchards, pine forests, and calm riverside stays along Bhagirathi.',
        highlights: 'Harsil and Dharali belt, peaceful river valley, and autumn foliage.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Uttarkashi / Harsil', desc: '6:30 AM reporting at Dehradun Railway Station and drive up the Bhagirathi valley.' },
            { day: 'Day 2', title: 'Harsil & Nearby Valley Walks', desc: 'Explore orchards, pine trails, and riverbanks.' },
            { day: 'Day 3', title: 'Scenic Valley Excursion', desc: 'Relaxed mountain day in Harsil.' },
            { day: 'Day 4', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },
    {
        id: 'uk-36',
        name: 'Munsiyari',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Autumn',
        duration: '5 Days',
        altitude: '7,200 ft',
        baseCamp: 'Munsiyari',
        price: '₹7,999',
        image: '39.jpg',
        tagline: 'Base hub for Panchachuli and Johar valley explorations.',
        highlights: 'Panchachuli views, Khaliya top walk, and Kumaon mountain culture.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Kumaon Route', desc: '6:30 AM reporting at Dehradun Railway Station and begin travel toward Munsiyari.' },
            { day: 'Day 2', title: 'Arrive Munsiyari', desc: 'Settle in and enjoy views of Panchachuli.' },
            { day: 'Day 3', title: 'Khaliya Top / Local Ridge Walk', desc: 'Day hike for wide Kumaon peak vistas.' },
            { day: 'Day 4', title: 'Munsiyari & Begin Return', desc: 'Morning views and drive toward lower hills.' },
            { day: 'Day 5', title: 'Return to Dehradun', desc: 'Arrive in Dehradun.' }
        ]
    },
    {
        id: 'uk-37',
        name: 'Jim Corbett National Park',
        region: 'uttarakhand',
        regionLabel: 'Uttarakhand',
        season: 'Winter',
        duration: '3 Days',
        altitude: '2,000 ft',
        baseCamp: 'Ramnagar / Dhikuli',
        price: '₹6,499',
        image: '40.jpg',
        tagline: 'Foothill forest and wildlife sanctuary circuit in Uttarakhand.',
        highlights: 'Sal forests, riverbeds, and guided safari/nature outings.',
        days: [
            { day: 'Day 1', title: 'Dehradun to Ramnagar / Corbett', desc: '6:30 AM reporting at Dehradun Railway Station and travel to Corbett belt.' },
            { day: 'Day 2', title: 'Forest Zone Outing', desc: 'Morning & afternoon nature outing in the reserve zone.' },
            { day: 'Day 3', title: 'Return to Dehradun', desc: 'Drive back to Dehradun.' }
        ]
    },

    // ==================== HIMACHAL PRADESH (23) ====================
    {
        id: 'hp-38',
        name: 'Hampta Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '5 Days',
        altitude: '14,100 ft',
        baseCamp: 'Manali / Jobra',
        price: '₹7,999',
        image: '41.jpg',
        tagline: 'Dramatic contrast from lush Kullu green meadows to barren Lahaul & Chandratal.',
        highlights: 'Chika and Balu Ka Ghera camps, pass crossing, and optional Chandratal lake visit.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Jobra to Chika', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start and hike to Chika.' },
            { day: 'Day 2', title: 'Chika to Balu Ka Ghera', desc: 'Hike alongside the Rani nallah stream to Balu Ka Ghera.' },
            { day: 'Day 3', title: 'Cross Hampta Pass to Shea Goru', desc: 'Ascend to 14,100 ft pass and descend into the Lahaul side.' },
            { day: 'Day 4', title: 'Shea Goru to Chatru & Chandratal', desc: 'Descend to Chatru and visit Chandratal subject to road/weather.' },
            { day: 'Day 5', title: 'Return via Rohtang / Atal Tunnel', desc: 'Return toward Manali and onward journey.' }
        ]
    },
    {
        id: 'hp-39',
        name: 'Bhrigu Lake',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '4 Days',
        altitude: '14,009 ft',
        baseCamp: 'Gulaba / Manali',
        price: '₹6,499',
        image: '42.jpg',
        tagline: 'Rapid alpine meadow climb above Manali overlooking Pir Panjal & Dhauladhar.',
        highlights: 'Rolla meadow camp, fast elevation gain, and high glacial lake views.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Gulaba to Rolla', desc: '6:30 AM reporting at Dehradun Railway Station for coordinated batch start and hike to Rolla.' },
            { day: 'Day 2', title: 'Rolla to Bhrigu Lake & Return', desc: 'Climb to 14,009 ft Bhrigu Lake for wide mountain panoramas and return to camp.' },
            { day: 'Day 3', title: 'Descend to Gulaba & Base', desc: 'Hike down through open meadows to roadhead.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward base/Dehradun.' }
        ]
    },
    {
        id: 'hp-40',
        name: 'Shimla',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '3 Days',
        altitude: '7,238 ft',
        baseCamp: 'Shimla',
        price: '₹5,499',
        image: '43.jpg',
        tagline: 'Historic Himachal ridge town and mountain rail hub.',
        highlights: 'Ridge walks, cedar trails, and hill station views.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel to Shimla', desc: '6:30 AM reporting at Dehradun Railway Station and journey toward Shimla.' },
            { day: 'Day 2', title: 'Shimla Ridge & Local Walk', desc: 'Explore Shimla viewpoints and surrounding walks.' },
            { day: 'Day 3', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-41',
        name: 'Buran Ghati',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '7 Days',
        altitude: '15,000 ft',
        baseCamp: 'Janglik / Pabbar Valley',
        price: '₹12,999',
        image: '44.jpg',
        tagline: 'Varied high pass featuring waterfalls, Chandranahan lake, and snow descent.',
        highlights: 'Dayara meadow, Chandranahan glacial lake, pass crossing, and thrilling snow slope.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Drive to Janglik', desc: '6:30 AM reporting at Dehradun Railway Station and drive toward Janglik.' },
            { day: 'Day 2', title: 'Janglik to Dayara Camp', desc: 'Ascend through pine and oak forest to Dayara camp.' },
            { day: 'Day 3', title: 'Dayara to Litham', desc: 'Trek along the valley to Litham base camp.' },
            { day: 'Day 4', title: 'Litham to Chandranahan Lake / Dhunda', desc: 'Visit Chandranahan lake and camp below the pass.' },
            { day: 'Day 5', title: 'Cross Buran Ghati Pass to Munshi / Barua', desc: 'Summit the pass at 15,000 ft and descend to camp.' },
            { day: 'Day 6', title: 'Descend to Roadhead', desc: 'Complete trek descent to pickup point.' },
            { day: 'Day 7', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-42',
        name: 'Pin Bhaba Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '8 Days',
        altitude: '15,870 ft',
        baseCamp: 'Kafnu / Mudh',
        price: '₹13,999',
        image: '45.jpg',
        tagline: 'Cross-valley pass from green Bhaba valley into arid Spiti.',
        highlights: 'Kafnu and Mulling camps, high pass crossing, and Pin valley descent.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel to Kafnu Belt', desc: '6:30 AM reporting at Dehradun Railway Station and start journey.' },
            { day: 'Day 2', title: 'Kafnu to Mulling', desc: 'Begin trek up the Bhaba valley.' },
            { day: 'Day 3', title: 'Mulling to Kara', desc: 'Ascend through alpine terrain to Kara.' },
            { day: 'Day 4', title: 'Kara to Pin Bhaba Base', desc: 'Approach camp below the pass.' },
            { day: 'Day 5', title: 'Cross Pin Bhaba Pass to Spiti Side', desc: 'High pass crossing at 15,870 ft.' },
            { day: 'Day 6', title: 'Descend to Mudh (Pin Valley)', desc: 'Reach Mudh village in Spiti.' },
            { day: 'Day 7', title: 'Mudh to Kaza / Exit Route', desc: 'Drive out of Pin valley.' },
            { day: 'Day 8', title: 'Return Journey', desc: 'Complete return trip.' }
        ]
    },
    {
        id: 'hp-43',
        name: 'Pin Parvati Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '11 Days',
        altitude: '17,457 ft',
        baseCamp: 'Barsheni (Parvati Valley)',
        price: '₹24,999',
        image: '46.jpg',
        tagline: 'Iconic high-altitude trans-Himalayan crossing from Parvati Valley into Spiti.',
        highlights: 'Kheerganga, Tunda Bhuj, Mantalai, 17,457 ft pass crossing, and Mud village in Spiti.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Drive to Barsheni', desc: '6:30 AM reporting at Dehradun Railway Station and move toward Barsheni.' },
            { day: 'Day 2', title: 'Barsheni to Kheerganga', desc: 'Begin ascent into the Parvati valley.' },
            { day: 'Day 3', title: 'Kheerganga to Tunda Bhuj', desc: 'Trek through forested valley to Tunda Bhuj.' },
            { day: 'Day 4', title: 'Tunda Bhuj to Thakur Kuan', desc: 'Continue up the river gorge.' },
            { day: 'Day 5', title: 'Thakur Kuan to Mantalai', desc: 'Approach the upper glacier basin.' },
            { day: 'Day 6', title: 'Acclimatization / Base Camp', desc: 'Prepare for the high pass crossing.' },
            { day: 'Day 7', title: 'Cross Pin Parvati Pass to Spiti Camp', desc: 'High pass crossing at 17,457 ft into Spiti.' },
            { day: 'Day 8', title: 'Descend toward Wichkurung Thach', desc: 'Hike down the Spiti side.' },
            { day: 'Day 9', title: 'Wichkurung to Mud Village', desc: 'Reach Mud village in Pin Valley.' },
            { day: 'Day 10', title: 'Mud to Kaza / Exit Transit', desc: 'Drive out of Spiti valley.' },
            { day: 'Day 11', title: 'Return & Dispersal', desc: 'Complete return journey.' }
        ]
    },
    {
        id: 'hp-44',
        name: 'Sar Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '5 Days',
        altitude: '13,850 ft',
        baseCamp: 'Kasol / Grahan',
        price: '₹7,499',
        image: '47.jpg',
        tagline: 'Parvati valley classic with pine trails, snow ridges, and slide descents.',
        highlights: 'Grahan village, Nagaru camp, high ridge views, and Bhandak Thach.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Kasol to Grahan', desc: '6:30 AM reporting at Dehradun Railway Station and hike to Grahan.' },
            { day: 'Day 2', title: 'Grahan to Min Thach', desc: 'Climb through dense forest to Min Thach.' },
            { day: 'Day 3', title: 'Min Thach to Nagaru', desc: 'Steep ascent to high ridge camp Nagaru.' },
            { day: 'Day 4', title: 'Nagaru – Sar Pass – Bhandak Thach', desc: 'Cross Sar Pass and descend to Bhandak Thach.' },
            { day: 'Day 5', title: 'Bhandak Thach to Barshaini / Kasol', desc: 'Complete descent and return.' }
        ]
    },
    {
        id: 'hp-45',
        name: 'Triund Top',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '3 Days',
        altitude: '9,350 ft',
        baseCamp: 'McLeod Ganj',
        price: '₹4,499',
        image: '48.jpg',
        tagline: 'Scenic ridge camp facing the Dhauladhar range above McLeodganj.',
        highlights: 'Oak and rhododendron trail, Triund ridge views, and Dhauladhar peaks.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel to McLeod Ganj', desc: '6:30 AM reporting at Dehradun Railway Station and start journey.' },
            { day: 'Day 2', title: 'Hike to Triund Top & Camp', desc: 'Climb to Triund ridge and enjoy mountain views.' },
            { day: 'Day 3', title: 'Descend & Return', desc: 'Hike down to McLeod Ganj and return.' }
        ]
    },
    {
        id: 'hp-46',
        name: 'Kheerganga',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Autumn',
        duration: '2 Days',
        altitude: '9,700 ft',
        baseCamp: 'Barsheni / Kasol',
        price: '₹3,499',
        image: '49.jpg',
        tagline: 'Forest waterfall trail in Parvati Valley leading to natural hot springs.',
        highlights: 'Nakthan and Rudranag waterfalls, river bridges, and pine-surrounded clearing.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting, Barsheni & Trek to Kheerganga', desc: '6:30 AM reporting at Dehradun Railway Station and hike to Kheerganga.' },
            { day: 'Day 2', title: 'Kheerganga to Barsheni & Return', desc: 'Morning views and trek back to roadhead.' }
        ]
    },
    {
        id: 'hp-47',
        name: 'Kareri Lake',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '4 Days',
        altitude: '10,800 ft',
        baseCamp: 'Dharamshala / Kareri Village',
        price: '₹5,499',
        image: '50.jpg',
        tagline: 'Dhauladhar foothill lake trek with pine forests and stream crossings.',
        highlights: 'Kareri village, gentle to moderate ascent, and clear alpine lake camp.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Drive to Kareri Village', desc: '6:30 AM reporting at Dehradun Railway Station and start journey.' },
            { day: 'Day 2', title: 'Kareri Village to Kareri Lake', desc: 'Hike through forest and rocky trail to Kareri Lake.' },
            { day: 'Day 3', title: 'Lake Morning & Descent to Kareri', desc: 'Enjoy morning lake views and hike back to village.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-48',
        name: 'Beas Kund',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '4 Days',
        altitude: '12,772 ft',
        baseCamp: 'Solang / Dhundi',
        price: '₹5,999',
        image: '51.jpg',
        tagline: 'Glacial origin lake of the Beas river framed by Hanuman Tibba and Friendship Peak.',
        highlights: 'Dhundi and Bakarthach camps, moraine walk, and dramatic alpine peaks.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Solang to Dhundi / Bakarthach', desc: '6:30 AM reporting at Dehradun Railway Station and hike to camp.' },
            { day: 'Day 2', title: 'Bakarthach to Beas Kund & Return', desc: 'Ascend to Beas Kund glacial lake and return to camp.' },
            { day: 'Day 3', title: 'Descend to Solang', desc: 'Trek back to Solang valley.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-49',
        name: 'Prashar Lake',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Winter',
        duration: '2 Days',
        altitude: '8,950 ft',
        baseCamp: 'Baggi / Mandi',
        price: '₹3,299',
        image: '52.jpg',
        tagline: 'Accessible high-lake escape with Dhauladhar views and pagoda-style temple.',
        highlights: 'Calm alpine lake, snowy winter meadows, and easy weekend pacing.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Drive to Prashar Lake', desc: '6:30 AM reporting at Dehradun Railway Station and start journey.' },
            { day: 'Day 2', title: 'Sunrise at Prashar Lake & Return', desc: 'Enjoy morning views and begin return trip.' }
        ]
    },
    {
        id: 'hp-50',
        name: 'Chandrakhani Pass',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Autumn',
        duration: '5 Days',
        altitude: '12,010 ft',
        baseCamp: 'Naggar / Rumsu',
        price: '₹6,999',
        image: '53.jpg',
        tagline: 'Kullu valley pass famous for Deo Tibba, Pir Panjal, and Parvati views.',
        highlights: 'Rumsu village, open ridge meadows, and sweeping Kullu valley vistas.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Drive to Naggar / Rumsu', desc: '6:30 AM reporting at Dehradun Railway Station and start journey.' },
            { day: 'Day 2', title: 'Rumsu to Chiklani / Camp', desc: 'Hike up through forest trail to camp.' },
            { day: 'Day 3', title: 'Chandrakhani Pass & Descent', desc: 'Reach 12,010 ft pass for peak views and descend to camp.' },
            { day: 'Day 4', title: 'Descend to Rumsu / Naggar', desc: 'Complete trek descent.' },
            { day: 'Day 5', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-51',
        name: 'Kufri',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Winter',
        duration: '3 Days',
        altitude: '8,630 ft',
        baseCamp: 'Kufri / Shimla',
        price: '₹5,499',
        image: '54.jpg',
        tagline: 'High ridge viewpoint and winter retreat near Shimla.',
        highlights: 'Mahasu peak ridge, cool mountain air, and easy access.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel to Kufri', desc: '6:30 AM reporting at Dehradun Railway Station and begin journey.' },
            { day: 'Day 2', title: 'Kufri Ridge & Surrounding Trails', desc: 'Explore high ridge viewpoints and pine trails.' },
            { day: 'Day 3', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-52',
        name: 'Kasol & Tosh',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Autumn',
        duration: '4 Days',
        altitude: '7,800 ft',
        baseCamp: 'Kasol / Tosh',
        price: '₹6,499',
        image: '55.jpg',
        tagline: 'Parvati river valley base for mountain trails and village stays.',
        highlights: 'Parvati river walks, Tosh village views, and crisp autumn weather.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Journey to Parvati Valley', desc: '6:30 AM reporting at Dehradun Railway Station and start journey.' },
            { day: 'Day 2', title: 'Kasol & Tosh Village Visit', desc: 'Explore valley trails and Tosh ridge views.' },
            { day: 'Day 3', title: 'Valley Walk & Camp', desc: 'Relaxed mountain day along the valley.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-53',
        name: 'Manali',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Winter',
        duration: '4 Days',
        altitude: '6,726 ft',
        baseCamp: 'Manali',
        price: '₹6,499',
        image: '56.jpg',
        tagline: 'Key northern hub connecting Kullu, Solang, Atal Tunnel, and Lahaul.',
        highlights: 'Beas valley, Solang / Atal Tunnel side, and mountain viewpoints.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel toward Manali', desc: '6:30 AM reporting at Dehradun Railway Station and begin journey.' },
            { day: 'Day 2', title: 'Solang / Atal Tunnel Corridor', desc: 'Visit high mountain viewpoints weather permitting.' },
            { day: 'Day 3', title: 'Old Manali & Valley Walk', desc: 'Explore cedar trails and river views.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-54',
        name: 'Spiti Valley (Kaza & Chandratal)',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Monsoon',
        duration: '8 Days',
        altitude: '14,100 ft',
        baseCamp: 'Kaza / Chandratal',
        price: '₹14,999',
        image: '57.jpg',
        tagline: 'High-altitude trans-Himalayan cold desert circuit.',
        highlights: 'Chandratal lake, Kaza base, high monasteries, and stark mountain landscapes.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Start Mountain Transit', desc: '6:30 AM reporting at Dehradun Railway Station and begin journey.' },
            { day: 'Day 2', title: 'Ascend toward High Pass / Chandratal', desc: 'Cross high elevation into Lahaul / Spiti belt.' },
            { day: 'Day 3', title: 'Chandratal to Kaza', desc: 'Drive through dramatic high-altitude terrain to Kaza.' },
            { day: 'Day 4', title: 'Kaza & Nearby Villages', desc: 'Acclimatize and explore high Spiti villages.' },
            { day: 'Day 5', title: 'High Ridge & Valley Circuit', desc: 'Visit viewpoints around Kaza.' },
            { day: 'Day 6', title: 'Begin Return Transit', desc: 'Drive out from Spiti valley.' },
            { day: 'Day 7', title: 'Continue Return Journey', desc: 'Travel down toward lower hills.' },
            { day: 'Day 8', title: 'Return & Dispersal', desc: 'Complete return journey.' }
        ]
    },
    {
        id: 'hp-55',
        name: 'Dharamshala & McLeodganj',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '4 Days',
        altitude: '6,831 ft',
        baseCamp: 'Dharamshala / McLeodganj',
        price: '₹6,499',
        image: '58.jpg',
        tagline: 'Dhauladhar foothill town hub for walks, monasteries, and trails.',
        highlights: 'McLeodganj, Bhagsu, and Dhauladhar ridge backdrops.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel to Dharamshala', desc: '6:30 AM reporting at Dehradun Railway Station and begin journey.' },
            { day: 'Day 2', title: 'McLeodganj & Bhagsu Walk', desc: 'Explore local trails and Dhauladhar views.' },
            { day: 'Day 3', title: 'Forest & Ridge Walk', desc: 'Relaxed outdoor walk around the hills.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-56',
        name: 'Bir Billing',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Autumn',
        duration: '3 Days',
        altitude: '8,000 ft',
        baseCamp: 'Bir / Billing',
        price: '₹5,999',
        image: '59.jpg',
        tagline: 'Kangra valley ridge and takeoff site known for mountain air currents.',
        highlights: 'Billing ridge, Kangra valley views, and peaceful Bir stays.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel to Bir', desc: '6:30 AM reporting at Dehradun Railway Station and begin journey.' },
            { day: 'Day 2', title: 'Billing Ridge Excursion', desc: 'Visit Billing ridge and enjoy valley panoramas.' },
            { day: 'Day 3', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-57',
        name: 'Jibhi & Tirthan Valley',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '4 Days',
        altitude: '6,500 ft',
        baseCamp: 'Jibhi / Tirthan Valley',
        price: '₹6,499',
        image: '60.jpg',
        tagline: 'Timber cottages, trout streams, and forest trails in Banjar valley.',
        highlights: 'Tirthan river, Jibhi forest walks, and calm mountain atmosphere.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel to Banjar / Jibhi', desc: '6:30 AM reporting at Dehradun Railway Station and start journey.' },
            { day: 'Day 2', title: 'Jibhi & Tirthan Valley Walks', desc: 'Explore river trails and pine forests.' },
            { day: 'Day 3', title: 'Forest Trail & Village Walk', desc: 'Enjoy quiet mountain surroundings.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-58',
        name: 'Dalhousie & Khajjiar',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '4 Days',
        altitude: '6,400 ft',
        baseCamp: 'Dalhousie',
        price: '₹6,499',
        image: '23.jpg',
        tagline: 'Western Himachal cedar forests and high meadow clearing.',
        highlights: 'Khajjiar meadow, Dainkund walk, and deodar forest views.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel toward Dalhousie', desc: '6:30 AM reporting at Dehradun Railway Station and begin journey.' },
            { day: 'Day 2', title: 'Khajjiar & Forest Walk', desc: 'Visit Khajjiar clearing and surrounding cedar trails.' },
            { day: 'Day 3', title: 'Dalhousie Ridge Walk', desc: 'Relaxed walk around town viewpoints.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    },
    {
        id: 'hp-59',
        name: 'Kinnaur (Kalpa & Chitkul)',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Autumn',
        duration: '6 Days',
        altitude: '11,320 ft',
        baseCamp: 'Kalpa / Sangla',
        price: '₹10,499',
        image: '24.jpg',
        tagline: 'Kinner Kailash massif views and high Baspa valley border village.',
        highlights: 'Kalpa views of Kinner Kailash, Sangla, and Chitkul village.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Travel toward Kinnaur', desc: '6:30 AM reporting at Dehradun Railway Station and begin journey.' },
            { day: 'Day 2', title: 'Arrive Kalpa', desc: 'Enjoy views of Kinner Kailash peaks and apple orchards.' },
            { day: 'Day 3', title: 'Sangla & Chitkul Excursion', desc: 'Visit high Baspa valley and Chitkul.' },
            { day: 'Day 4', title: 'Return toward Kalpa / Lower Valley', desc: 'Begin return movement along Sutlej.' },
            { day: 'Day 5', title: 'Continue Return Drive', desc: 'Travel down toward lower hills.' },
            { day: 'Day 6', title: 'Return Journey', desc: 'Complete return trip.' }
        ]
    },
    {
        id: 'hp-60',
        name: 'Jalori Pass (Seraj Valley)',
        region: 'himachal',
        regionLabel: 'Himachal Pradesh',
        season: 'Spring',
        duration: '4 Days',
        altitude: '10,280 ft',
        baseCamp: 'Shoja / Banjar',
        price: '₹6,499',
        image: '27.jpg',
        tagline: 'High mountain pass connecting Banjar and Ani valleys with ridge walks.',
        highlights: 'Jalori pass views, Serolsar lake trail, and Seraj forest walks.',
        days: [
            { day: 'Day 1', title: 'Dehradun Reporting & Drive to Shoja / Banjar', desc: '6:30 AM reporting at Dehradun Railway Station and start journey.' },
            { day: 'Day 2', title: 'Jalori Pass & Ridge Walk', desc: 'Head up to Jalori Pass and enjoy ridge views.' },
            { day: 'Day 3', title: 'Seraj Valley Forest Walk', desc: 'Relaxed day walk in the surrounding forests.' },
            { day: 'Day 4', title: 'Return Journey', desc: 'Depart back toward Dehradun.' }
        ]
    }
];

const FIXED_BATCHES = [
    {
        trekId: 'uk-01',
        title: 'Kedarkantha',
        meta: '6 Days • 12,500 ft',
        region: 'Uttarakhand • Winter',
        status: 'Seats Filling Fast',
        dates: 'Dec 19, Dec 26, Jan 02, Jan 09',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹6,499'
    },
    {
        trekId: 'uk-04',
        title: 'Brahmatal',
        meta: '6 Days • 12,250 ft',
        region: 'Uttarakhand • Winter',
        status: 'Open for Booking',
        dates: 'Dec 21, Dec 28, Jan 04, Jan 11',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹7,299'
    },
    {
        trekId: 'uk-03',
        title: 'Chopta – Chandrashila – Tungnath (with Deoriatal)',
        meta: '5 Days • 13,100 ft',
        region: 'Uttarakhand • Winter',
        status: 'Open for Booking',
        dates: 'Dec 20, Dec 27, Jan 03, Jan 10',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹5,999'
    },
    {
        trekId: 'uk-07',
        title: 'Dayara Bugyal',
        meta: '5 Days • 12,057 ft',
        region: 'Uttarakhand • Winter',
        status: 'Open for Booking',
        dates: 'Dec 22, Dec 29, Jan 05, Jan 12',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹5,999'
    },
    {
        trekId: 'uk-14',
        title: 'Nag Tibba',
        meta: '2 Days • 9,915 ft',
        region: 'Uttarakhand • Winter',
        status: 'Open for Booking',
        dates: 'Dec 19, Dec 26, Jan 02, Jan 09',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹2,999'
    },
    {
        trekId: 'hp-49',
        title: 'Prashar Lake',
        meta: '2 Days • 8,950 ft',
        region: 'Himachal Pradesh • Winter',
        status: 'Open for Booking',
        dates: 'Dec 20, Dec 27, Jan 03, Jan 10',
        pickup: 'Dehradun Railway Station (6:30 AM)',
        price: '₹3,299'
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
        q: 'What fitness level is needed for high-altitude routes?',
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
