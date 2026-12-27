// #region BASIC DETAILS SETUP

// main div to add all content to
const courseContent = document.getElementById('course-content')

// set course name, could be moved into index.html
const courseName = document.createElement("h1")
courseName.textContent = "The McLuhan Mosaic - Winter 2027"
courseContent.appendChild(courseName)

// set course description, could also be moved into index.html
const courseDescription = document.createElement("p")
courseDescription.id = "course-description"
courseDescription.textContent = `Although largely remembered for his pithy aphorism, “the medium is the message,” Marshall McLuhan produced a significant body of work across his career, encompassing a range of methods and media, from traditional academic texts to forward-thinking experiments in image, sound, and graphic design. The McLuhan Mosaic explores McLuhan’s work using his own “mosaic approach,” a method that dispenses with fixed points of view and stable meanings in favor of a relational, “kaleidoscopic” format of “perpetually interacting forms.” We will sample texts and media work across McLuhan’s career; discuss his major concepts, inspirations, and motivations; and put his methods into practice through writing and media creation, aiming to probe deeply into media in an era of transition—both in McLuhan’s time and ours.`
courseContent.appendChild(courseDescription)

// #endregion

// #region TAG INITIALIZATION SETUP

// selected tag is undefined until a tag element is clicked
// in which case the selected tag is set to the tag element's
// classList[0] element.
let selectedTag = undefined

// temp tag list, needs to be swapped to the casebook's examples
const tagList = {
    mosaic: { title: "MOSAIC", className: "mosaic" },
    hotCool: { title: "HOT/COOL", className: "hotCool" },
    theGlobalVillage: { title: "THE GLOBAL VILLAGE", className: "theGlobalVillage" },
    theGutenbergEra: { title: "THE GUTENBERG ERA", className: "theGutenbergEra" },
    theElectricAge: { title: "THE ELECTRIC AGE", className: "theElectricAge" },
    figureGround: { title: "FIGURE/GROUND", className: "figureGround" },
    tetrads: { title: "TETRADS + ELEMENTS", className: "tetrads" },
    rolesJobs: { title: "ROLES V. JOBS", className: "rolesJobs" },
    literacy: { title: "LITERACY", className: "literacy" },
    vortex: { title: "VORTEX", className: "vortex" },
    mitm: { title: "MITM", className: "mitm" },
    classroom: { title: "THE CLASSROOM", className: "classroom" }
}

// #endregion

// #region CLASS BUILDS

/**
 * @description
 * 
 * base object contains title of the class, an optional description,
 * then optional assigned reading list.
 * 
 * reading list contains objects with optional author elements (arr),
 * the source title,the optional date, and an optional tag list, which
 * uses the tagList object elements matched to the class names.
 * it also contains an optional publication, if the assigned item appears
 * in an anthology, collection, or magazine.
 * another optional element, selections, display the selection heading and
 * an array of (str) page numbers. these populate an unordered list and are
 * *not* tagged individually.
 * 
 * @tutorial
 * dates should always contain year and a month.
 * if the month is unknown, input null
 */

const class00 = {
    header: 'Week 00: Pre-Assignment',
    description: `Before class starts, you should familiarize yourself with a few items and concepts that will become major running themes throughout this course and McLuhan's works. Each of these readings are due the first day of class.<br>While accessing this group of texts does not require finding their physical versions, it should be noted that there are two books that will need to be purchased in their physical form for this course: <i>The Medium is the Massage</i> (1967) is due January 7th and <i>Understanding Comics</i> by Scott McCloud is due January 28th.<br>Note that McLuhan's Introduction in <i>Bias of Communication</i> is listed <i>after</i> Innis' selection from the same text. Read in order.`,
    readings: [
        { title: 'The Bias of Communication', authors: 'Innis', type: 'book', date: new Date(2008, null), selections: [
            { title: 'The Bias of Communication', authors: 'Innis', pages: [[33, 60]] },
            { title: 'Introduction', authors: 'McCluhan', pages: [['vii', 'xvi']] }
        ]},
        { title: 'Research Starter: Finnegans Wake by James Joyce', authors: 'Owens', in: 'EBSCO', type: 'journal', date: new Date(2021, null), link: 'https://www.ebsco.com/research-starters/literature-and-writing/finnegans-wake-james-joyce/' },
        { title: 'The Cambridge Companion to James Joyce', date: new Date(2004, null), type: 'book', selections: [
            { authors: 'Norris', title: 'Finnegans Wake', pages: [[149, 171]] }
        ]}, 
        { title: 'James Joyce Reads From Finnegans Wake (includes text) Anna Livia Plurabelle', authors: 'Art and Lit Matters', date: new Date(2025, 5, 19), link: 'https://www.youtube.com/watch?v=vRBehw9nYkg', type: 'video' }
    ]
}

