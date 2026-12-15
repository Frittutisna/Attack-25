const QUESTIONS = {
    VERY_EASY: [
        {
            type        : 'text',
            question    : "In AM/PM time notation, what is AM short for?",
            answer      : "Ante Meridiem"
        }, {
            type        : 'text',
            question    : "What is URL short for?",
            answer      : "Uniform Resource Locator"
        }, {
            type        : 'text',
            question    : "What is Pikachu's National Pokédex number?",
            answer      : "25"
        }, {
            type        : 'text',
            question    : "How many blocks are in a standard Jenga?",
            answer      : "54"
        }, {
            type        : 'text',
            question    : "How many stripes are in the Malaysian flag?",
            answer      : "14"
        }, {
            type        : 'text',
            question    : "Which anime is most commonly associated with the Yamanashi Prefecture?",
            answer      : "Yuru Camp"
        }, {
            type        : 'text',
            question    : "What is the brand of Gita, Yui's electric guitar as seen in K-On?",
            answer      : "Gibson"
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Doraemon",
            source      : `songs/02.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "That Time I Got Reincarnated as a Slime",
            source      : `songs/29.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Hyouka",
            source      : `songs/16.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Boruto: Naruto Next Generations",
            source      : `songs/07.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Alya Sometimes Hides Her Feelings in Russian",
            source      : `songs/30.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Makeine: Too Many Losing Heroines",
            source      : `songs/21.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Umamusume: Pretty Derby Season 2",
            source      : `songs/33.mp3`
        }
    ],
    EASY: [
        {
            type        : 'text',
            question    : "What commodity is most commonly associated with the city of Cushing, Oklahoma?",
            answer      : "Crude Oil"
        }, {
            type        : 'text',
            question    : "What is the middle name of Erling Haaland?",
            answer      : "Braut"
        }, {
            type        : 'text',
            question    : "What is the name of the live house that the Kessoku Band from Bocchi the Rock often performs at?",
            answer      : "STARRY"
        }, {
            type        : 'text',
            question    : "Which beef bowl chain is associated with the Girls Band Cry anime?",
            answer      : "Yoshinoya"
        }, {
            type        : 'text',
            question    : "What is the northernmost shinkansen stop?",
            answer      : "Shin-Hakodate-Hokuto"
        }, {
            type        : 'text',
            question    : "Which of these stations are not on the Yamanote Line: Sugamo, Takanawa Gateway, Yotsuya, or Takadanobaba?",
            answer      : "Yotsuya"
        }, {
            type        : 'text',
            question    : "Which of these NPB teams are based in Hokkaido: Hawks, Fighters, Golden Eagles, or Marines?",
            answer      : "Fighters"
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Sound! Euphonium Season 2",
            source      : `songs/13.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Food for the Soul",
            source      : `songs/12.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Hokkaido Gals are Super Adorable",
            source      : `songs/09.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "'Tis Time for 'Torture,' Princess",
            source      : `songs/14.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Jellyfish Can't Swim in the Night",
            source      : `songs/34.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Isekai Quartet Season 2",
            source      : `songs/17.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Ace Attorney Season 2",
            source      : `songs/11.mp3`
        }
    ],
    MEDIUM: [
        {
            type        : 'text',
            question    : "Which convenience store was Subaru from Re:Zero last seen at before his reincarnation?",
            answer      : "Ministop"
        }, {
            type        : 'text',
            question    : "Where would you most likely find a three-line whip: a fetish store, a Parliament building, an antique shop, or a bakery?",
            answer      : "Parliament"
        }, {
            type        : 'text',
            question    : "Which Japanese city's flagship football team has a cover of 'Take Me Home, Country Roads' by John Denver as their theme song?",
            answer      : "Sendai"
        }, {
            type        : 'text',
            question    : "Which of these have never been the capital of Indonesia: Bukittinggi, Bandung, Nusantara, or Yogyakarta?",
            answer      : "Bandung"
        }, {
            type        : 'text',
            question    : "Which prefecture has more than one of the 12 original castles?",
            answer      : "Ehime"
        }, {
            type        : 'text',
            question    : "Which Japanese city preceded Nagoya in hosting the Asian Games?",
            answer      : "Hiroshima"
        }, {
            type        : 'text',
            question    : "Which of these sauces do not belong in a typical HSP box: chilli, mustard, garlic, or barbeque?",
            answer      : "Mustard"
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Captain Tsubasa: Road to 2002",
            source      : `songs/01.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "O Maidens in Your Savage Season",
            source      : `songs/06.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Twin Star Exorcists",
            source      : `songs/04.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Tsurune Season 2",
            source      : `songs/31.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Apothecary Diaries Season 2",
            source      : `songs/20.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Star Detective Precure",
            source      : `songs/03.mp3`
        }
    ],
    HARD: [
        {
            type        : 'text',
            question    : "Which of these scores have never happened in the NFL: 2-0, 6-1, 21-17, or 35-34?",
            answer      : "6-1"
        }, {
            type        : 'text',
            question    : "Which city's boys choir sang the theme song for the Doraemon movie at the turn of the millenium?",
            answer      : "Vienna"
        }, {
            type        : 'text',
            question    : "In Spring 2018, Crunchyroll released its US popularity map on the top non-sequel anime series in each state. Megalo Box and SAO:GGO dominated with 22 and 14 states each, but which anime claimed the state of Missouri?",
            answer      : "Comic Girls"
        }, {
            type        : 'text',
            question    : "Which of these have never won a Crunchyroll Anime Awards category: Dragon Ball Super, Dororo, Rent-a-Girlfriend, or TONIKAWA?",
            answer      : "Rent-a-Girlfriend"
        }, {
            type        : 'text',
            question    : "Ochikobore Fruit Tart is one of the rare anime which uses the actual JR logo and station names; which station were they based at?",
            answer      : "Higashi-Koganei"
        }, {
            type        : 'text',
            question    : "Which of these are not commonly known as a Toyohashi specialty: fish cake, quail egg, soup curry, or cabbage?",
            answer      : "Soup Curry"
        }, {
            type        : 'text',
            question    : "Which of these GakuMas characters have their own manga series: Temari, Kotone, Lilja, or Saki?",
            answer      : "Kotone"
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Slow Loop",
            source      : `songs/26.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Anima Yell",
            source      : `songs/05.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Asteroid in Love",
            source      : `songs/19.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Stardust Telepath",
            source      : `songs/15.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Needy Girl Overdose",
            source      : `songs/22.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "RPG Real Estate",
            source      : `songs/24.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Three Leaves, Three Colors",
            source      : `songs/25.mp3`
        }
    ],
    VERY_HARD: [
        {
            type        : 'text',
            question    : "Before the final race of the 2021 season, Verstappen and Hamilton were tied on how many points?",
            answer      : "369.5"
        }, {
            type        : 'text',
            question    : "In Episode 1 of Silent Witch, how many little piggies would there by the 28th year?",
            answer      : "317,811"
        }, {
            type        : 'text',
            question    : "In Episode 8 of Clannad, Fuuko compares Tomoya as worse than a star fish, but better than what other animal?",
            answer      : "Sea Cucumber"
        }, {
            type        : 'text',
            question    : "In Blue Archive, which of these titles do not belong to Cherino: Chief of Sanitation, Maven of Meal Service, This Month's Most Excellent Pudding Gourmet, or Director of Kompot Production?",
            answer      : "Director of Kompot Production"
        }, {
            type        : 'text',
            question    : "Which of these Blue Archive schools currently do not have playable characters: Arius, Highlander, Kronos, or Wildhunt?",
            answer      : "Kronos"
        }, {
            type        : 'text',
            question    : "Which of these characters will not appear in this year's MotoGP Grand Prix of Japan collaboration with Umamusume: Vodka, Oguri Cap, Mayano Top Gun, or Lucky Lilac?",
            answer      : "Mayano Top Gun"
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Tamayomi",
            source      : `songs/28.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Two Car",
            source      : `songs/32.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Conception",
            source      : `songs/08.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Munto",
            source      : `songs/27.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Sparks of Tomorrow",
            source      : `songs/23.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "The Laws of the Universe: Part 0",
            source      : `songs/10.mp3`
        }, {
            type        : 'audio',
            question    : "Which anime did this song come from?",
            answer      : "Mistress Kanan is Devilishly Easy",
            source      : `songs/18.mp3`
        }
    ]
};