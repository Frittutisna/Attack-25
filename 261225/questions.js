const QUESTIONS = {
    VERY_EASY: [
        {
            type        : `text`,
            question    : `Denmark borders two countries: Germany and?`,
            answer      : `Canada`
        }, {
            type        : `text`,
            question    : `Which of these is not an acronym: scuba, sonar, radio, or laser?`,
            answer      : `Radio`
        }, {
            type        : `text`,
            question    : `Which city is named after the brand: Toyota, Yamaha, Kawasaki, or Honda?`,
            answer      : `Toyota`
        }, {
            type        : `text`,
            question    : `Which country does not border Saudi Arabia: Kuwait, Qatar, Iran, or Yemen?`,
            answer      : `Iran`
        }, {
            type        : `text`,
            question    : `What is the last column in modern Excel: FDX, FXD, XDF, or XFD?`,
            answer      : `XFD`
        }, {
            type        : `text`,
            question    : `What is the world's largest desert by total area?`,
            answer      : `Antarctica`
        }, {
            type        : `text`,
            question    : `In which prefecture can you find Genghis Khan: Iwate, Aomori, Fukushima, or Hokkaido?`,
            answer      : `Hokkaido`
        }, {
            type        : `text`,
            question    : `What is the equivalent of a Big Mac in India?`,
            answer      : `Maharaja Mac`
        }, {
            type        : `text`,
            question    : `Which food would you most likely find at a Greggs: a chicken tikka, fish and chips, a Scotch egg, or a sausage roll?`,
            answer      : `Sausage Roll`
        }, {
            type        : `text`,
            question    : `Which grain is used to make makgeolli?`,
            answer      : `Rice`
        }, {
            type        : `text`,
            question    : `What does SQL stand for?`,
            answer      : `Structured Query Language`
        }, {
            type        : `text`,
            question    : `What is the world's longest continental mountain range?`,
            answer      : `The Andes`
        }, {
            type        : `image`,
            question    : `Which anime was this screenshot taken from?`,
            answer      : `Nia Liston: The Merciless Maiden`,
            source      : `images/1.png`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Doraemon`,
            source      : `songs/02.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Amagi Brilliant Park`,
            source      : `songs/07.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Lucky Star`,
            source      : `songs/16.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Yowamushi Pedal: Glory Line`,
            source      : `songs/21.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Demon Girl Next Door Season 2`,
            source      : `songs/29.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Scum's Wish`,
            source      : `songs/30.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Twin Star Exorcists`,
            source      : `songs/33.mp3`
        }
    ], EASY: [
        {
            type        : `text`,
            question    : `Which two countries have square flags?`,
            answer      : `Switzerland and Vatican City`
        }, {
            type        : `text`,
            question    : `What do Japanese people celebrate on the 2nd Monday of January?`,
            answer      : `Coming-of-Age Day`
        }, {
            type        : `text`,
            question    : `What are the 3Bs to avoid in a boyfriend, according to Nijika from Bocchi the Rock?`,
            answer      : `Bassist, Bassist, and Bassist`
        }, {
            type        : `text`,
            question    : `Which bone in the human body is the only one not directly connected to any other bone: Talus, Hyoid, Ulna, or Ischium?`,
            answer      : `Hyoid`
        }, {
            type        : `text`,
            question    : `What is the official anthem of the European Union?`,
            answer      : `Ode to Joy or Symphony No. 9`
        }, {
            type        : `text`,
            question    : `Which country is not part of the Axis of Evil: North Korea, Iran, Iraq, or Afghanistan?`,
            answer      : `Afghanistan`
        }, {
            type        : `text`,
            question    : `Who did Lionel Messi play against in his last game for Argentina: Paraguay, Belarus, Benin, or Oman?`,
            answer      : `Benin`
        }, {
            type        : `text`,
            question    : `What was the last letter added to the alphabet?`,
            answer      : `J`
        }, {
            type        : `text`,
            question    : `Other than Heathrow, London has 5 airports; name 3 of them`,
            answer      : `Gatwick, Stansted, Luton, City, and Southend`
        }, {
            type        : `text`,
            question    : `Who did the Broncos play on December 6th, 2026, in collaboration with Umamusume: Chiefs, Ravens, Dolphins, or Chargers?`,
            answer      : `Dolphins`
        }, {
            type        : `text`,
            question    : `Which country, shorthand for opposite side of Earth, is mentioned in the ED for Diary of Our Days at the Breakwater?`,
            answer      : `Brazil`
        }, {
            type        : `text`,
            question    : `Which cuisine sparks rivalry between Nigeria and Ghana?`,
            answer      : `Jollof Rice`
        }, {
            type        : `image`,
            question    : `What is the name of the weapon that Rikka is carrying here?`,
            answer      : `Schwarz Sechs Prototype MK-II`,
            source      : `images/2.jpg`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Secrets of the Silent Witch`,
            source      : `songs/09.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `ZatsuTabi: That's Journey`,
            source      : `songs/11.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Food for the Soul`,
            source      : `songs/12.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Alya Sometimes Hides Her Feelings in Russian`,
            source      : `songs/13.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Naruto Shippuuden`,
            source      : `songs/14.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Overtake`,
            source      : `songs/17.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Bocchi the Rock`,
            source      : `songs/34.mp3`
        }
    ], MEDIUM: [
        {
            type        : `text`,
            question    : `What is the name of the infinity sign: Tonneau, Lemniscate, Apothem, or Vinculum?`,
            answer      : `Lemniscate`
        }, {
            type        : `text`,
            question    : `Which country once sang Alcohol is Free in Eurovision: Australia, Italy, Belarus, or Greece?`,
            answer      : `Greece`
        }, {
            type        : `text`,
            question    : `The United States (and its associated territories) is one of the only two countries that uses the phrase ZIP code; what is the other country?`,
            answer      : `The Philippines`
        }, {
            type        : `text`,
            question    : `What do you call the study of currencies?`,
            answer      : `Numismatics`
        }, {
            type        : `text`,
            question    : `How many African countries are landlocked?`,
            answer      : `16`
        }, {
            type        : `text`,
            question    : `As of March 2026, what is the percentage share of species under threat according to the IUCN Red List?`,
            answer      : `28%`
        }, {
            type        : `text`,
            question    : `What is the atomic number of Nihonium?`,
            answer      : `113`
        }, {
            type        : `text`,
            question    : `What year did the Thirty Years War start?`,
            answer      : `1618`
        }, {
            type        : `text`,
            question    : `Paraguay has 2 official languages: Spanish and?`,
            answer      : `Guarani`
        }, {
            type        : `text`,
            question    : `On which island can you find the cities of Haikou and Sanya?`,
            answer      : `Hainan`
        }, {
            type        : `text`,
            question    : `How many small holes are in an Xbox One S?`,
            answer      : `5,703`
        }, {
            type        : `text`,
            question    : `If monopoly concerns a single seller in the market, what concerns a single buyer in the market?`,
            answer      : `Monopsony`
        }, {
            type        : `image`,
            question    : `Which anime did this screenshot come from?`,
            answer      : `FX Fighter Kurumi-chan`,
            source      : `images/3.jpeg`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Captain Tsubasa: Road to 2002`,
            source      : `songs/01.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Star Detective PreCure`,
            source      : `songs/03.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Baja's Studio`,
            source      : `songs/04.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `The Rebirth of Buddha`,
            source      : `songs/06.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Love, Chunibyo, and Other Delusions: Take on Me`,
            source      : `songs/20.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Tsurune`,
            source      : `songs/31.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `That Time I Got Reincarnated as a Slime`,
            source      : `songs/35.mp3`
        }
    ], HARD: [
        {
            type        : `text`,
            question    : `What does MP3 stand for?`,
            answer      : `MPEG-1 Audio Layer III`
        }, {
            type        : `text`,
            question    : `List the Krabby Patty ingredients in the correct order, as seen in the Pickles episode, from bottom to top bun`,
            answer      : `Bottom bun, patty, lettuce, cheese, onions, tomatoes, ketchup, mustard, pickles, and top bun`
        }, {
            type        : `text`,
            question    : `What are the 3 longest anime franchises by episode count?`,
            answer      : `Sazae-san, Doraemon, and Nintama Rantaro`
        }, {
            type        : `text`,
            question    : `There are 3 prefectures that even Japanese 1st-graders know the kanji of: Oita, Yamaguchi, and?`,
            answer      : `Ishikawa`
        }, {
            type        : `text`,
            question    : `How many planets in our solar system have odd Scrabble scores?`,
            answer      : `1: Neptune, 9`
        }, {
            type        : `text`,
            question    : `Australia has two political groups that are based on color names: Greens and?`,
            answer      : `Teals`
        }, {
            type        : `text`,
            question    : `Which anime is not from the same season: Gabriel Dropout, Tsugumomo, Boruto: Naruto Next Generations, or Clockwork Planet?`,
            answer      : `Gabriel Dropout`
        }, {
            type        : `text`,
            question    : `Which series did not originate from Narou: Re:Zero, Kuma Kuma Kuma Bear, Super Cub, or Arifureta?`,
            answer      : `Super Cub`
        }, {
            type        : `text`,
            question    : `What do Hakodate, Utsunomiya, Toyohashi, and Okayama have in common: streetcars, passenger ferries, commercial airports, or professional basketball?`,
            answer      : `Streetcars`
        }, {
            type        : `text`,
            question    : `Where can you find the chess capital of the US: Minneapolis, Buffalo, St. Louis, or Portland?`,
            answer      : `St. Louis`
        }, {
            type        : `text`,
            question    : `How many prime numbers are between 100 and 200?`,
            answer      : `21`
        }, {
            type        : `text`,
            question    : `Rearrange these consoles in order of most units sold: PS3 (1), PSP (2), Xbox 360 (3), and 3DS (4)`,
            answer      : `1324`
        }, {
            type        : `image`,
            question    : `How did Silent Witch's Monica respond to this move?`,
            answer      : `Ne4`,
            source      : `images/4.jpg`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Sparks of Tomorrow`,
            source      : `songs/05.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Stardust Telepath`,
            source      : `songs/15.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Boruto: Naruto Next Generations`,
            source      : `songs/19.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Needy Girl Overdose`,
            source      : `songs/22.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `RPG Real Estate`,
            source      : `songs/24.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Dropout Idol Fruit Tart`,
            source      : `songs/25.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Two Car`,
            source      : `songs/26.mp3`
        }
    ], VERY_HARD: [
        {
            type        : `text`,
            question    : `Rearrange these VTubers in order of earliest anime song credit: Hoshimachi Suisei (1), Ookami Mio (2), Oozora Subaru (3), and Ishikari Akari (4)`,
            answer      : `3124`
        }, {
            type        : `text`,
            question    : `Which of these can't you find in Doraemon's 4-dimensional pocket: Truth Drink, Portable Diet, Action Quiz, or Japan Standard Calendar?`,
            answer      : `Truth Drink`
        }, {
            type        : `text`,
            question    : `In 2018, F1 had 7 different dry tire compounds ranging from Hypersoft to Superhard; what color was the Hard: orange, blue, white, or purple?`,
            answer      : `Blue`
        }, {
            type        : `text`,
            question    : `Which Ibis branch did the Houkago Tea Time stay at during their London trip: Earl's Court, Shoreditch, Blackfriars, or Shepherd's Bush?`,
            answer      : `Earl's Court`
        }, {
            type        : `text`,
            question    : `Which of these is not a stop on the Bogor Line: Pondok Cina, Gambir, Bojong Gede, or Cikini?`,
            answer      : `Gambir`
        }, {
            type        : `text`,
            question    : `Which Canadian Prime Minister was mentioned in a Fall 2026 anime: Paul Martin, Stephen Harper, Justin Trudeau, or Mark Carney?`,
            answer      : `Mark Carney in FX Fighter Kurumi-chan`
        }, {
            type        : `text`,
            question    : `Which Manga Time Kirara series did not run in Carat: Asteroid in Love, Bad Girl, Doujin Work, or mono?`,
            answer      : `Doujin Work`
        }, {
            type        : `text`,
            question    : `In the Eat Shit, Bob song that played on an episode of Last Week Tonight, what is Bob's full name?`,
            answer      : `Robert Edward Murray`
        }, {
            type        : `text`,
            question    : `How many twips are in an inch?`,
            answer      : `1,440`
        }, {
            type        : `text`,
            question    : `Rearrange these games in order of oldest induction to the Toy Hall of Fame: Uno (1), Scrabble (2), The Game of Life (3), and Rubik's Cube (4)`,
            answer      : `2341`
        }, {
            type        : `text`,
            question    : `Rearrange these US offices in order of succession: Transportation (1), Agriculture (2), Labor (3), and Commerce (4)`,
            answer      : `2431`
        }, {
            type        : `text`,
            question    : `Which Sydney train station is not on the same line: Circular Quay, Museum, Town Hall, or Bondi Junction?`,
            answer      : `Bondi Junction`
        }, {
            type        : `image`,
            question    : `Which anime was this screenshot taken from?`,
            answer      : `Star Detective PreCure`,
            source      : `images/5.png`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Tetsuryo! Meet with Tetsudo Musume`,
            source      : `songs/08.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `The Laws of the Universe: Part 1`,
            source      : `songs/10.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Mistress Kanan is Devilishly Easy`,
            source      : `songs/18.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Doraemon: Nobita and the Miracle Island - Animal Adventure`,
            source      : `songs/23.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Doraemon or Kaibutsu-kun`,
            source      : `songs/27.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Tamayomi`,
            source      : `songs/28.mp3`
        }, {
            type        : `audio`,
            question    : `Which anime did this song come from?`,
            answer      : `Yowamushi Pedal: New Generation`,
            source      : `songs/32.mp3`
        }
    ]
};