const class01 = {
    header: 'The McLuhan Mosaic',
    description: `During the first week of this inaugural class, you will be focusing on sharing your understandings of McLuhan, whether or not you've explored much of his works at all, and listening to other versions of the same interpretation. As is the tendency with such prominent intellects, there is a rendering of "Marshall McLuhan" in the public consciousness that each of us can contribute a piece of, regardless of our formal familiarity. It may not be comprehensive or true to his self, but it is absolutely a start.`,
    date: new Date(2027, 0, 5),
    classmaterial: [
        { title: 'Minisode - The Medium is the Message', authors: 'Folding Ideas', date: new Date(2015, 10, 25), tags: [ tagList.mitm ], type: 'video', link: 'https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=https://www.youtube.com/watch%3Fv%3DOseOb_wBsi4&ved=2ahUKEwiSlO2OzceYAxX9mYkEHcSIGPkQtwJ6BAgpEAI&usg=AOvVaw1jWYYeAMeERuwCsmRhhQ42' },
        { title: 'Heritage Minutes: Marshall McLuhan', authors: 'Historica Canada', date: new Date(1990, null), tags: [ tagList.mitm, tagList.theGutenbergEra, tagList.theElectricAge ], type: 'video', link: 'https://www.historicacanada.ca/productions/minutes/marshall-mcluhan' }
    ]
}

const class02 = {
    header: 'An Inventory of Effects',
    description: 'To prepare for this class period, you will read, watch, and listen to alternate versions of <i>The Medium is the Massage</i>. The first listed item refers to the book, which you will have purchased prior to the beginning of class. The second listed item refers to the documentary. The third listed item refers to the audio recording. All were published in 1967.',
    date: new Date(2027, 0, 7),
    readings: [
        { title: 'The Medium is the Massage', date: new Date(1967, null), tags: [ tagList.mitm, tagList.theElectricAge, tagList.theGlobalVillage, tagList.literacy ], type: 'book' },
        { title: 'This Is Marshall McLuhan - The Medium Is The Massage (1967)', type: 'video', link: 'https://www.youtube.com/watch?v=cFwVCHkL-JU' },
        { title: 'The Medium is the Massage', date: new Date(1967, null), type: 'audio', link: 'https://www.ubu.com/sound/mcluhan.html'}
    ]
}

const class03 = {
    header: 'The Mosaic Approach',
    description: null,
    date: new Date(2027, 0, 12),
    readings: [
        { title: 'Take Today: The Executive as Dropout', date: new Date(1972, null), type: 'book', selections: [
            { title: 'Pro-log to Exploration', pages: [[3, 6]] },
            { title: 'Bridges for Everyman', pages: [[7, 11]] },
            { title: 'Sampler for Eager Readers', pages: [[12]] },
            { title: 'Management as Borrowing, Burrowing, Barrowing', pages: [[13, 14]] }
        ]},
        { title: 'The Mechanical Bride', date: new Date(1951, null), type: 'book', selections: [
            { title: 'Preface', pages: [['v', 'vi']] },
            { title: 'Front Page', pages: [[2, 4]] }
        ]},
        { authors: 'Rosenberg & White (eds.)', title: 'Mass Culture', date: new Date(1957, null), type: 'book', selections: [
            { authors: 'McLuhan', title: 'Sight, Sound, and the Fury', pages: [[489, 495]], date: new Date(1954, null) }
        ]},
        { authors: 'Levinson', title: 'Marshall McLuhan and Computer Conferencing', in: 'IEEE Transactions on Professional Communications', date: new Date(1986, null), pages: [[9, 11]], type: 'journal' },
        { title: 'The Gutenberg Galaxy', date: new Date(1962, null), type: 'book', selections: [
            { title: 'Introduction' },
            { title: 'Prologue', pages: [[1, 9]] },
            { pages: [[124, 136]] }
        ]},
        { authors: 'McLuhan & Logan', title: 'Alphabet, Mother of Invention', in: 'ETC', date: new Date(1977, null), pages: [[323, 383]], type: 'journal' }
    ]
}

