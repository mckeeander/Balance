/* ===================================================================
   HUMAN SORT — PUZZLES
   -------------------------------------------------------------------
   - "date" is the local day a puzzle goes live.
   - "draft: true" keeps a puzzle OFF the live site. Delete that line
     to approve it. Drafts can still be played from /lab.html.
   - "theme" (optional) shows as a "special edition" line.
   - Each round is listed in the scrambled order players first see.
     Values must be distinct within a round. 3-item rounds should be
     close together (no runaway outliers).
   =================================================================== */
window.PUZZLES = [
  {
    id: 1, date: "2026-12-07",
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
        { name: "Feet in a kilometer, rounded", value: 3281 },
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
        { name: "Minutes in a day", value: 1440 },
        { name: "Year Disneyland opened", value: 1955 }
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
        { name: "Legs on a spider", value: 8 }
      ]
    ]
  },

  {
    id: 4, date: "2026-12-10", draft: true, theme: "Nobel Prize Day",
    rounds: [
      [
        { name: "Atomic number of einsteinium", value: 99 },
        { name: "Atomic number of nobelium", value: 102 },
        { name: "Atomic number of curium", value: 96 }
      ],
      [
        { name: "Nobel Prizes won by Marie Curie", value: 2 },
        { name: "Year Alfred Nobel died", value: 1896 },
        { name: "Year the first Nobel Prizes were awarded", value: 1901 },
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
        { name: "Points on the Star of David", value: 6 },
        { name: "Nights of Hanukkah", value: 8 }
      ],
      [
        { name: "Candles lit over all of Hanukkah, not counting the shamash", value: 36 },
        { name: "Sides on a dreidel", value: 4 },
        { name: "Candles lit over all of Hanukkah, shamash included", value: 44 },
        { name: "Letters in the Hebrew alphabet", value: 22 }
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
        { name: "Year the Empire State Building was completed", value: 1931 },
        { name: "Year the Statue of Liberty was dedicated", value: 1886 },
        { name: "Year the Hoover Dam was completed", value: 1936 }
      ],
      [
        { name: "Seconds in a day", value: 86400 },
        { name: "Teaspoons in a tablespoon", value: 3 },
        { name: "Squares on a standard Battleship grid", value: 100 },
        { name: "Players per side on a soccer field", value: 11 }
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
        { name: "Bones in one human foot", value: 26 },
        { name: "Teams in the NBA", value: 30 }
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
        { name: "Year Apple was founded", value: 1976 },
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
        { name: "Year the Antarctic Treaty was signed", value: 1959 },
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
        { name: "Men in Amundsen's South Pole party", value: 5 },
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
        { name: "Year YouTube was founded", value: 2005 },
        { name: "Year Seattle's Space Needle opened", value: 1962 },
        { name: "Year the first iPhone was released", value: 2007 }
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
        { name: "Inches in a foot", value: 12 }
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
        { name: "HTTP status code for \"I'm a teapot\"", value: 418 },
        { name: "Chests of tea dumped in the Boston Tea Party", value: 342 },
        { name: "Grams in a pound, rounded", value: 454 }
      ],
      [
        { name: "Fluid ounces in a Starbucks Venti (hot)", value: 20 },
        { name: "Ships raided in the Boston Tea Party", value: 3 },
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
        { name: "Year of the Boston Tea Party", value: 1773 },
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
        { name: "Year Charles Lindbergh flew solo across the Atlantic", value: 1927 },
        { name: "Year of the Wright brothers' first powered flight", value: 1903 },
        { name: "Year Amelia Earhart flew solo across the Atlantic", value: 1932 }
      ],
      [
        { name: "Year Chuck Yeager broke the sound barrier", value: 1947 },
        { name: "Engines on a Boeing 747", value: 4 },
        { name: "Seconds the Wright brothers' first flight lasted", value: 12 },
        { name: "Feet covered by the Wright brothers' first flight", value: 120 }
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
        { name: "Scrabble points for the letter Q", value: 10 },
        { name: "Numbers around a standard dartboard", value: 20 }
      ],
      [
        { name: "Year the Rubik's Cube was invented", value: 1974 },
        { name: "Ghosts chasing Pac-Man", value: 4 },
        { name: "Slots in a Connect Four grid", value: 42 },
        { name: "Year Pac-Man was released", value: 1980 }
      ],
      [
        { name: "Pockets on a pool table", value: 6 },
        { name: "Year Parker Brothers first sold Monopoly", value: 1935 },
        { name: "Blank tiles in a Scrabble set", value: 2 },
        { name: "Starting cash in classic Monopoly ($)", value: 1500 },
        { name: "Dice used in Yahtzee", value: 5 }
      ],
      [
        { name: "Year Minecraft was fully released", value: 2011 },
        { name: "Ability scores in Dungeons & Dragons", value: 6 },
        { name: "Points for a bullseye in darts", value: 50 },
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
        { name: "Pairs of ribs in the human body", value: 12 },
        { name: "Chambers in the human heart", value: 4 },
        { name: "Sides on a heptagon", value: 7 }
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
        { name: "Bones in the human skull", value: 22 },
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
        { name: "Countries in the European Union", value: 27 },
        { name: "US states", value: 50 },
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
        { name: "Countries China borders by land", value: 14 },
        { name: "Official languages of Switzerland", value: 4 }
      ]
    ]
  },

  {
    id: 15, date: "2026-12-21", draft: true, theme: "Winter Solstice",
    rounds: [
      [
        { name: "Officially recognized constellations", value: 88 },
        { name: "Earth days in a year on Venus, rounded", value: 225 },
        { name: "Average Earth–Sun distance, in millions of miles", value: 93 }
      ],
      [
        { name: "Planets with rings", value: 4 },
        { name: "Year Pluto was reclassified as a dwarf planet", value: 2006 },
        { name: "Days in a Mars year", value: 687 },
        { name: "Moons of Mars", value: 2 }
      ],
      [
        { name: "Days in a lunar cycle, to one decimal", value: 29.5 },
        { name: "Year Halley's Comet last passed by", value: 1986 },
        { name: "Light-years to Proxima Centauri, to one decimal", value: 4.2 },
        { name: "Earth's axial tilt, in degrees", value: 23.4 },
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
        { name: "Year Oreos were introduced", value: 1912 },
        { name: "Year Coca-Cola was invented", value: 1886 }
      ],
      [
        { name: "Fluid ounces in a cup", value: 8 },
        { name: "Teaspoons in a cup", value: 48 },
        { name: "Quarts in a gallon", value: 4 },
        { name: "Tablespoons in a cup", value: 16 }
      ],
      [
        { name: "Cans in a standard case of soda", value: 24 },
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
        { name: "Year Festivus debuted on Seinfeld", value: 1997 },
        { name: "Year Seinfeld premiered", value: 1989 },
        { name: "Year Friends premiered", value: 1994 }
      ],
      [
        { name: "Seasons of Friends", value: 10 },
        { name: "Seasons of Seinfeld", value: 9 },
        { name: "Episodes of Friends", value: 236 },
        { name: "Episodes of Seinfeld", value: 180 }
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
        { name: "Year \"'Twas the Night Before Christmas\" was published", value: 1823 },
        { name: "Year \"Silent Night\" was first performed", value: 1818 },
        { name: "Year A Christmas Carol was published", value: 1843 }
      ],
      [
        { name: "Year Apollo 8 orbited the Moon on Christmas Eve", value: 1968 },
        { name: "Astronauts aboard Apollo 8", value: 3 },
        { name: "Year of the WWI Christmas truce", value: 1914 },
        { name: "Year NORAD started tracking Santa", value: 1955 }
      ],
      [
        { name: "Year It's a Wonderful Life was released", value: 1946 },
        { name: "Ghosts that visit Scrooge after Marley", value: 3 },
        { name: "Year Home Alone was released", value: 1990 },
        { name: "Reindeer named in \"'Twas the Night Before Christmas\"", value: 8 },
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
        { name: "Year \"Jingle Bells\" was first published", value: 1857 },
        { name: "Year Christmas became a US federal holiday", value: 1870 },
        { name: "Year the first commercial Christmas card was sent", value: 1843 }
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
        { name: "Total gifts given across \"The Twelve Days of Christmas\"", value: 364 },
        { name: "Year \"All I Want for Christmas Is You\" came out", value: 1994 },
        { name: "Days in \"The Twelve Days of Christmas\"", value: 12 },
        { name: "Year Bing Crosby's \"White Christmas\" came out", value: 1942 },
        { name: "Year Wham!'s \"Last Christmas\" came out", value: 1984 }
      ]
    ]
  },

  {
    id: 20, date: "2026-12-26", draft: true, theme: "Kwanzaa, day 1 · Boxing Day",
    rounds: [
      [
        { name: "Year Kenya became independent", value: 1963 },
        { name: "Year Kwanzaa was first celebrated", value: 1966 },
        { name: "Year Ghana became independent", value: 1957 }
      ],
      [
        { name: "Years Nelson Mandela spent in prison", value: 27 },
        { name: "Red candles on the kinara", value: 3 },
        { name: "Year Nelson Mandela became South Africa's president", value: 1994 },
        { name: "Countries in Africa", value: 54 }
      ],
      [
        { name: "Black candles on the kinara", value: 1 },
        { name: "Countries bordering Lake Victoria", value: 3 },
        { name: "Year the African Union was established", value: 2002 },
        { name: "African countries the Equator crosses", value: 7 },
        { name: "Year Tanzania was formed", value: 1964 }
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
        { name: "ASCII code for a space", value: 32 },
        { name: "ASCII code for the digit \"0\"", value: 48 }
      ],
      [
        { name: "Characters in standard ASCII", value: 128 },
        { name: "Seconds in a week", value: 604800 },
        { name: "Digits in hexadecimal (0–F)", value: 16 },
        { name: "Minutes in a week", value: 10080 }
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
        { name: "Total Olympic medals won by Michael Phelps", value: 28 },
        { name: "Olympic gold medals won by Michael Phelps", value: 23 },
        { name: "Teams in the NHL", value: 32 }
      ],
      [
        { name: "Year of the first modern Olympics", value: 1896 },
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
        { name: "Year the Ford Mustang debuted", value: 1964 },
        { name: "Year the first Model T was produced", value: 1908 },
        { name: "Year the first email was sent", value: 1971 }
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
        { name: "Wheels on an 18-wheeler", value: 18 },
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
        { name: "Year Robert Burns wrote \"Auld Lang Syne\"", value: 1788 },
        { name: "Year the Times Square ball first dropped", value: 1907 },
        { name: "Year the Gregorian calendar was introduced", value: 1582 }
      ],
      [
        { name: "Seconds in a standard New Year's countdown", value: 10 },
        { name: "Minutes in a year", value: 525600 },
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
        { name: "Grapes eaten at midnight in Spain's New Year tradition", value: 12 },
        { name: "Leap years in a typical century", value: 24 }
      ]
    ]
  },

  {
    id: 26, date: "2027-01-01", draft: true, theme: "New Year's Day",
    rounds: [
      [
        { name: "Year Australia federated (on Jan 1)", value: 1901 },
        { name: "Year of the first Rose Parade", value: 1890 },
        { name: "Year Ellis Island opened (on Jan 1)", value: 1892 }
      ],
      [
        { name: "Year Czechoslovakia split in two (on Jan 1)", value: 1993 },
        { name: "Year euro cash entered circulation", value: 2002 },
        { name: "Year the internet switched to TCP/IP (on Jan 1)", value: 1983 },
        { name: "Year the euro launched as a currency", value: 1999 }
      ],
      [
        { name: "Year the Rose Bowl stadium opened", value: 1922 },
        { name: "Faces of Janus, the god January is named for", value: 2 },
        { name: "Year the Emancipation Proclamation took effect", value: 1863 },
        { name: "Year the UK joined the European Economic Community", value: 1973 },
        { name: "Year of the first Rose Bowl game", value: 1902 }
      ],
      [
        { name: "Days in January", value: 31 },
        { name: "Year Utah became a state", value: 1896 },
        { name: "Year Alaska became a state", value: 1959 },
        { name: "Months whose names start with J", value: 3 },
        { name: "Year New Mexico became a state", value: 1912 },
        { name: "Year Georgia ratified the US Constitution", value: 1788 }
      ]
    ]
  },

  {
    id: 27, date: "2027-01-02", draft: true, theme: "Science Fiction Day (Asimov's birthday)",
    rounds: [
      [
        { name: "Days in Jules Verne's trip around the world", value: 80 },
        { name: "Answer to life, the universe and everything (Hitchhiker's Guide)", value: 42 },
        { name: "Miles per hour the DeLorean needs to time travel", value: 88 }
      ],
      [
        { name: "Year The Time Machine was published", value: 1895 },
        { name: "Year Asimov's I, Robot was published", value: 1950 },
        { name: "Year Frankenstein was published", value: 1818 },
        { name: "Year The War of the Worlds was published", value: 1898 }
      ],
      [
        { name: "Year Fahrenheit 451 was published", value: 1953 },
        { name: "Year Neuromancer was published", value: 1984 },
        { name: "Year Brave New World was published", value: 1932 },
        { name: "Year Dune was published", value: 1965 },
        { name: "Year Nineteen Eighty-Four was published", value: 1949 }
      ],
      [
        { name: "Starship Enterprise registry number (NCC-____)", value: 1701 },
        { name: "Gigawatts needed to power the DeLorean", value: 1.21 },
        { name: "Year the original Blade Runner is set in", value: 2019 },
        { name: "HAL's model number in 2001: A Space Odyssey", value: 9000 },
        { name: "Seasons of the original Star Trek", value: 3 },
        { name: "Year Star Trek first premiered", value: 1966 }
      ]
    ]
  },

  {
    id: 28, date: "2027-01-03", draft: true, theme: "Tolkien's birthday",
    rounds: [
      [
        { name: "Dwarves in Thorin's company in The Hobbit", value: 13 },
        { name: "Rings of Power given to the Dwarf-lords", value: 7 },
        { name: "Members of the Fellowship of the Ring", value: 9 }
      ],
      [
        { name: "Frodo's age at Bilbo's farewell party", value: 33 },
        { name: "Bilbo's age at his farewell party", value: 111 },
        { name: "Rings of Power in total, the One Ring included", value: 20 },
        { name: "Oscars won by The Return of the King", value: 11 }
      ],
      [
        { name: "Year Tolkien died", value: 1973 },
        { name: "Year Tolkien was born", value: 1892 },
        { name: "Year The Return of the King book was published", value: 1955 },
        { name: "Year The Silmarillion was published", value: 1977 },
        { name: "Year The Fellowship of the Ring book was published", value: 1954 }
      ],
      [
        { name: "Year the first Hobbit movie was released", value: 2012 },
        { name: "Rings of Power given to Men", value: 9 },
        { name: "Year The Return of the King movie was released", value: 2003 },
        { name: "Movies in Peter Jackson's Hobbit trilogy", value: 3 },
        { name: "Year The Fellowship of the Ring movie was released", value: 2001 },
        { name: "Tolkien's age when he died", value: 81 }
      ]
    ]
  },

  {
    id: 29, date: "2027-01-04", draft: true, theme: "World Braille Day",
    rounds: [
      [
        { name: "Dots in an 8-dot (computer) braille cell", value: 8 },
        { name: "Louis Braille's age when he invented his system", value: 15 },
        { name: "Dots in a standard braille cell", value: 6 }
      ],
      [
        { name: "Year Braille's system was first published", value: 1829 },
        { name: "Year Louis Braille died", value: 1852 },
        { name: "Year Louis Braille was born", value: 1809 },
        { name: "Year of the first Morse code telegraph message", value: 1844 }
      ],
      [
        { name: "Year Helen Keller graduated from Radcliffe", value: 1904 },
        { name: "Year the Americans with Disabilities Act was signed", value: 1990 },
        { name: "Year Gallaudet University was founded", value: 1864 },
        { name: "Year The Seeing Eye guide dog school was founded", value: 1929 },
        { name: "Year Helen Keller was born", value: 1880 }
      ],
      [
        { name: "Highest pitch humans can hear, in Hz", value: 20000 },
        { name: "Dashes in SOS in Morse code", value: 3 },
        { name: "Dot patterns possible in a 6-dot braille cell, blank included", value: 64 },
        { name: "Year World Braille Day was first observed", value: 2019 },
        { name: "Traditional human senses", value: 5 },
        { name: "Lowest pitch humans can hear, in Hz", value: 20 }
      ]
    ]
  },

  {
    id: 30, date: "2027-01-05", draft: true,
    rounds: [
      [
        { name: "Year the Brooklyn Bridge opened", value: 1883 },
        { name: "Year the Panama Canal opened", value: 1914 },
        { name: "Year the Suez Canal opened", value: 1869 }
      ],
      [
        { name: "Height of the Eiffel Tower in meters", value: 330 },
        { name: "Floors in the Empire State Building", value: 102 },
        { name: "Height of the Burj Khalifa in meters", value: 828 },
        { name: "Floors in the Burj Khalifa", value: 163 }
      ],
      [
        { name: "Year the Sydney Opera House opened", value: 1973 },
        { name: "Year the Colosseum opened (CE)", value: 80 },
        { name: "Year the Washington Monument was completed", value: 1884 },
        { name: "Year the Gateway Arch was completed", value: 1965 },
        { name: "Year Toronto's CN Tower opened", value: 1976 }
      ],
      [
        { name: "Height of the Washington Monument in feet", value: 555 },
        { name: "Faces carved into Mount Rushmore", value: 4 },
        { name: "Length of the Golden Gate Bridge's main span in feet", value: 4200 },
        { name: "Height of Seattle's Space Needle in feet", value: 605 },
        { name: "Height of the Gateway Arch in feet", value: 630 },
        { name: "Height of each Mount Rushmore face in feet", value: 60 }
      ]
    ]
  },

  {
    id: 31, date: "2027-01-06", draft: true,
    rounds: [
      [
        { name: "Pieces on a chessboard at the start of a game", value: 32 },
        { name: "Cards in a pinochle deck", value: 48 },
        { name: "Cards in a euchre deck", value: 24 }
      ],
      [
        { name: "Territories on a Risk board", value: 42 },
        { name: "Rooms in classic Clue", value: 9 },
        { name: "Cards in a deck of Set", value: 81 },
        { name: "Word cards on a Codenames grid", value: 25 }
      ],
      [
        { name: "Year Trivial Pursuit was released", value: 1981 },
        { name: "Year Risk was first published", value: 1957 },
        { name: "Year Catan was released", value: 1995 },
        { name: "Year Clue (Cluedo) was first published", value: 1949 },
        { name: "Year Uno was created", value: 1971 }
      ],
      [
        { name: "Victory points needed to win Catan", value: 10 },
        { name: "Points for scoring a Yahtzee", value: 50 },
        { name: "Players needed for a game of bridge", value: 4 },
        { name: "Hex land tiles in base Catan", value: 19 },
        { name: "Categories in Trivial Pursuit", value: 6 },
        { name: "Resource types in Catan", value: 5 }
      ]
    ]
  },

  {
    id: 32, date: "2027-01-07", draft: true,
    rounds: [
      [
        { name: "Year of the first Grammy Awards", value: 1959 },
        { name: "Year of the first Academy Awards", value: 1929 },
        { name: "Year of the first Emmy Awards", value: 1949 }
      ],
      [
        { name: "Weight of an Oscar statuette in pounds", value: 8.5 },
        { name: "Competitive Oscars won by Walt Disney", value: 22 },
        { name: "Height of an Oscar statuette in inches", value: 13.5 },
        { name: "Most Best Picture nominees allowed per year", value: 10 }
      ],
      [
        { name: "Year Psycho was released", value: 1960 },
        { name: "Year The Wizard of Oz was released", value: 1939 },
        { name: "Year The Godfather was released", value: 1972 },
        { name: "Year Casablanca was released", value: 1942 },
        { name: "Year Citizen Kane was released", value: 1941 }
      ],
      [
        { name: "Year The Dark Knight was released", value: 2008 },
        { name: "Oscars won by Titanic", value: 11 },
        { name: "Year Jurassic Park was released", value: 1993 },
        { name: "Year Parasite won Best Picture", value: 2020 },
        { name: "Year Titanic was released", value: 1997 },
        { name: "Year Avatar was released", value: 2009 }
      ]
    ]
  },

  {
    id: 33, date: "2027-01-08", draft: true, theme: "Elvis & Bowie's shared birthday",
    rounds: [
      [
        { name: "RPM of old shellac records", value: 78 },
        { name: "RPM of an LP record, to two decimals", value: 33.33 },
        { name: "RPM of a vinyl single", value: 45 }
      ],
      [
        { name: "Year David Bowie was born", value: 1947 },
        { name: "Year \"Heartbreak Hotel\" was released", value: 1956 },
        { name: "Year Elvis Presley was born", value: 1935 },
        { name: "Year Elvis bought Graceland", value: 1957 }
      ],
      [
        { name: "Year Elvis died", value: 1977 },
        { name: "Year Bowie released \"Let's Dance\"", value: 1983 },
        { name: "Year Bowie released \"Space Oddity\"", value: 1969 },
        { name: "Year Graceland opened to the public", value: 1982 },
        { name: "Year Bowie released Ziggy Stardust", value: 1972 }
      ],
      [
        { name: "Elvis's age when he died", value: 42 },
        { name: "Year David Bowie died", value: 2016 },
        { name: "Billboard Hot 100 #1 hits by Elvis", value: 18 },
        { name: "Bowie's age when he died", value: 69 },
        { name: "Year the Sony Walkman launched", value: 1979 },
        { name: "Billboard Hot 100 #1 hits by the Beatles", value: 20 }
      ]
    ]
  },

  {
    id: 34, date: "2027-01-09", draft: true, theme: "the iPhone turns 20",
    rounds: [
      [
        { name: "Year the iPad launched", value: 2010 },
        { name: "Year the App Store launched", value: 2008 },
        { name: "Year Siri debuted on the iPhone", value: 2011 }
      ],
      [
        { name: "Year the Motorola Razr launched", value: 2004 },
        { name: "Year of the first handheld cellphone call", value: 1973 },
        { name: "Year the Apple Watch launched", value: 2015 },
        { name: "Year the first iPod launched", value: 2001 }
      ],
      [
        { name: "Original iPhone screen size in inches", value: 3.5 },
        { name: "Songs the first iPod could hold, as advertised", value: 1000 },
        { name: "Original iPhone camera, in megapixels", value: 2 },
        { name: "Original iPhone launch price in dollars (8 GB)", value: 599 },
        { name: "Original iPhone's largest storage at launch, in GB", value: 8 }
      ],
      [
        { name: "Characters allowed in a single SMS", value: 160 },
        { name: "Year the first Android phone launched", value: 2008 },
        { name: "Year iPhones switched to USB-C", value: 2023 },
        { name: "Pins on a Lightning connector", value: 8 },
        { name: "Years since the first iPhone was announced", value: 20 },
        { name: "Year Face ID debuted", value: 2017 }
      ]
    ]
  },

  {
    id: 35, date: "2027-01-10", draft: true, theme: "the London Underground's birthday (1863)",
    rounds: [
      [
        { name: "Year the Paris Métro opened", value: 1900 },
        { name: "Year the London Underground opened", value: 1863 },
        { name: "Year Boston's first subway opened", value: 1897 }
      ],
      [
        { name: "Year the Moscow Metro opened", value: 1935 },
        { name: "Year the New York City Subway opened", value: 1904 },
        { name: "Year San Francisco's BART opened", value: 1972 },
        { name: "Year the Tokyo subway opened", value: 1927 }
      ],
      [
        { name: "Standard railroad track gauge in inches", value: 56.5 },
        { name: "Year Amtrak was created", value: 1971 },
        { name: "Stations in the New York City Subway", value: 472 },
        { name: "Lines on the London Underground", value: 11 },
        { name: "Year the first Shinkansen bullet train ran", value: 1964 }
      ],
      [
        { name: "Number of the longest US Interstate", value: 90 },
        { name: "Year Route 66 was established", value: 1926 },
        { name: "Miles on the original Route 66", value: 2448 },
        { name: "States Route 66 passed through", value: 8 },
        { name: "Year the US Interstate system was approved", value: 1956 },
        { name: "Route number of the famous \"Mother Road\"", value: 66 }
      ]
    ]
  },

  {
    id: 36, date: "2027-01-11", draft: true,
    rounds: [
      [
        { name: "Days in a fortnight", value: 14 },
        { name: "Hours in half a day", value: 12 },
        { name: "Weeks in a quarter of a year", value: 13 }
      ],
      [
        { name: "Cards in a bridge hand", value: 13 },
        { name: "Cards in a cribbage hand (after the crib)", value: 4 },
        { name: "Cards dealt to each player in gin rummy", value: 10 },
        { name: "Cards in a poker hand", value: 5 }
      ],
      [
        { name: "Countries in Central America", value: 7 },
        { name: "Sovereign countries in Oceania", value: 14 },
        { name: "Benelux countries", value: 3 },
        { name: "Sovereign countries in the Caribbean", value: 13 },
        { name: "Nordic countries", value: 5 }
      ],
      [
        { name: "Year Finland became independent", value: 1917 },
        { name: "Official languages of Finland", value: 2 },
        { name: "Year Sweden joined NATO", value: 2024 },
        { name: "Year Norway became independent from Sweden", value: 1905 },
        { name: "Year Finland joined NATO", value: 2023 },
        { name: "Year Iceland became a republic", value: 1944 }
      ]
    ]
  },

  {
    id: 37, date: "2027-01-12", draft: true,
    rounds: [
      [
        { name: "Atomic number of neon", value: 10 },
        { name: "Atomic number of oxygen", value: 8 },
        { name: "Atomic number of sodium", value: 11 }
      ],
      [
        { name: "Atomic number of lead", value: 82 },
        { name: "Atomic number of copper", value: 29 },
        { name: "Atomic number of uranium", value: 92 },
        { name: "Atomic number of silver", value: 47 }
      ],
      [
        { name: "Elements whose symbol is a single letter", value: 14 },
        { name: "Classic states of matter", value: 3 },
        { name: "Exponent in Avogadro's number (6.02 × 10^?)", value: 23 },
        { name: "pH of pure water", value: 7 },
        { name: "Noble gases found in nature", value: 6 }
      ],
      [
        { name: "Year the neutron was discovered", value: 1932 },
        { name: "Year Mendeleev published the periodic table", value: 1869 },
        { name: "Year Rutherford discovered the atomic nucleus", value: 1911 },
        { name: "Year Marie Curie discovered radium", value: 1898 },
        { name: "Year Einstein published special relativity", value: 1905 },
        { name: "Year the electron was discovered", value: 1897 }
      ]
    ]
  },

  {
    id: 38, date: "2027-01-13", draft: true,
    rounds: [
      [
        { name: "Year the first Taco Bell opened", value: 1962 },
        { name: "Year the first In-N-Out opened", value: 1948 },
        { name: "Year the first KFC franchise opened", value: 1952 }
      ],
      [
        { name: "Year the first Subway opened", value: 1965 },
        { name: "Year the first Dairy Queen opened", value: 1940 },
        { name: "Year the first Chick-fil-A restaurant opened", value: 1967 },
        { name: "Year the first Pizza Hut opened", value: 1958 }
      ],
      [
        { name: "Year the Happy Meal debuted", value: 1979 },
        { name: "Year Pop-Tarts launched", value: 1964 },
        { name: "Year Chicken McNuggets went nationwide", value: 1983 },
        { name: "Year the Big Mac went nationwide", value: 1968 },
        { name: "Year Ben & Jerry's was founded", value: 1978 }
      ],
      [
        { name: "Ice cream flavors in Baskin-Robbins' name-brand number", value: 31 },
        { name: "Beef patties on a Big Mac", value: 2 },
        { name: "Varieties in Heinz's famous slogan", value: 57 },
        { name: "Ounces in a Quarter Pounder patty, before cooking", value: 4 },
        { name: "Herbs and spices in KFC's original recipe", value: 11 },
        { name: "Bun pieces on a Big Mac", value: 3 }
      ]
    ]
  },

  {
    id: 39, date: "2027-01-14", draft: true,
    rounds: [
      [
        { name: "Year the Trieste reached the bottom of the Challenger Deep", value: 1960 },
        { name: "Year the Titanic wreck was found", value: 1985 },
        { name: "Year Cousteau co-invented the Aqua-Lung", value: 1943 }
      ],
      [
        { name: "Height of Mount Everest in feet", value: 29032 },
        { name: "Height of Denali in feet", value: 20310 },
        { name: "Depth of the Challenger Deep in feet, to the nearest thousand", value: 36000 },
        { name: "Height of K2 in feet", value: 28251 }
      ],
      [
        { name: "Species of sea turtle", value: 7 },
        { name: "Bones in a shark's skeleton", value: 0 },
        { name: "Percent of Earth's surface covered by water", value: 71 },
        { name: "Long hunting tentacles on a squid", value: 2 },
        { name: "Arms on a squid, tentacles not counted", value: 8 }
      ],
      [
        { name: "Year the Monterey Bay Aquarium opened", value: 1984 },
        { name: "Year Moby-Dick was published", value: 1851 },
        { name: "Year Disney's The Little Mermaid was released", value: 1989 },
        { name: "Year Cousteau's The Silent World won the Palme d'Or", value: 1956 },
        { name: "Year SeaWorld San Diego opened", value: 1964 },
        { name: "Year the Great Barrier Reef became a World Heritage Site", value: 1981 }
      ]
    ]
  },

  {
    id: 40, date: "2027-01-15", draft: true, theme: "Wikipedia Day",
    rounds: [
      [
        { name: "Year the Wikimedia Foundation was founded", value: 2003 },
        { name: "Year Nupedia, Wikipedia's predecessor, launched", value: 2000 },
        { name: "Year English Wikipedia reached 1 million articles", value: 2006 }
      ],
      [
        { name: "Year of Wikipedia's SOPA blackout protest", value: 2012 },
        { name: "Year English Wikipedia reached 6 million articles", value: 2020 },
        { name: "Year the first wiki (WikiWikiWeb) launched", value: 1995 },
        { name: "Year English Wikipedia reached 5 million articles", value: 2015 }
      ],
      [
        { name: "Year the first website went live", value: 1991 },
        { name: "Year the Encyclopaedia Britannica was first published", value: 1768 },
        { name: "Year Yahoo was founded", value: 1994 },
        { name: "Year the first full Oxford English Dictionary was completed", value: 1928 },
        { name: "Year the .com domain was introduced", value: 1985 }
      ],
      [
        { name: "Wikipedia's age today, in years", value: 26 },
        { name: "Year Reddit launched", value: 2005 },
        { name: "Volumes in the final printed Britannica", value: 32 },
        { name: "HTTP status code for \"Too Many Requests\"", value: 429 },
        { name: "Letters in \"Wikipedia\"", value: 9 },
        { name: "Year Craigslist started", value: 1995 }
      ]
    ]
  },

  {
    id: 41, date: "2027-01-16", draft: true,
    rounds: [
      [
        { name: "Players per side in field hockey", value: 11 },
        { name: "Players per side in water polo", value: 7 },
        { name: "Players per side in men's field lacrosse", value: 10 }
      ],
      [
        { name: "Players per side in rugby league", value: 13 },
        { name: "Players per side in Australian rules football", value: 18 },
        { name: "Players per side in ultimate frisbee", value: 7 },
        { name: "Players per side in hurling", value: 15 }
      ],
      [
        { name: "Length of a cricket pitch in yards", value: 22 },
        { name: "Feet from the pitcher's rubber to home plate", value: 60.5 },
        { name: "Maximum weight of a bowling ball in pounds", value: 16 },
        { name: "Feet between bases in MLB", value: 90 },
        { name: "Diameter of a basketball hoop in inches", value: 18 }
      ],
      [
        { name: "Length of a tennis court in feet", value: 78 },
        { name: "Diameter of a golf hole in inches", value: 4.25 },
        { name: "Width of an NFL field in feet", value: 160 },
        { name: "Height of a tennis net at the center, in inches", value: 36 },
        { name: "Length of an NBA court in feet", value: 94 },
        { name: "Height of an NHL goal in feet", value: 4 }
      ]
    ]
  },

  {
    id: 42, date: "2027-01-17", draft: true, theme: "Ben Franklin's birthday",
    rounds: [
      [
        { name: "Year Poor Richard's Almanack was first published", value: 1732 },
        { name: "Year of Franklin's kite experiment", value: 1752 },
        { name: "Year Benjamin Franklin was born", value: 1706 }
      ],
      [
        { name: "Year Franklin became the first Postmaster General", value: 1775 },
        { name: "Children Franklin's father had", value: 17 },
        { name: "Year Benjamin Franklin died", value: 1790 },
        { name: "Franklin's age when he signed the Declaration", value: 70 }
      ],
      [
        { name: "Bill with Andrew Jackson's portrait", value: 20 },
        { name: "Bill with Benjamin Franklin's portrait", value: 100 },
        { name: "Bill with Abraham Lincoln's portrait", value: 5 },
        { name: "Bill with Ulysses S. Grant's portrait", value: 50 },
        { name: "Bill with Alexander Hamilton's portrait", value: 10 }
      ],
      [
        { name: "Year Lincoln first appeared on the penny", value: 1909 },
        { name: "Grams in a US nickel", value: 5 },
        { name: "Year the US Mint stopped making pennies", value: 2025 },
        { name: "Ridges on the edge of a US quarter", value: 119 },
        { name: "Year the US Mint was established", value: 1792 },
        { name: "Year the first US paper \"greenbacks\" were issued", value: 1861 }
      ]
    ]
  },

  {
    id: 43, date: "2027-01-18", draft: true, theme: "Martin Luther King Jr. Day",
    rounds: [
      [
        { name: "Year the Montgomery bus boycott began", value: 1955 },
        { name: "Year of the Greensboro lunch counter sit-ins", value: 1960 },
        { name: "Year of Brown v. Board of Education", value: 1954 }
      ],
      [
        { name: "Year the Civil Rights Act was signed", value: 1964 },
        { name: "Year Martin Luther King Jr. was born", value: 1929 },
        { name: "Year the Voting Rights Act was signed", value: 1965 },
        { name: "Year of the \"I Have a Dream\" speech", value: 1963 }
      ],
      [
        { name: "Year MLK Day was observed in all 50 states", value: 2000 },
        { name: "Year Jackie Robinson broke MLB's color barrier", value: 1947 },
        { name: "Year the MLK Memorial in DC was dedicated", value: 2011 },
        { name: "Year MLK Day was signed into law", value: 1983 },
        { name: "Year MLK Day was first observed", value: 1986 }
      ],
      [
        { name: "Miles in the Selma to Montgomery march", value: 54 },
        { name: "Year the 24th Amendment banned poll taxes", value: 1964 },
        { name: "Dr. King's age when he died", value: 39 },
        { name: "Days the Montgomery bus boycott lasted", value: 381 },
        { name: "Date of MLK Day in January 2027", value: 18 },
        { name: "Rosa Parks's age when she was arrested", value: 42 }
      ]
    ]
  },

  {
    id: 44, date: "2027-01-19", draft: true, theme: "Edgar Allan Poe's birthday",
    rounds: [
      [
        { name: "Year Jane Eyre was published", value: 1847 },
        { name: "Year Pride and Prejudice was published", value: 1813 },
        { name: "Year Poe's \"The Raven\" was published", value: 1845 }
      ],
      [
        { name: "Year The Catcher in the Rye was published", value: 1951 },
        { name: "Year The Great Gatsby was published", value: 1925 },
        { name: "Year To Kill a Mockingbird was published", value: 1960 },
        { name: "Year Of Mice and Men was published", value: 1937 }
      ],
      [
        { name: "Lines in a villanelle", value: 19 },
        { name: "Sonnets Shakespeare published", value: 154 },
        { name: "Lines in a haiku", value: 3 },
        { name: "Syllables in a line of iambic pentameter", value: 10 },
        { name: "Books in The Chronicles of Narnia", value: 7 }
      ],
      [
        { name: "Year the King James Bible was published", value: 1611 },
        { name: "Year Shakespeare was born", value: 1564 },
        { name: "Year Shakespeare's First Folio was published", value: 1623 },
        { name: "Year the Globe Theatre opened", value: 1599 },
        { name: "Year Shakespeare died", value: 1616 },
        { name: "Year Don Quixote (part one) was published", value: 1605 }
      ]
    ]
  },

  {
    id: 45, date: "2027-01-20", draft: true,
    rounds: [
      [
        { name: "50 °C converted to °F", value: 122 },
        { name: "Hottest temperature ever recorded on Earth, in °F", value: 134 },
        { name: "40 °C converted to °F", value: 104 }
      ],
      [
        { name: "Levels on the Enhanced Fujita tornado scale", value: 6 },
        { name: "Magnitude of the strongest earthquake ever recorded", value: 9.5 },
        { name: "Categories on the Saffir-Simpson hurricane scale", value: 5 },
        { name: "Levels on the Beaufort wind scale (0 to 12)", value: 13 }
      ],
      [
        { name: "Wind speed that makes a storm a hurricane, in mph", value: 74 },
        { name: "Year Hurricane Katrina hit", value: 2005 },
        { name: "Minimum wind speed of a Category 5 hurricane, in mph", value: 157 },
        { name: "Year of the great San Francisco earthquake", value: 1906 },
        { name: "Year Mount St. Helens erupted", value: 1980 }
      ],
      [
        { name: "Year of the Dust Bowl's \"Black Sunday\"", value: 1935 },
        { name: "Year Vesuvius buried Pompeii (CE)", value: 79 },
        { name: "Year the first weather satellite launched", value: 1960 },
        { name: "Inches of snow equal to an inch of rain (rule of thumb)", value: 10 },
        { name: "Year Krakatoa erupted", value: 1883 },
        { name: "Year Fahrenheit proposed his temperature scale", value: 1724 }
      ]
    ]
  },

  {
    id: 46, date: "2027-01-21", draft: true, theme: "Squirrel Appreciation Day",
    rounds: [
      [
        { name: "Teeth in a gray squirrel", value: 22 },
        { name: "Teeth in a hamster", value: 16 },
        { name: "Teeth in a rabbit", value: 28 }
      ],
      [
        { name: "Toes on a squirrel's hind foot", value: 5 },
        { name: "Teeth in an adult pig", value: 44 },
        { name: "Front incisors on a squirrel, top and bottom", value: 4 },
        { name: "Teeth in an adult sheep", value: 32 }
      ],
      [
        { name: "Toes on a rhino's foot", value: 3 },
        { name: "Digits on a panda's paw, \"pseudo-thumb\" included", value: 6 },
        { name: "Toes on a horse's foot", value: 1 },
        { name: "Toes on a parrot's foot", value: 4 },
        { name: "Toes on a camel's foot", value: 2 }
      ],
      [
        { name: "Legs on a scorpion", value: 8 },
        { name: "Year the Endangered Species Act was signed", value: 1973 },
        { name: "Wings on a housefly", value: 2 },
        { name: "Year the bald eagle came off the endangered list", value: 2007 },
        { name: "Year wolves were reintroduced to Yellowstone", value: 1995 },
        { name: "Year Smokey Bear first appeared", value: 1944 }
      ]
    ]
  },

  {
    id: 47, date: "2027-01-22", draft: true,
    rounds: [
      [
        { name: "Year Steamboat Willie introduced Mickey Mouse", value: 1928 },
        { name: "Year the Hollywood sign went up", value: 1923 },
        { name: "Year The Jazz Singer, the first talkie, came out", value: 1927 }
      ],
      [
        { name: "Year EPCOT opened", value: 1982 },
        { name: "Year Walt Disney World opened", value: 1971 },
        { name: "Year Disneyland Paris opened", value: 1992 },
        { name: "Year the Universal Studios Hollywood tour began", value: 1964 }
      ],
      [
        { name: "Height of Disneyland's Sleeping Beauty Castle in feet", value: 77 },
        { name: "Year Disney+ launched", value: 2019 },
        { name: "Height of the Hollywood sign's letters in feet", value: 45 },
        { name: "Height of Walt Disney World's Cinderella Castle in feet", value: 189 },
        { name: "Disney theme parks worldwide", value: 12 }
      ],
      [
        { name: "Year Disney bought Marvel", value: 2009 },
        { name: "Year the Hollywood Walk of Fame was created", value: 1960 },
        { name: "Year Disney bought Lucasfilm", value: 2012 },
        { name: "Year Pixar was founded", value: 1986 },
        { name: "Year Disney bought Pixar", value: 2006 },
        { name: "Year DreamWorks was founded", value: 1994 }
      ]
    ]
  },

  {
    id: 48, date: "2027-01-23", draft: true, theme: "National Pie Day",
    rounds: [
      [
        { name: "Degrees in each slice when a pie is cut into 8", value: 45 },
        { name: "Degrees in each slice when a pie is cut into 12", value: 30 },
        { name: "Degrees in each slice when a pie is cut into 6", value: 60 }
      ],
      [
        { name: "Day of March that is Pi Day", value: 14 },
        { name: "Year Pi Day was first celebrated", value: 1988 },
        { name: "Diameter of a standard pie pan in inches", value: 9 },
        { name: "Blackbirds baked in the nursery-rhyme pie", value: 24 }
      ],
      [
        { name: "Year the US House recognized Pi Day", value: 2009 },
        { name: "Year Albert Einstein (born on Pi Day) was born", value: 1879 },
        { name: "Year Marie Callender's started as a pie shop", value: 1948 },
        { name: "Year the π symbol was first used for pi", value: 1706 },
        { name: "Year ENIAC computed pi to 2,000+ digits", value: 1949 }
      ],
      [
        { name: "e, to two decimals", value: 2.72 },
        { name: "Degrees in one radian, rounded", value: 57 },
        { name: "Square root of 3, to two decimals", value: 1.73 },
        { name: "Sides on a pentagon", value: 5 },
        { name: "Tau (2π), to two decimals", value: 6.28 },
        { name: "The 10th Fibonacci number", value: 55 }
      ]
    ]
  },

  {
    id: 49, date: "2027-01-24", draft: true, theme: "Gold Rush anniversary (1848)",
    rounds: [
      [
        { name: "Year the Comstock Lode was discovered", value: 1859 },
        { name: "Year the Klondike Gold Rush began", value: 1896 },
        { name: "Year gold was found at Sutter's Mill", value: 1848 }
      ],
      [
        { name: "Wedding anniversary symbolized by ruby", value: 40 },
        { name: "Wedding anniversary symbolized by silver", value: 25 },
        { name: "Wedding anniversary symbolized by gold", value: 50 },
        { name: "Wedding anniversary symbolized by pearl", value: 30 }
      ],
      [
        { name: "Grams in a troy ounce, to one decimal", value: 31.1 },
        { name: "Minimum grams of gold on an Olympic gold medal", value: 6 },
        { name: "Percent gold in 14-karat gold, rounded", value: 58 },
        { name: "Karats in pure gold", value: 24 },
        { name: "Wedding anniversary symbolized by diamond", value: 60 }
      ],
      [
        { name: "Year Levi Strauss patented riveted jeans", value: 1873 },
        { name: "Year the \"Forty-Niners\" rushed to California", value: 1849 },
        { name: "Year the US left the gold standard", value: 1971 },
        { name: "Year Wells Fargo was founded", value: 1852 },
        { name: "Year the San Francisco 49ers were founded", value: 1946 },
        { name: "Year the San Francisco Mint opened", value: 1854 }
      ]
    ]
  },

  {
    id: 50, date: "2027-01-25", draft: true, theme: "Burns Night",
    rounds: [
      [
        { name: "Year Burns's first poetry collection was published", value: 1786 },
        { name: "Year Robert Burns was born", value: 1759 },
        { name: "Year Robert Burns died", value: 1796 }
      ],
      [
        { name: "Year the Society of St Andrews Golfers was founded", value: 1754 },
        { name: "Year Scotland's Forth Bridge opened", value: 1890 },
        { name: "Year of the Act of Union of England and Scotland", value: 1707 },
        { name: "Year Scottish-born Alexander Graham Bell patented the telephone", value: 1876 }
      ],
      [
        { name: "Year the Edinburgh Festival Fringe began", value: 1947 },
        { name: "Year of the Battle of Bannockburn", value: 1314 },
        { name: "Year of Scotland's independence referendum", value: 2014 },
        { name: "Year John Logie Baird first demonstrated TV", value: 1926 },
        { name: "Year the Scottish Parliament reconvened", value: 1999 }
      ],
      [
        { name: "Munros (Scottish mountains over 3,000 ft)", value: 282 },
        { name: "Burns's age when he died", value: 37 },
        { name: "Year Braveheart was released", value: 1995 },
        { name: "Drones on a Great Highland bagpipe", value: 3 },
        { name: "Height of Ben Nevis in meters", value: 1345 },
        { name: "Council areas in Scotland", value: 32 }
      ]
    ]
  },

  {
    id: 51, date: "2027-01-26", draft: true,
    rounds: [
      [
        { name: "Year Nvidia was founded", value: 1993 },
        { name: "Year Intel was founded", value: 1968 },
        { name: "Year AMD was founded", value: 1969 }
      ],
      [
        { name: "Year OpenAI was founded", value: 2015 },
        { name: "Year SpaceX was founded", value: 2002 },
        { name: "Year Anthropic was founded", value: 2021 },
        { name: "Year Tesla was founded", value: 2003 }
      ],
      [
        { name: "Year Moore's law was first stated", value: 1965 },
        { name: "Bits in the Intel 4004 processor", value: 4 },
        { name: "Transistors in the Intel 4004", value: 2300 },
        { name: "Months for chip transistors to double (revised Moore's law)", value: 24 },
        { name: "Year the Intel 4004 was released", value: 1971 }
      ],
      [
        { name: "Year Deep Blue beat Garry Kasparov", value: 1997 },
        { name: "Year ENIAC was unveiled", value: 1946 },
        { name: "Year ChatGPT launched", value: 2022 },
        { name: "Year of the Dartmouth workshop that launched AI research", value: 1956 },
        { name: "Year AlphaGo beat Lee Sedol", value: 2016 },
        { name: "Year Alan Turing proposed the Turing test", value: 1950 }
      ]
    ]
  },

  {
    id: 52, date: "2027-01-27", draft: true,
    rounds: [
      [
        { name: "Letters in \"Massachusetts\"", value: 13 },
        { name: "Letters in \"Tennessee\"", value: 9 },
        { name: "Letters in \"Mississippi\"", value: 11 }
      ],
      [
        { name: "US states whose names start with M", value: 8 },
        { name: "US states whose names start with \"New\"", value: 4 },
        { name: "States in New England", value: 6 },
        { name: "US states on the Pacific Ocean", value: 5 }
      ],
      [
        { name: "Year Washington became a state", value: 1889 },
        { name: "Year Nevada became a state", value: 1864 },
        { name: "Year Arizona became a state", value: 1912 },
        { name: "Year Texas became a state", value: 1845 },
        { name: "Year Oklahoma became a state", value: 1907 }
      ],
      [
        { name: "Counties in California", value: 58 },
        { name: "Counties in Delaware", value: 3 },
        { name: "Counties in Texas", value: 254 },
        { name: "Main islands of Hawaii", value: 8 },
        { name: "Parishes in Louisiana", value: 64 },
        { name: "US territories with permanent residents", value: 5 }
      ]
    ]
  },

  {
    id: 53, date: "2027-01-28", draft: true, theme: "LEGO Day (brick patent, 1958)",
    rounds: [
      [
        { name: "Studs on a 1×6 LEGO brick", value: 6 },
        { name: "Studs on a 2×4 LEGO brick", value: 8 },
        { name: "Studs on a 2×2 LEGO brick", value: 4 }
      ],
      [
        { name: "Year the first LEGOLAND opened", value: 1968 },
        { name: "Year LEGO Technic launched", value: 1977 },
        { name: "Year the LEGO brick was patented", value: 1958 },
        { name: "Year LEGO Duplo launched", value: 1969 }
      ],
      [
        { name: "Year LEGO Star Wars sets launched", value: 1999 },
        { name: "Year LEGO minifigures were introduced", value: 1978 },
        { name: "Year LEGO Friends launched", value: 2012 },
        { name: "Year The LEGO Movie was released", value: 2014 },
        { name: "Year LEGO Mindstorms launched", value: 1998 }
      ],
      [
        { name: "Ways to combine three 2×4 LEGO bricks", value: 1060 },
        { name: "Tubes on the underside of a 2×4 LEGO brick", value: 3 },
        { name: "Ways to combine six 2×4 LEGO bricks", value: 915103765 },
        { name: "Year the LEGO House opened in Billund", value: 2017 },
        { name: "Ways to combine two 2×4 LEGO bricks", value: 24 },
        { name: "Pieces in the 2007 LEGO UCS Millennium Falcon", value: 5195 }
      ]
    ]
  },

  {
    id: 54, date: "2027-01-29", draft: true, theme: "National Puzzle Day",
    rounds: [
      [
        { name: "Fewest clues a Sudoku can have and still have one answer", value: 17 },
        { name: "Squares across a Sunday NYT crossword", value: 21 },
        { name: "Squares across a daily NYT crossword", value: 15 }
      ],
      [
        { name: "Year The New York Times started its crossword", value: 1942 },
        { name: "Year Minesweeper shipped with Windows", value: 1992 },
        { name: "Year the first crossword was published", value: 1913 },
        { name: "Year Sudoku got its name", value: 1984 }
      ],
      [
        { name: "Year The New York Times bought Wordle", value: 2022 },
        { name: "Pieces in a tangram set", value: 7 },
        { name: "Year NYT Connections launched", value: 2023 },
        { name: "Moves needed to solve any Rubik's Cube (\"God's number\")", value: 20 },
        { name: "Year Wordle was released to the public", value: 2021 }
      ],
      [
        { name: "Words in a Connections grid", value: 16 },
        { name: "Fewest moves to solve an 8-disk Tower of Hanoi", value: 255 },
        { name: "Guesses allowed in Wordle", value: 6 },
        { name: "Today's Human Sort puzzle number", value: 54 },
        { name: "Shortest allowed word in Spelling Bee", value: 4 },
        { name: "Letters in a Spelling Bee puzzle", value: 7 }
      ]
    ]
  },

  {
    id: 55, date: "2027-01-30", draft: true,
    rounds: [
      [
        { name: "Year of the first Indianapolis 500", value: 1911 },
        { name: "Year of the first Kentucky Derby", value: 1875 },
        { name: "Year of the first World Series", value: 1903 }
      ],
      [
        { name: "Year of the first Masters golf tournament", value: 1934 },
        { name: "Year of the first Wimbledon", value: 1877 },
        { name: "Year of the first NBA (BAA) season", value: 1946 },
        { name: "Year the Stanley Cup was first awarded", value: 1893 }
      ],
      [
        { name: "Stages in the Tour de France", value: 21 },
        { name: "Length of the Kentucky Derby in miles", value: 1.25 },
        { name: "Miles in the Indianapolis 500", value: 500 },
        { name: "Furlongs in a mile", value: 8 },
        { name: "Laps in the Indianapolis 500", value: 200 }
      ],
      [
        { name: "Most points possible in one frame of bowling", value: 30 },
        { name: "Points for a safety in football", value: 2 },
        { name: "Seconds on an NBA shot clock", value: 24 },
        { name: "Inches in a \"hand\" (horse height)", value: 4 },
        { name: "Points for a try in rugby union", value: 5 },
        { name: "Strokes in a hole-in-one", value: 1 }
      ]
    ]
  },

  {
    id: 56, date: "2027-01-31", draft: true, theme: "Explorer 1 anniversary (first US satellite, 1958)",
    rounds: [
      [
        { name: "Year John Glenn orbited Earth", value: 1962 },
        { name: "Year Explorer 1 launched", value: 1958 },
        { name: "Year Alan Shepard became the first American in space", value: 1961 }
      ],
      [
        { name: "Year the first ISS crew arrived", value: 2000 },
        { name: "Year New Horizons flew past Pluto", value: 2015 },
        { name: "Year Voyager 1 launched", value: 1977 },
        { name: "Year the Curiosity rover landed on Mars", value: 2012 }
      ],
      [
        { name: "Days the Apollo 11 mission lasted, rounded", value: 8 },
        { name: "Space Shuttle missions flown", value: 135 },
        { name: "Crew members on Apollo 11", value: 3 },
        { name: "Hours Apollo 11's lander spent on the Moon, to one decimal", value: 21.6 },
        { name: "Space Shuttle orbiters that flew in space", value: 5 }
      ],
      [
        { name: "Year the Space Shuttle was retired", value: 2011 },
        { name: "Year Skylab launched", value: 1973 },
        { name: "Year the Ingenuity helicopter flew on Mars", value: 2021 },
        { name: "Year the Mir space station launched", value: 1986 },
        { name: "Year SpaceX first flew astronauts", value: 2020 },
        { name: "Year China's first astronaut flew", value: 2003 }
      ]
    ]
  }
];
