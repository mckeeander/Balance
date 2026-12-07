/* ===================================================================
   HUMAN SORT — PUZZLES
   -------------------------------------------------------------------
   - "date" is the local day a puzzle goes live.
   - "draft: true" keeps a puzzle OFF the live site. Delete that line
     to approve it. Drafts can still be played from /lab.html.
   - "theme" (optional) shows as a "special edition" line.
   - Each round is listed in the scrambled order players first see.
     Values must be distinct within a round.
   =================================================================== */
window.PUZZLES = [
  {
    id: 1,
    date: "2026-12-07",
    rounds: [
      [
        { name: "Bones in a giraffe's neck", value: 7 },
        { name: "HTTP status code for \"Not Found\"", value: 404 },
        { name: "Feet in a mile", value: 5280 }
      ],
      [
        { name: "Boiling point of water in °F", value: 212 },
        { name: "Cells in a Sudoku grid", value: 81 },
        { name: "Squares on a Scrabble board", value: 225 },
        { name: "Original character limit of a tweet", value: 140 }
      ],
      [
        { name: "Squares on a chessboard", value: 64 },
        { name: "Dominoes in a double-six set", value: 28 },
        { name: "ASCII code for capital \"A\"", value: 65 },
        { name: "Hours in a week", value: 168 },
        { name: "Stickers on a standard Rubik's Cube", value: 54 }
      ],
      [
        { name: "Lines in a sonnet", value: 14 },
        { name: "Year the Berlin Wall fell", value: 1989 },
        { name: "Hearts in an octopus", value: 3 },
        { name: "Miles in a marathon", value: 26.2 },
        { name: "Players per side in rugby union", value: 15 },
        { name: "Teeth in a full adult set", value: 32 }
      ]
    ]
  },

  {
    id: 2, date: "2026-12-08", draft: true,
    rounds: [
      [
        { name: "Yards in a mile", value: 1760 },
        { name: "Strings on a standard guitar", value: 6 },
        { name: "Year the Eiffel Tower opened", value: 1889 }
      ],
      [
        { name: "Bones in one human hand", value: 27 },
        { name: "Cards in a standard deck (no jokers)", value: 52 },
        { name: "Chromosomes in a human cell", value: 46 },
        { name: "Letters in the English alphabet", value: 26 }
      ],
      [
        { name: "Prime numbers below 100", value: 25 },
        { name: "Year the Golden Gate Bridge opened", value: 1937 },
        { name: "Seconds in an hour", value: 3600 },
        { name: "Ounces in a pound", value: 16 },
        { name: "Year the LEGO company was founded", value: 1932 }
      ],
      [
        { name: "Teams in the NFL", value: 32 },
        { name: "HTTP status code for \"OK\"", value: 200 },
        { name: "Degrees in a right angle", value: 90 },
        { name: "Players per side on a basketball court", value: 5 },
        { name: "30 °C converted to °F", value: 86 },
        { name: "Distinct notes in a chromatic scale", value: 12 }
      ]
    ]
  },

  {
    id: 3, date: "2026-12-09", draft: true,
    rounds: [
      [
        { name: "Year the Titanic sank", value: 1912 },
        { name: "Legs on a spider", value: 8 },
        { name: "Minutes in a day", value: 1440 }
      ],
      [
        { name: "Year Google was founded", value: 1998 },
        { name: "Inches in a yard", value: 36 },
        { name: "Pounds in a US ton", value: 2000 },
        { name: "Year the first Harry Potter book was published", value: 1997 }
      ],
      [
        { name: "Sides on a dodecagon", value: 12 },
        { name: "Wings on a honeybee", value: 4 },
        { name: "Teeth in a full set of baby teeth", value: 20 },
        { name: "Squares on a tic-tac-toe board", value: 9 },
        { name: "Bits in a byte", value: 8 }
      ],
      [
        { name: "Year the first Star Wars film was released", value: 1977 },
        { name: "Atomic number of gold", value: 79 },
        { name: "Electoral votes needed to win the US presidency", value: 270 },
        { name: "Cups in a gallon", value: 16 },
        { name: "Largest value of an unsigned 8-bit integer", value: 255 },
        { name: "Year Disneyland opened", value: 1955 }
      ]
    ]
  },

  {
    id: 4, date: "2026-12-10", draft: true, theme: "Nobel Prize Day",
    rounds: [
      [
        { name: "Nobel Prizes won by Marie Curie", value: 2 },
        { name: "Year the first Nobel Prizes were awarded", value: 1901 },
        { name: "Atomic number of nobelium", value: 102 }
      ],
      [
        { name: "Atomic number of einsteinium", value: 99 },
        { name: "Year Alfred Nobel died", value: 1896 },
        { name: "Atomic number of curium", value: 96 },
        { name: "Year Alfred Nobel patented dynamite", value: 1867 }
      ],
      [
        { name: "Year penicillin was discovered", value: 1928 },
        { name: "Nobel categories presented in Stockholm", value: 5 },
        { name: "Year the DNA double helix was published", value: 1953 },
        { name: "Prize year of Einstein's Nobel in Physics", value: 1921 },
        { name: "Malala Yousafzai's age when she won the Peace Prize", value: 17 }
      ],
      [
        { name: "Year Newton's Principia was published", value: 1687 },
        { name: "Atomic number of iron", value: 26 },
        { name: "MLK Jr.'s age when he won the Peace Prize", value: 35 },
        { name: "Year On the Origin of Species was published", value: 1859 },
        { name: "Atomic number of carbon", value: 6 },
        { name: "Year Watson, Crick and Wilkins won their Nobel", value: 1962 }
      ]
    ]
  },

  {
    id: 5, date: "2026-12-11", draft: true, theme: "Hanukkah · 8th night",
    rounds: [
      [
        { name: "Candles on a Hanukkah menorah, shamash included", value: 9 },
        { name: "Letters in the Hebrew alphabet", value: 22 },
        { name: "Nights of Hanukkah", value: 8 }
      ],
      [
        { name: "Candles lit over all of Hanukkah, not counting the shamash", value: 36 },
        { name: "Sides on a dreidel", value: 4 },
        { name: "Candles lit over all of Hanukkah, shamash included", value: 44 },
        { name: "Points on the Star of David", value: 6 }
      ],
      [
        { name: "Gematria value of the dreidel letter nun", value: 50 },
        { name: "Days the oil was expected to last in the Hanukkah story", value: 1 },
        { name: "Gematria value of the dreidel letter shin", value: 300 },
        { name: "Gematria value of the dreidel letter gimel", value: 3 },
        { name: "Gematria value of the dreidel letter hei", value: 5 }
      ],
      [
        { name: "Commandments in the Decalogue", value: 10 },
        { name: "Hebrew calendar year that began in fall 2026", value: 5787 },
        { name: "Books in the Torah", value: 5 },
        { name: "Weeks in the Counting of the Omer", value: 7 },
        { name: "Year Adam Sandler's \"The Chanukah Song\" debuted on SNL", value: 1994 },
        { name: "Tribes of Israel", value: 12 }
      ]
    ]
  },

  {
    id: 6, date: "2026-12-12", draft: true,
    rounds: [
      [
        { name: "Year the Statue of Liberty was dedicated", value: 1886 },
        { name: "Players per side on a soccer field", value: 11 },
        { name: "Seconds in a day", value: 86400 }
      ],
      [
        { name: "Year the Hoover Dam was completed", value: 1936 },
        { name: "Teaspoons in a tablespoon", value: 3 },
        { name: "Squares on a standard Battleship grid", value: 100 },
        { name: "Year the Empire State Building was completed", value: 1931 }
      ],
      [
        { name: "Year the Game Boy launched", value: 1989 },
        { name: "Tetrominoes in Tetris", value: 7 },
        { name: "Year Super Mario Bros. was released", value: 1985 },
        { name: "Pieces each player starts with in checkers", value: 12 },
        { name: "Year Tetris was first released", value: 1984 }
      ],
      [
        { name: "Fluid ounces in a gallon", value: 128 },
        { name: "Feet in a fathom", value: 6 },
        { name: "HTTP status code for \"Internal Server Error\"", value: 500 },
        { name: "Items in a gross", value: 144 },
        { name: "Grams in a kilogram", value: 1000 },
        { name: "Default port for HTTPS", value: 443 }
      ]
    ]
  },

  {
    id: 7, date: "2026-12-13", draft: true,
    rounds: [
      [
        { name: "Days in February (non-leap year)", value: 28 },
        { name: "Year Apple was founded", value: 1976 },
        { name: "Bones in one human foot", value: 26 }
      ],
      [
        { name: "Year Wikipedia launched", value: 2001 },
        { name: "ASCII code for lowercase \"a\"", value: 97 },
        { name: "Year Microsoft was founded", value: 1975 },
        { name: "Year Amazon was founded", value: 1994 }
      ],
      [
        { name: "Symphonies Beethoven completed", value: 9 },
        { name: "Lines on a musical staff", value: 5 },
        { name: "Year the Beatles first played The Ed Sullivan Show", value: 1964 },
        { name: "Strings on a violin", value: 4 },
        { name: "Notes in a major scale", value: 7 }
      ],
      [
        { name: "Teams in the NBA", value: 30 },
        { name: "Height of a basketball hoop, in feet", value: 10 },
        { name: "Dollars collected for passing GO in Monopoly", value: 200 },
        { name: "Minutes in a regulation NBA game", value: 48 },
        { name: "Innings in a regulation MLB game", value: 9 },
        { name: "Yards in a football field, end zones included", value: 120 }
      ]
    ]
  },

  {
    id: 8, date: "2026-12-14", draft: true, theme: "South Pole Day (Amundsen, 1911)",
    rounds: [
      [
        { name: "Year Robert Falcon Scott reached the South Pole", value: 1912 },
        { name: "Men in Amundsen's South Pole party", value: 5 },
        { name: "Year Roald Amundsen reached the South Pole", value: 1911 }
      ],
      [
        { name: "Sunrises per year at the South Pole", value: 1 },
        { name: "Coldest temperature ever recorded on Earth, in °C", value: -89.2 },
        { name: "Degrees of latitude at the South Pole", value: 90 },
        { name: "Temperature where °F and °C are equal", value: -40 }
      ],
      [
        { name: "Continents on Earth", value: 7 },
        { name: "Absolute zero, in °C", value: -273.15 },
        { name: "Year the Antarctic Treaty was signed", value: 1959 },
        { name: "Freezing point of water, in °C", value: 0 },
        { name: "Countries that signed the original Antarctic Treaty", value: 12 }
      ],
      [
        { name: "Year the wreck of Shackleton's Endurance was found", value: 2022 },
        { name: "Arms on a snowflake", value: 6 },
        { name: "Year of the first Winter Olympics", value: 1924 },
        { name: "Countries with an Arctic Ocean coastline", value: 5 },
        { name: "Year Shackleton's Endurance sank", value: 1915 },
        { name: "Normal human body temperature, in °F", value: 98.6 }
      ]
    ]
  },

  {
    id: 9, date: "2026-12-15", draft: true,
    rounds: [
      [
        { name: "Inches in a foot", value: 12 },
        { name: "Year the first iPhone was released", value: 2007 },
        { name: "Year Seattle's Space Needle opened", value: 1962 }
      ],
      [
        { name: "Edges on a cube", value: 12 },
        { name: "Platonic solids", value: 5 },
        { name: "Corners (vertices) on a cube", value: 8 },
        { name: "Faces on an icosahedron", value: 20 }
      ],
      [
        { name: "Year Facebook launched", value: 2004 },
        { name: "Character limit of a standard post on X (Twitter)", value: 280 },
        { name: "Year Netflix was founded", value: 1997 },
        { name: "Year Instagram launched", value: 2010 },
        { name: "Year YouTube was founded", value: 2005 }
      ],
      [
        { name: "Signers of the Declaration of Independence", value: 56 },
        { name: "Justices on the US Supreme Court", value: 9 },
        { name: "Total US electoral votes", value: 538 },
        { name: "Minimum age to be US president", value: 35 },
        { name: "Voting members of the US House", value: 435 },
        { name: "Amendments in the Bill of Rights", value: 10 }
      ]
    ]
  },

  {
    id: 10, date: "2026-12-16", draft: true, theme: "Boston Tea Party (1773)",
    rounds: [
      [
        { name: "Chests of tea dumped in the Boston Tea Party", value: 342 },
        { name: "Ships raided in the Boston Tea Party", value: 3 },
        { name: "Year of the Boston Tea Party", value: 1773 }
      ],
      [
        { name: "Fluid ounces in a Starbucks Venti (hot)", value: 20 },
        { name: "HTTP status code for \"I'm a teapot\"", value: 418 },
        { name: "Fluid ounces in a Starbucks Trenta", value: 30 },
        { name: "Fluid ounces in a Starbucks Grande", value: 16 }
      ],
      [
        { name: "Original American colonies", value: 13 },
        { name: "Year Starbucks was founded", value: 1971 },
        { name: "Espresso shots in a doppio", value: 2 },
        { name: "Year the Declaration of Independence was signed", value: 1776 },
        { name: "Fluid ounces in a Starbucks Tall", value: 12 }
      ],
      [
        { name: "Fluid ounces in a Starbucks Venti (iced)", value: 24 },
        { name: "Year Fenway Park opened", value: 1912 },
        { name: "Grams in a pound, rounded", value: 454 },
        { name: "Fluid ounces in a Starbucks Short", value: 8 },
        { name: "Year of the first Boston Marathon", value: 1897 },
        { name: "Year the Red Sox broke the \"Curse of the Bambino\"", value: 2004 }
      ]
    ]
  },

  {
    id: 11, date: "2026-12-17", draft: true, theme: "First Flight Day (Wright brothers, 1903)",
    rounds: [
      [
        { name: "Feet covered by the Wright brothers' first flight", value: 120 },
        { name: "Year of the Wright brothers' first powered flight", value: 1903 },
        { name: "Seconds the Wright brothers' first flight lasted", value: 12 }
      ],
      [
        { name: "Year Chuck Yeager broke the sound barrier", value: 1947 },
        { name: "Engines on a Boeing 747", value: 4 },
        { name: "Year Amelia Earhart flew solo across the Atlantic", value: 1932 },
        { name: "Year Charles Lindbergh flew solo across the Atlantic", value: 1927 }
      ],
      [
        { name: "Code words in the NATO phonetic alphabet", value: 26 },
        { name: "Year the Boeing 747 first flew", value: 1969 },
        { name: "Engines on a Boeing 737", value: 2 },
        { name: "Year Concorde was retired", value: 2003 },
        { name: "Year of the Hindenburg disaster", value: 1937 }
      ],
      [
        { name: "Year the Space Shuttle first launched", value: 1981 },
        { name: "People who have walked on the Moon", value: 12 },
        { name: "Engines on an Airbus A380", value: 4 },
        { name: "Year Sputnik launched", value: 1957 },
        { name: "Successful Apollo Moon landings", value: 6 },
        { name: "Year Yuri Gagarin became the first human in space", value: 1961 }
      ]
    ]
  },

  {
    id: 12, date: "2026-12-18", draft: true,
    rounds: [
      [
        { name: "Balls in a pool set, cue ball included", value: 16 },
        { name: "Points for a bullseye in darts", value: 50 },
        { name: "Pockets on a pool table", value: 6 }
      ],
      [
        { name: "Year the Rubik's Cube was invented", value: 1974 },
        { name: "Ghosts chasing Pac-Man", value: 4 },
        { name: "Slots in a Connect Four grid", value: 42 },
        { name: "Year Pac-Man was released", value: 1980 }
      ],
      [
        { name: "Scrabble points for the letter Q", value: 10 },
        { name: "Year Parker Brothers first sold Monopoly", value: 1935 },
        { name: "Blank tiles in a Scrabble set", value: 2 },
        { name: "Starting cash in classic Monopoly ($)", value: 1500 },
        { name: "Dice used in Yahtzee", value: 5 }
      ],
      [
        { name: "Year Minecraft was fully released", value: 2011 },
        { name: "Ability scores in Dungeons & Dragons", value: 6 },
        { name: "Numbers around a standard dartboard", value: 20 },
        { name: "Year Pokémon Red and Green launched in Japan", value: 1996 },
        { name: "Hole cards dealt to each player in Texas hold 'em", value: 2 },
        { name: "Year the original PlayStation launched in Japan", value: 1994 }
      ]
    ]
  },

  {
    id: 13, date: "2026-12-19", draft: true,
    rounds: [
      [
        { name: "Chambers in the human heart", value: 4 },
        { name: "Bones in the human skull", value: 22 },
        { name: "Pairs of ribs in the human body", value: 12 }
      ],
      [
        { name: "Year Shrek was released", value: 2001 },
        { name: "Year Disney's Snow White was released", value: 1937 },
        { name: "Year Finding Nemo was released", value: 2003 },
        { name: "Year Toy Story was released", value: 1995 }
      ],
      [
        { name: "Golden ratio, to two decimals", value: 1.62 },
        { name: "Degrees in a circle", value: 360 },
        { name: "Pi, to two decimals", value: 3.14 },
        { name: "Sides on a heptagon", value: 7 },
        { name: "Square root of 2, to two decimals", value: 1.41 }
      ],
      [
        { name: "Year of the Great Fire of London", value: 1666 },
        { name: "Year the US Civil War ended", value: 1865 },
        { name: "Year the Magna Carta was sealed", value: 1215 },
        { name: "Year the Mona Lisa was stolen from the Louvre", value: 1911 },
        { name: "Year Columbus first reached the Americas", value: 1492 },
        { name: "Year the Berlin Wall went up", value: 1961 }
      ]
    ]
  },

  {
    id: 14, date: "2026-12-20", draft: true,
    rounds: [
      [
        { name: "US states", value: 50 },
        { name: "Countries China borders by land", value: 14 },
        { name: "States in Brazil", value: 26 }
      ],
      [
        { name: "States of Australia", value: 6 },
        { name: "Countries in the United Kingdom", value: 4 },
        { name: "Provinces of Canada", value: 10 },
        { name: "Boroughs of New York City", value: 5 }
      ],
      [
        { name: "Year Hawaii became a state", value: 1959 },
        { name: "Time zones in the contiguous US", value: 4 },
        { name: "Year California became a state", value: 1850 },
        { name: "Year Las Vegas was founded", value: 1905 },
        { name: "Year the US bought Alaska", value: 1867 }
      ],
      [
        { name: "Stars on the flag of the European Union", value: 12 },
        { name: "Cantons of Switzerland", value: 26 },
        { name: "Stripes on the US flag", value: 13 },
        { name: "Rings on the Olympic flag", value: 5 },
        { name: "Countries in the European Union", value: 27 },
        { name: "Official languages of Switzerland", value: 4 }
      ]
    ]
  },

  {
    id: 15, date: "2026-12-21", draft: true, theme: "Winter Solstice",
    rounds: [
      [
        { name: "Earth's axial tilt, in degrees", value: 23.4 },
        { name: "Planets in the solar system", value: 8 },
        { name: "Days in a Mars year", value: 687 }
      ],
      [
        { name: "Planets with rings", value: 4 },
        { name: "Year Pluto was reclassified as a dwarf planet", value: 2006 },
        { name: "Officially recognized constellations", value: 88 },
        { name: "Moons of Mars", value: 2 }
      ],
      [
        { name: "Days in a lunar cycle, to one decimal", value: 29.5 },
        { name: "Year Halley's Comet last passed by", value: 1986 },
        { name: "Light-years to Proxima Centauri, to one decimal", value: 4.2 },
        { name: "Average Earth–Sun distance, in millions of miles", value: 93 },
        { name: "Traditional phases of the Moon", value: 8 }
      ],
      [
        { name: "Hours of daylight at the South Pole on the December solstice", value: 24 },
        { name: "Year Neptune was discovered", value: 1846 },
        { name: "Hours of daylight at the North Pole on the December solstice", value: 0 },
        { name: "Year the James Webb Space Telescope launched", value: 2021 },
        { name: "Moons of Earth", value: 1 },
        { name: "Year the Hubble Space Telescope launched", value: 1990 }
      ]
    ]
  },

  {
    id: 16, date: "2026-12-22", draft: true,
    rounds: [
      [
        { name: "Year Pepsi was created (as \"Brad's Drink\")", value: 1893 },
        { name: "Cans in a standard case of soda", value: 24 },
        { name: "Year Coca-Cola was invented", value: 1886 }
      ],
      [
        { name: "Fluid ounces in a cup", value: 8 },
        { name: "Teaspoons in a cup", value: 48 },
        { name: "Quarts in a gallon", value: 4 },
        { name: "Tablespoons in a cup", value: 16 }
      ],
      [
        { name: "Year Oreos were introduced", value: 1912 },
        { name: "Eggs in a standard carton", value: 12 },
        { name: "Year sliced bread was first sold", value: 1928 },
        { name: "Fingers in a standard KitKat bar", value: 4 },
        { name: "Year Kraft Macaroni & Cheese launched", value: 1937 }
      ],
      [
        { name: "Member countries of NATO", value: 32 },
        { name: "Hours in a day", value: 24 },
        { name: "Length of an Olympic swimming pool, in meters", value: 50 },
        { name: "Words in the Pledge of Allegiance", value: 31 },
        { name: "Days in a non-leap year", value: 365 },
        { name: "Chromosome pairs in a human cell", value: 23 }
      ]
    ]
  },

  {
    id: 17, date: "2026-12-23", draft: true, theme: "Festivus, for the rest of us",
    rounds: [
      [
        { name: "Seasons of Seinfeld", value: 9 },
        { name: "Year Festivus debuted on Seinfeld", value: 1997 },
        { name: "Year Seinfeld premiered", value: 1989 }
      ],
      [
        { name: "Seasons of Friends", value: 10 },
        { name: "Year Friends premiered", value: 1994 },
        { name: "Episodes of Friends", value: 236 },
        { name: "Seasons of The Office (US)", value: 9 }
      ],
      [
        { name: "Year the first Hunger Games book was published", value: 2008 },
        { name: "Volumes The Lord of the Rings was first published in", value: 3 },
        { name: "Books in the main Harry Potter series", value: 7 },
        { name: "Year The Hobbit was published", value: 1937 },
        { name: "Lines in a limerick", value: 5 }
      ],
      [
        { name: "Year MTV launched", value: 1981 },
        { name: "Year Stranger Things premiered", value: 2016 },
        { name: "Year Saturday Night Live premiered", value: 1975 },
        { name: "Year the first SpongeBob episode aired", value: 1999 },
        { name: "Year Game of Thrones premiered", value: 2011 },
        { name: "Year Netflix started streaming", value: 2007 }
      ]
    ]
  },

  {
    id: 18, date: "2026-12-24", draft: true, theme: "Christmas Eve",
    rounds: [
      [
        { name: "Reindeer named in \"'Twas the Night Before Christmas\"", value: 8 },
        { name: "Year NORAD started tracking Santa", value: 1955 },
        { name: "Year \"'Twas the Night Before Christmas\" was published", value: 1823 }
      ],
      [
        { name: "Year Apollo 8 orbited the Moon on Christmas Eve", value: 1968 },
        { name: "Astronauts aboard Apollo 8", value: 3 },
        { name: "Year of the WWI Christmas truce", value: 1914 },
        { name: "Year \"Silent Night\" was first performed", value: 1818 }
      ],
      [
        { name: "Year It's a Wonderful Life was released", value: 1946 },
        { name: "Ghosts that visit Scrooge after Marley", value: 3 },
        { name: "Year Home Alone was released", value: 1990 },
        { name: "Year A Christmas Carol was published", value: 1843 },
        { name: "Year Die Hard was released", value: 1988 }
      ],
      [
        { name: "Year The Polar Express movie was released", value: 2004 },
        { name: "Year the original Miracle on 34th Street was released", value: 1947 },
        { name: "Year The Santa Clause was released", value: 1994 },
        { name: "Year Elf was released", value: 2003 },
        { name: "Year The Polar Express book was published", value: 1985 },
        { name: "Year National Lampoon's Christmas Vacation was released", value: 1989 }
      ]
    ]
  },

  {
    id: 19, date: "2026-12-25", draft: true, theme: "Christmas Day",
    rounds: [
      [
        { name: "Total gifts given across \"The Twelve Days of Christmas\"", value: 364 },
        { name: "Year Christmas became a US federal holiday", value: 1870 },
        { name: "Days in \"The Twelve Days of Christmas\"", value: 12 }
      ],
      [
        { name: "Swans a-swimming", value: 7 },
        { name: "Lords a-leaping", value: 10 },
        { name: "Geese a-laying", value: 6 },
        { name: "Maids a-milking", value: 8 }
      ],
      [
        { name: "Year How the Grinch Stole Christmas! was published", value: 1957 },
        { name: "Santa's reindeer, Rudolph included", value: 9 },
        { name: "Year The Nutcracker ballet premiered", value: 1892 },
        { name: "Sizes the Grinch's heart grew", value: 3 },
        { name: "Year Rudolph the Red-Nosed Reindeer was created", value: 1939 }
      ],
      [
        { name: "Year A Charlie Brown Christmas first aired", value: 1965 },
        { name: "Year \"Jingle Bells\" was first published", value: 1857 },
        { name: "Year \"All I Want for Christmas Is You\" came out", value: 1994 },
        { name: "Year the first commercial Christmas card was sent", value: 1843 },
        { name: "Year Bing Crosby's \"White Christmas\" came out", value: 1942 },
        { name: "Year Wham!'s \"Last Christmas\" came out", value: 1984 }
      ]
    ]
  },

  {
    id: 20, date: "2026-12-26", draft: true, theme: "Kwanzaa, day 1 · Boxing Day",
    rounds: [
      [
        { name: "Year Kwanzaa was first celebrated", value: 1966 },
        { name: "Black candles on the kinara", value: 1 },
        { name: "Days of Kwanzaa", value: 7 }
      ],
      [
        { name: "Years Nelson Mandela spent in prison", value: 27 },
        { name: "Red candles on the kinara", value: 3 },
        { name: "Year Nelson Mandela became South Africa's president", value: 1994 },
        { name: "Countries in Africa", value: 54 }
      ],
      [
        { name: "Year Kenya became independent", value: 1963 },
        { name: "Countries bordering Lake Victoria", value: 3 },
        { name: "Year the African Union was established", value: 2002 },
        { name: "African countries the Equator crosses", value: 7 },
        { name: "Year Ghana became independent", value: 1957 }
      ],
      [
        { name: "Provinces of South Africa", value: 9 },
        { name: "Year South Africa hosted the FIFA World Cup", value: 2010 },
        { name: "Anniversary of Kwanzaa being marked in 2026", value: 60 },
        { name: "Year Boxing Day became a bank holiday in England", value: 1871 },
        { name: "Official languages of South Africa", value: 12 },
        { name: "Letters in the word \"Kwanzaa\"", value: 7 }
      ]
    ]
  },

  {
    id: 21, date: "2026-12-27", draft: true, theme: "all-code edition",
    rounds: [
      [
        { name: "Weeks in a year", value: 52 },
        { name: "Seconds in a week", value: 604800 },
        { name: "Minutes in a week", value: 10080 }
      ],
      [
        { name: "Characters in standard ASCII", value: 128 },
        { name: "ASCII code for a space", value: 32 },
        { name: "Digits in hexadecimal (0–F)", value: 16 },
        { name: "ASCII code for the digit \"0\"", value: 48 }
      ],
      [
        { name: "Default port for HTTP", value: 80 },
        { name: "Year JavaScript was created", value: 1995 },
        { name: "Default port for SSH", value: 22 },
        { name: "Year Git was created", value: 2005 },
        { name: "Year Python was first released", value: 1991 }
      ],
      [
        { name: "Values a single byte can hold", value: 256 },
        { name: "HTTP status code for \"Forbidden\"", value: 403 },
        { name: "The year the Y2K bug was about", value: 2000 },
        { name: "HTTP status code for \"Moved Permanently\"", value: 301 },
        { name: "Year of the Unix epoch", value: 1970 },
        { name: "Kilobytes in a megabyte (binary)", value: 1024 }
      ]
    ]
  },

  {
    id: 22, date: "2026-12-28", draft: true,
    rounds: [
      [
        { name: "Legs on an insect", value: 6 },
        { name: "Legs on a lobster", value: 10 },
        { name: "Arms on an octopus", value: 8 }
      ],
      [
        { name: "Hearts in a squid", value: 3 },
        { name: "Toes on a cat's front paw", value: 5 },
        { name: "Humps on a Bactrian camel", value: 2 },
        { name: "Stomach compartments in a cow", value: 4 }
      ],
      [
        { name: "Teeth in an adult dog", value: 42 },
        { name: "Vertebrae in a human neck", value: 7 },
        { name: "Chromosomes in a chimpanzee cell", value: 48 },
        { name: "Chromosomes in a dog cell", value: 78 },
        { name: "Teeth in an adult cat", value: 30 }
      ],
      [
        { name: "Year Jaws was released", value: 1975 },
        { name: "Legs on an adult tick", value: 8 },
        { name: "Year the T. rex \"Sue\" was discovered", value: 1990 },
        { name: "Weeks in a full-term human pregnancy", value: 40 },
        { name: "Year Dolly the cloned sheep was born", value: 1996 },
        { name: "Toes on an ostrich foot", value: 2 }
      ]
    ]
  },

  {
    id: 23, date: "2026-12-29", draft: true,
    rounds: [
      [
        { name: "Olympic gold medals won by Michael Phelps", value: 23 },
        { name: "Year of the first modern Olympics", value: 1896 },
        { name: "Total Olympic medals won by Michael Phelps", value: 28 }
      ],
      [
        { name: "Teams in the NHL", value: 32 },
        { name: "Grand Slam tennis tournaments per year", value: 4 },
        { name: "Teams in Major League Baseball", value: 30 },
        { name: "Players per side in cricket", value: 11 }
      ],
      [
        { name: "Meters in one lap of a standard running track", value: 400 },
        { name: "Events in a heptathlon", value: 7 },
        { name: "Kilometers in a marathon, to one decimal", value: 42.2 },
        { name: "Year Usain Bolt set the 100 m world record", value: 2009 },
        { name: "Hurdles in the 110 m hurdles", value: 10 }
      ],
      [
        { name: "Points for a touchdown (before the extra point)", value: 6 },
        { name: "Year of the first FIFA World Cup", value: 1930 },
        { name: "Usain Bolt's 100 m world record, in seconds", value: 9.58 },
        { name: "Points for a field goal", value: 3 },
        { name: "Year the first Super Bowl was played", value: 1967 },
        { name: "Super Bowls won by Tom Brady", value: 7 }
      ]
    ]
  },

  {
    id: 24, date: "2026-12-30", draft: true,
    rounds: [
      [
        { name: "Wheels on an 18-wheeler", value: 18 },
        { name: "Year the Ford Mustang debuted", value: 1964 },
        { name: "Year the first Model T was produced", value: 1908 }
      ],
      [
        { name: "Colors on a Rubik's Cube", value: 6 },
        { name: "Values per channel in 8-bit RGB color", value: 256 },
        { name: "Primary colors of light", value: 3 },
        { name: "Colors in a standard rainbow", value: 7 }
      ],
      [
        { name: "Year the first text message was sent", value: 1992 },
        { name: "Letters in the top row of a QWERTY keyboard", value: 10 },
        { name: "Year the first email was sent", value: 1971 },
        { name: "Year the computer mouse was first demonstrated", value: 1968 },
        { name: "Year the first webcam (a coffee pot cam) went live", value: 1991 }
      ],
      [
        { name: "Year the Nokia 3310 launched", value: 2000 },
        { name: "Year the first Macintosh was released", value: 1984 },
        { name: "Year Wi-Fi (802.11) was first released", value: 1997 },
        { name: "Year Windows 95 launched", value: 1995 },
        { name: "Pins on a USB 2.0 Type-A plug", value: 4 },
        { name: "Year USB was introduced", value: 1996 }
      ]
    ]
  },

  {
    id: 25, date: "2026-12-31", draft: true, theme: "New Year's Eve",
    rounds: [
      [
        { name: "Year the Times Square ball first dropped", value: 1907 },
        { name: "Grapes eaten at midnight in Spain's New Year tradition", value: 12 },
        { name: "Minutes in a year", value: 525600 }
      ],
      [
        { name: "Seconds in a standard New Year's countdown", value: 10 },
        { name: "Year Robert Burns wrote \"Auld Lang Syne\"", value: 1788 },
        { name: "Bottles' worth of champagne in a magnum", value: 2 },
        { name: "Hours ahead of UTC on Kiribati's Line Islands (first to hit midnight)", value: 14 }
      ],
      [
        { name: "The year that starts at midnight tonight", value: 2027 },
        { name: "Bottles' worth of champagne in a Jeroboam", value: 4 },
        { name: "Seconds in a non-leap year", value: 31536000 },
        { name: "Hours behind UTC on Baker Island (last to hit midnight)", value: 12 },
        { name: "Days in 2027", value: 365 }
      ],
      [
        { name: "Seconds it takes the Times Square ball to drop", value: 60 },
        { name: "Months with 31 days", value: 7 },
        { name: "Next leap year after 2027", value: 2028 },
        { name: "Year (BCE) Julius Caesar's calendar took effect", value: 45 },
        { name: "Year the Gregorian calendar was introduced", value: 1582 },
        { name: "Leap years in a typical century", value: 24 }
      ]
    ]
  }
];