const class04 = {
    header: 'Until the Tumblers Fall',
    description: null,
    date: new Date(2027, 0, 14),
    readings: [
        { title: 'Playboy Interview: Marshall McLuhan', in: 'Playboy', date: new Date(1969, 3), pages: [[53, 78], [158]], type: 'magazine'}
    ]
}

const class05 = {
    header: 'Vortex',
    description: `Pages 12 to 28 of <i>Counterblast 1954 Edition</i> contain "Counterblast," "Media Log," and "Five Sovereign Fingers Taxed the Breath." McLuhan and Parker's <i>Counterblast</i> from 1969 contains "Five Sovereign Fingers Taxed the Breath" and "Media Log" and are assigned for comparison.`,
    date: new Date(2027, 0, 19),
    readings: [
        { authors: 'Poe', title: 'Descent into the Maelström', date: new Date(1841, null), pages: [[1, 51]], type: 'book'},
        { authors: 'Lewis', title: ' Blast', date: new Date(1914, null), pages: [[1, 42]], tags: [ tagList.vortex ], type: 'book'},
        { title: ' Counterblast 1954 Edition', date: new Date(2011, null), tags: [ tagList.vortex ], type: 'book', selections: [
            { authors: 'Gordon', title: 'From Blast to Counterblast', pages: [['v', 'xi']] },
            { pages: [[12, 28]] }
        ]},
        { authors: 'McLuhan & Parker', title: 'Counterblast', date: new Date(1969, null), tags: [ tagList.vortex ], type: 'book', selections: [
            { title: 'Five Sovereign Fingers Taxed the Breath', pages: [[4, 7]] },
            { title: 'Media Log', pages: [[47, 56]] }
        ]},
    ]
}

const class06 = {
    header: 'Classroom Without Walls',
    description: null,
    date: new Date(2027, 0, 21),
    readings: [
        { authors: 'M. McLuhan, Hutchon, & E. McLuhan', title: 'City as Classroom', date: new Date(1977, null), type: 'book', selections: [
            { title: 'Introduction: What’s in a school', pages: [[1, 5]] },
            { title: '1 Training Perception', pages: [[7, 29]] }
        ]},
        { authors: 'Cavell (ed.)', title: 'On the Nature of Media', date: new Date(2016, null), type: 'book', selections: [
            { authors: 'McLuhan', title: 'Cybernation and Culture', date: new Date(1966, null), pages: [[92, 103]] }
        ]},
        { title: 'Report on Project on Understanding Media', date: new Date(1960, null), type: 'book', selections: [
            { title: 'Purpose of Project 69', pages: [[1, 4]] },
            { title: 'General Introduction to the Languages and Grammar of the Media', pages: [[1, 9]] },
            { title: 'What I Learned on the Project', pages: [[1, 5]] }
        ]},
        { title: 'The Mechanical Bride', date: new Date(1951, null), type: 'book', selections: [
            { title: 'The Great Books', pages: [[43, 45]] },
            { title: 'Education', pages: [[126, 128]] }
        ]},
        { title: 'Multi-media: The Laws of the Media', in: 'The English Journal', date: new Date(1978, null), type: 'book', pages: [[92, 94]] }
    ]
}

const class07 = {
    header: 'Extensions of Man',
    description: null,
    date: new Date(2027, 0, 26),
    readings: [
        { title: 'Understanding Media', date: new Date(1964, null), type: 'book', selections: [
            { title: 'Part I', pages: [[7, 73]] }
        ]}
    ],
    classmaterial: [
        { title: 'Typing McLuhan', authors: 'Altice', date: new Date(2014, null), type: 'art', link: 'http://metopal.com/portfolio/project-mcluhan.php' }
    ]
}

