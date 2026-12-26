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

const class01 = {
    header: 'The McLuhan Mosaic',
    description: `During the first week of this inaugural class, you will be focusing on sharing your understandings of McLuhan, whether or not you've explored much of his works at all, and listening to other versions of the same interpretation. As is the tendency with such prominent intellects, there is a rendering of "Marshall McLuhan" in the public consciousness that each of us can contribute a piece of, regardless of our formal familiarity. It may not be comprehensive or true to his self, but it is absolutely a start.`,
    date: new Date(2027, 0, 5),
    readings: [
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
    header: '',
    description: null,
    date: new Date(2027, 0, 26),
    readings: [
        
    ]
}

const class08 = {
    header: '',
    description: null,
    date: new Date(2027, 0, 28),
    readings: [

    ]
}

const class10 = {
    header: 'Laws of Media',
    description: null,
    readings: [
        { title: 'From Cliché to Archetype', date: new Date(1970, null), type: 'book', selections: [
            { title: 'Fundamentals', pages: [['xiii']] }
        ]}
    ]
}

/*
const class04 = {
    title: "Until the Tumblers Fall", description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?",
    readings: [
        { source: "Playboy Interview: Marshall McLuhan", date: new Date(1969, null), publication: "Playboy", pages: [ "53-78", "158" ]}
    ]
}
const class05 = {
    title: "Vortex", description: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.",
    readings: [
        { authors: [ "Poe" ], source: "A Descent into the Maelström", date: new Date(1841, null) },
        { authors: [ "Lewis" ], source: "Blast", pages: ["1-42"] },
        { source: "Counterblast 1954 Edition", date: new Date(2011, null), selections: [ { heading: "W. Terrence Gordon, “From Blast to Counterblast”", pages: [ "v-xi" ]}, { heading: "“Counterblast,” “Media Log,” and “Five Sovereign Fingers Taxed the Breath”" } ] },
        { authors: ["McLuhan", "Parker"], source: "Counterblast", date: new Date(1969, null), selections: [ {heading: "Five Sovereign Fingers Taxed the Breath", pages: ["4-7"]}, {heading: "Media Log", pages: ["47-56"]}]}
    ]
}
const class06 = {
    title: "Classroom Without Walls", description: "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue; and equal blame belongs to those who fail in their duty through weakness of will, which is the same as saying through shrinking from toil and pain. These cases are perfectly simple and easy to distinguish. In a free hour, when our power of choice is untrammelled and when nothing prevents our being able to do what we like best, every pleasure is to be welcomed and every pain avoided. But in certain circumstances and owing to the claims of duty or the obligations of business it will frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters to this principle of selection: he rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains.",
    readings: [
        { source: "Cybernetics and Human Culture", date: new Date(1964, null), publication: "Understanding Me" }
    ]
}
const class07 = {
    title: "Extensions of Man", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum."
} */

// all classes ready to populate the main page
classElements = [ class01, class02, class03, class04, class05, class06 ]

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

    if (!element.readings) return

    appendAssignedReadings(element.readings, classContent)

    const hr = document.createElement('hr')
    classContent.appendChild(hr)

    courseContent.appendChild(classContent)
})

function appendAssignedReadings(readings, classContent) {
    // go through assigned readings,
    // mainly displaying tags, details, and listed selections
    readings.forEach(reading => {
        // for each reading, display its
        // title, publication, authors, and date
        if (reading.type == 'video' || reading.type == 'audio') classContent.append(addDigital(reading))
        else if (reading.type == 'book') classContent.append(addBook(reading))
        else if (reading.type == 'journal' || reading.type == 'magazine') classContent.append(addJournal(reading))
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

    reading.authors ? itemText = `${reading.authors}, "${reading.title}" in <i>${reading.in}</i>` : itemText = `"${reading.title}" in <i>${reading.in}</i>`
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

    title.textContent += ' '

    const link = document.createElement('a')
    link.target = '_blank'
    link.href = reading.link
    link.textContent = 'link'

    title.append(link)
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