const class08 = {
    header: 'Understanding Comics',
    description: null,
    date: new Date(2027, 0, 28),
    readings: [
        { authors: 'McCloud', title: 'Understanding Comics', date: new Date(1993, null), type: 'book' }
    ]
}

const class09 = {
    header: 'Literacy and Magic',
    description: null,
    date: new Date(2027, 1, 2),
    readings: [
        { title: 'Understanding Media', date: new Date(1964, null), type: 'book', selections: [
            { title: 'The Written Word: An Eye for an Ear', pages: [[81, 88]] }
        ]},
        { title: 'Culture Without Literacy', in: 'Explorations 1', date: new Date(1953, null), type: 'journal', pages: [[117, 127]] },
        { title: 'We Need a New Picture of Knowledge', in: 'New Insights and the Curriculum', date: new Date(1963, null), type: 'journal', pages: [[57, 70]] },
        { authors: 'Cavell (ed.)', title: 'On the Nature of Media', date: new Date(2016, null), type: 'book', selections: [
            { authors: 'McLuhan', title: 'Do books matter?', date: new Date(1973, null), pages: [[209, 220]] }
        ]},
        { authors: 'Carothers', title: 'Culture, Psychiatry, and the Written Word', date: new Date(1959, null), in: 'Psychiatry', type: 'journal', pages: [[307, 320]] }
    ]
}

const class10 = {
    header: 'Laws of Media',
    description: null,
    date: new Date(2027, 1, 4),
    readings: [
        { title: 'From Cliché to Archetype', date: new Date(1970, null), type: 'book', selections: [
            { title: 'Fundamentals', pages: [['xiii']] },
            { title: 'Introduction', pages: [[94, 107]] },
            { title: 'Retrieval', pages: [[157, 160]] }
        ]},
        // - [ ] fix innertext/innerHTML so journals are not all italics
        { title: 'McLuhan’s Laws of the Media', in: 'Technology and Culture Vol 16 (1)', type: 'journal', date: new Date(1975, null), pages: [[74, 78]] },
        // - [ ] allow titles to be unquoted
        { title: 'Laws of the Media', date: new Date(1977, null), selections: [
            { title: `Levinson's Introduction`, pages: [[320, 321]] }
        ]}, 
        { title: 'Laws of Media: The New Science', type: 'book', date: new Date(1988), authors: 'M. McLuhan & E. McLuhan', selections: [
            { title: 'Preface', pages: [['vii', 'xi']] },
            { title: 'Introduction', pages: [[3, 11]] },
            { title: 'Chapter 1', pages: [[13, 21]] }
        ]}
    ]
}

const class11 = {
    header: 'Tetrads',
    description: null,
    date: new Date(2027, 1, 9),
    readings: [
        { title: 'Laws of Media: The New Science', authors: 'M. McLuhan & E. McLuhan', type: 'book', date: new Date(1988), selections: [
            { title: 'Chapter 3', pages: [[93, 121], [127, 128]] },
            { title: 'Chapter 4', pages: [[129, 214]] }
        ]},
        { title: 'The Global Village', date: new Date(1989, null), authors: 'McLuhan & Powers', selections: [
            { title: 'A Glossary of Tetrads', pages: [[167, 178]] }
        ]},
        { title: 'I ran Spotify through a 1960s media theory to predict what kills it.', type: 'video', authors: 'Chords And Discords', date: new Date(2026, 7, 9), link: 'https://youtu.be/zQgtS2S_SZk?si=d5-7xIPpbS_KjSlK' }
    ]
}

const class12 = {
    header: 'Mechanical Bride',
    description: null,
    date: new Date(2027, 1, 11),
    readings: [
        { title: 'The Mechanical Bride', date: new Date(1951, null), type: 'book', selections: [
            { title: 'Blondie', pages: [[68, 69]] },
            { title: 'Looking Up to My Son', pages: [[76, 78]] },
            { title: `Husband's Choice`, pages: [[82, 84]] },
            { title: 'The Mechanical Bride', pages: [[98, 101]] },
            { title: 'First Breakfast at Home', pages: [[110, 112]] }
        ]},
        { title: 'Understanding Media', date: new Date(1964, null), type: 'book', selections: [
            { title: 'Motorcar: The Mechanical Bride', pages: [[217, 225]] }
        ]},
        { title: 'Culture is Our Business', date: new Date(1970, null), type: 'book', selections: [
            { title: 'Jung and Easily Freudened', pages: [[121, 129]] },
            { title: 'Plus C’est la Même Chose', pages: [[299, 309]] },
            { title: 'Help Beautify Junk Yards', pages: [[311, 323]] }
        ]},
        { title: 'Why are all the cool girls making That Face?', authors: 'Mina Le', date: new Date(2026, 6, 12), link: 'https://www.youtube.com/watch?v=0ACvZcA5NzY', type: 'video' }
    ]
}

const class13 = {
    header: 'Woman in a Mirror',
    description: null,
    date: new Date(2027, 1, 16),
    readings: [
        { title: 'On the Nature of Media', date: new Date(2016, null), authors: 'Cavell (ed.)', type: 'book', selections: [
            { authors: 'McLuhan', title: 'The Future of Sex', date: new Date(1967, null), pages: [[129, 142]] },
            { authors: 'McLuhan', title: 'McLuhan Looks at Fashion', date: new Date(1968, null), pages: [[147, 162]] }
        ]},
        { title: 'The Mechanical Bride', date: new Date(1951, null), type: 'book', selections: [
            { title: 'Men of Distinction', pages: [[56, 59]] },
            { title: 'The Bold Look', pages: [[70, 72]] },
            { title: `From Top to Toe`, pages: [[73, 75]] },
            { title: 'Woman in a Mirror', pages: [[80, 82]] },
            { title: 'Love-Goddess Assembly Line', pages: [[93, 97]] }
        ]},
        { title: 'Understanding Media', date: new Date(1964, null), type: 'book', selections: [
            { title: 'Clothing: Our Extended Skin', pages: [[119, 122]] }
        ]}
    ]
}

const class14 = {
    header: 'SWPACA (Nathan + Rozy out)',
    description: null,
    date: new Date(2027, 1, 18),
}

const class15 = {
    header: 'Art & Environment',
    description: null,
    date: new Date(2027, 1, 23),
    readings: [
        { title: 'The Invisible Environment: The Future of an Erosion', in: 'Perspecta Vol. 11', date: new Date(1967, null), pages: [[161, 167]], type: 'journal' },
        { title: 'Through the Vanishing Point: Space in Poetry and Painting', authors: 'McLuhan & Parker', date: new Date(1968, null), type: 'book', selections: [
            { title: 'The Emperor’s New Clothes', pages: [[237, 261]] },
            { title: 'Appendices', pages: [[263, 267]] }
        ]},
        { title: 'The Argument: Causality in the Electric World', authors: 'McLuhan & Nevitt', in: 'Technology and Culture, Vol. 14, No. 1', date: new Date(1973, null), pages: [[1, 18]], type: 'journal' }
    ]
}

const class16 = {
    header: 'Politics in the Global Village',
    description: null,
    date: new Date(2027, 1, 25),
    readings: [
        { title: 'Understanding Media', date: new Date(1964, null), type: 'book', selections: [
            { title: 'Press: Government by News Leak', pages: [[203, 216]] },
            { title: 'Roads and Paper Routes', pages: [[89, 105]] }
        ]},
        { title: 'Technology and Political Change', in: 'International Journal', date: new Date(1952, null), type: 'journal', pages: [[189, 195]] },
        { title: 'What’s Human about Man is his Technology', authors: 'Medawar', in: 'The Smithsonian', date: new Date(1978, null), pages: [[22, 28]], type: 'magazine' },
        { title: 'The Mechanical Bride', date: new Date(1951, null), type: 'book', selections: [
            { title: 'Nose for News', pages: [[5, 7]] },
            { title: 'Ballet Luce', pages: [[9, 11]] }
        ]},
    ]
}

const class17 = {
    header: 'The Future of Education',
    description: null,
    date: new Date(2027, 2, 2),
    readings: [
        { authors: 'McLuhan & Schoeck', title: 'Voices of Literature', date: new Date(1969, null), type: 'book', selections: [
            { title: 'General Introduction', pages: [['iii']] },
            { title: 'Ballads and Narrative Poems', pages: [['viii'], [1, 2]] },
            { title: 'Poems of Characterization', pages: [[80, 82]] },
            { title: 'Cleopatra', pages: [[92, 94]] },
            { title: 'Young Harry', pages: [[94, 96]] },
            { title: 'Poems of Comment and Criticism', pages: [[130, 132]] },
            { title: 'Lyric Poems', pages: [[170, 171]] },
            { title: 'About the Illustrations', pages: [[254, 255]] }
        ]},
        { title: 'A Historical Approach to the Media', in: 'Teachers College Record', date: new Date(1955, null), type: 'journal', pages: [[104, 110]] },
        { title: 'Educational Effects of Mass Media of Communication', in: 'Teachers College Record', type: 'journal', date: new Date(1956, null), pages: [[400, 403]] },
        { authors: 'McLuhan & Leonard', title: 'The Future of Education: The Class of 1989', in: 'Look', type: 'magazine', date: new Date(1967, null), pages: [[23, 25]] }
    ]
}

const class18 = {
    header: 'Culture is Our Business',
    description: null,
    date: new Date(2027, 2, 4),
    readings: [
        { title: 'Culture is Our Business', date: new Date(1970, null), type: 'book', selections: [
            { title: `Author’s Note`, pages: [[7, 8]] },
            { title: 'The Pool of Space', pages: [[109, 119]] },
            { title: 'Political Gap', pages: [[51, 61]] }
        ]},
        { authors: 'Peckolick', title: 'Teaching Type to Talk', type: 'book', date: new Date(2013, null), selections: [
            { title: 'Culture is Our Business spread', pages: [[78]] }
        ]},
        { authors: 'M. McLuhan, Hutchon, & E. McLuhan', type: 'book', title: 'City as Classroom', date: new Date(1977, null), selections: [
            { title: '4. Exploring your culture through its advertising', pages: [[157, 161]] }
        ]}
    ]
}
const class19 = {
    header: 'McLuhan Hot & Cool',
    description: null,
    date: new Date(2027, 2, 9),
    readings: [
        { title: 'Review of The Mechanical Bride', in: 'Bulletin from Virginia Kirkus’ Bookshop Service', type: 'magazine', date: new Date(1951, null), pages: [[90]] },
        { authors: 'Baudrillard', title: `Review of Marshall McLuhan's Understanding Media`, type: 'collection', date: new Date(1967, null), pages: [[39, 44]] },
        { authors: 'Wolfe', title: 'McLuhan: through electric circuitry to God', type: 'magazine', in: 'Chicago Tribune', date: new Date(1968, null), pages: [['j4']] },
        { authors: 'Levinson', title: `McLuhan's Space`, in: 'Journal of Social and Evolutionary Systems', type: 'journal', date: new Date(1993, null), pages: [[113, 118]] }
    ],
    classmaterial: [
        { title: 'Woody Allen meets Marshall McLuhan', link: 'https://youtu.be/sXJ8tKRlW3E?si=uAYRQm5xe6g8lZ1X', type: 'video' }
    ]
}
const class20 = {
    header: 'What Good Is It To Be Aware?',
    description: `For our final class, you'll reread one of your first assigned readings for this class, <i>The Medium is the Massage</i> (1967), which you also engaged with in video and audio. While you read, you will draw connections between that text and the myriad of others you've read throughout the quarter. Where else does MvLuhan make the points he reiterates in <i>Massage</i>? How does he go about making those points elsewhere and how are they different in this text?`,
    date: new Date(2027, 2, 11),
    readings: [
        { title: 'The Medium is the Massage', date: new Date(1967, null), tags: [ tagList.mitm, tagList.theElectricAge, tagList.theGlobalVillage, tagList.literacy ], type: 'book' },
        { authors: 'S. McLuhan & Staines', title: 'Understanding Me: Lectures and Interviews', dates: new Date(2005, null), type: 'book', selections: [
            { title: 'The Medium Is the Massage', dates: new Date(1966, null), pages: [[76, 97]] }
        ]},
        { authors: 'McLuhan & Powers', title: 'The Global Village', date: new Date(1989, null), type: 'book', selections: [
            { title: 'Preface', pages: [['vii', 'xiii']] },
            { title: 'Global Robotism: The Satisfactions', pages: [[83, 91]] }
        ]},
        { authors: 'M. McLuhan, Hutchon, & E. McLuhan', type: 'book', title: 'City as Classroom', date: new Date(1977, null), selections: [
            { title: '5. How to Relate to Your Own Time', pages: [[165, 174]] }
        ]}
    ]
}


// all classes ready to populate the main page
classElements = [ class00, class01, class02, class03, class04, class05, class06, class07, class08, class09, class10, class11, class12, class13, class14, class15, class16, class17, class18, class19, class20 ]

// #endregion

// #region FACTORY FUNCTIONS

// runs through class objects
classElements.forEach(element => {
    const classContent = document.createElement('div')

    // display class header
    const header = document.createElement('h2')
    header.textContent = element.header
    if (element.date) header.innerHTML += ` - ${element.date.toDateString()}`
    classContent.appendChild(header)

    // create article to place description,
    // in order to ensure that *only* the first character is styled.
    // all readings will be appended to article element.
    const article = document.createElement('article')
    const description = document.createElement('p')
    description.innerHTML = element.description
    article.appendChild(description)
    classContent.appendChild(article)

    if (element.readings) appendAssignedReadings(element.readings, classContent)
    if (element.classmaterial) appendClassMaterials(element.classmaterial, classContent)

    const hr = document.createElement('hr')
    classContent.appendChild(hr)

    courseContent.appendChild(classContent)
})

function appendAssignedReadings(readings, classContent) {
    const header = document.createElement('h4')
    header.innerText = 'assigned readings:'
    classContent.appendChild(header)

    // go through assigned readings,
    // mainly displaying tags, details, and listed selections
    readings.forEach(reading => {
        // for each reading, display its
        // title, publication, authors, and date
        if (reading.type == 'video' || reading.type == 'audio' || reading.type == 'art') classContent.append(addDigital(reading))
        else if (reading.type == 'book') classContent.append(addBook(reading))
        else if (reading.type == 'journal' || reading.type == 'magazine' || reading.type == 'collection' ) classContent.append(addJournal(reading))
    })
}

function appendClassMaterials(classmaterial, classContent) {
    const header = document.createElement('h4')
    header.innerText = 'in-class material:'
    classContent.appendChild(header)

    // go through materials shown in class
    classmaterial.forEach(piece => {
        if (piece.type == 'video' || piece.type == 'audio' || piece.type == 'art') classContent.append(addDigital(piece))
        else if (piece.type == 'book') classContent.append(addBook(piece))
        else if (piece.type == 'journal' || piece.type == 'magazine' || piece.type == 'collection' ) classContent.append(addJournal(piece))
    })
}

function addBook(reading) {
    const item = document.createElement('div')
    item.classList.add('assigned-reading-item')

    reading.authors ? itemText = `${reading.authors}, <i>${reading.title}</i>` : itemText = `<i>${reading.title}</i>`
    assembleHeader(itemText, item, reading)

    addSelections(item, reading)

    addTags(item, reading)

    return item
}

function addDigital(reading) {
    const item = document.createElement('div')
    item.classList.add('assigned-reading-item')

    reading.authors ? itemText = `${reading.authors}, "${reading.title}"` : itemText = `"${reading.title}"`
    assembleHeader(itemText, item, reading)

    addTags(item, reading)

    return item
}

function addJournal(reading) {
    const item = document.createElement('div')
    item.classList.add('assigned-reading-item')

    reading.authors ? itemText = `${reading.authors}, "${reading.title}"` : itemText = `"${reading.title}"`
    if (reading.in) itemText += ` in <i>${reading.in}</i>`
    assembleHeader(itemText, item, reading)

    addTags(item, reading)

    return item
}

function addTags(item, reading) {
    if (!reading.tags) return

    // a tag container specifies margin and padding
    const tagContainer = document.createElement('div')
    tagContainer.classList.add('tag-container')
    
    // display tags on a horizontal plane ('a' tag is vital)
    reading.tags.forEach(tag => {
        const pill = document.createElement("a")
        // each tag takes a title,
        pill.textContent = tag.title
        // a specific class name, and a totalized content tag
        // which should eventually be collapsed into one to
        // ensure there are fewer chances for bugs with arr order
        pill.classList.add(tag.className)
        pill.classList.add("content-tag")

        tagContainer.appendChild(pill)
    })
    // tag container could be appended to a class div instead
    item.appendChild(tagContainer)
}

function assembleHeader(itemText, item, reading) {
    if (reading.date) itemText += ` (${reading.date.getFullYear()})`

    if (reading.pages) {
        let i = 0
        reading.pages.forEach(excerpt => {
            if (i <= 0) excerpt.length > 1 ? itemText += `, pp. ${excerpt[0]}-${excerpt[1]}` : itemText += `, p. ${excerpt[0]}`
            else excerpt.length > 1 ? itemText += `, ${excerpt[0]}-${excerpt[1]}` : itemText += `, ${excerpt[0]}`
            i++
        })
    }

    const title = document.createElement('h3')
    title.innerHTML = itemText
    addLink(reading, title)

    item.append(title)
}

function addLink(reading, title) {
    if (!reading.link) return

    title.innerHTML += ' '

    const link = document.createElement('a')
    link.target = '_blank'
    link.href = reading.link
    link.textContent = 'link'

    title.appendChild(link)
}

// [ ] fix commas
// if the reading is broken down into selections,
// they will appear as an unordered list (which)
// could be ordered instead if that's preferred
function addSelections(item, reading) {
    if (!reading.selections) return

    // each selection should contain the name and pages
    const ul = document.createElement('ul')
    reading.selections.forEach(selection => {
        const li = document.createElement('li')
        if (selection.authors) li.textContent += `${selection.authors}, `
        if (selection.title) li.textContent += `"${selection.title}" `
        if (selection.date) li.textContent += `(${selection.date.getFullYear()}) `
        if (selection.pages) {
            selection.pages.forEach(excerpt => {
                excerpt.length > 1 ? li.textContent += `pp. ${excerpt[0]}-${excerpt[1]}` : li.textContent += `p. ${excerpt[0]}`
            })
        }
        // and should be appended to the course content div
        // which could be swapped for a smaller div instead
        ul.appendChild(li)
    })
    
    item.appendChild(ul)
}

// #endregion

// #region TAG FUNCTIONALITY

/**
 * @description
 * 
 * each tag has the capacity to toggle the opacity of each other tag
 * when a tag is clicked, it becomes focused, so each other tag type
 * has its opacity lowered.
 * if another tag is clicked, that tag becomes focused.
 * if the same tag is clicked, focus is lost and the selected tag
 * becomes undefined.
 */

// tags are created in factory functions, so tags need to be listed and
// editted after the factory functions build the intial, non-functional
// class elements
const tags = document.getElementsByClassName("content-tag")

// create an array from the tags *collection*.
Array.from(tags).forEach(tag => {
    // add event listener to 'a' type element
    tag.addEventListener('click', () => {
        // if the selected tag is another or there is no selected tag
        if (selectedTag != tag.classList[0] || selectedTag == undefined) {
            // then the selected tag variable defined at the top of the file
            // is set to the clicked tags class name, set in the factory functions.
            selectedTag = tag.classList[0]
            // go through all of the tags and edit their opacity accordingly
            Array.from(tags).forEach(otherTag => {
                if (otherTag.classList[0] != selectedTag) otherTag.style.opacity = .15
                else otherTag.style.opacity = 1
            })
        } else {
            // if the previously selected tag is clicked again, no tag is
            // selected any longer, so all tags should be ful opacity.
            selectedTag = undefined
            Array.from(tags).forEach(otherTag => {
                otherTag.style.opacity = 1
            })
        }
    })
})

// #endregion