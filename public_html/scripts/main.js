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
courseDescription.textContent = "Although largely remembered for his pithy aphorism, “the medium is the message,” Marshall McLuhan produced a significant body of work across his career, encompassing a range of methods and media, from traditional academic texts to forward-thinking experiments in image, sound, and graphic design. The McLuhan Mosaic explores McLuhan’s work using his own “mosaic approach,” a method that dispenses with fixed points of view and stable meanings in favor of a relational, “kaleidoscopic” format of “perpetually interacting forms.” We will sample texts and media work across McLuhan’s career; discuss his major concepts, inspirations, and motivations; and put his methods into practice through writing and media creation, aiming to probe deeply into media in an era of transition—both in McLuhan’s time and ours."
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
    mitm: { title: "THE MEDIUM IS THE MESSAGE", className: "mitm" },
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
    title: "Introduction to McLuhan", description: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?",
    readings: [
        { authors: [ "Folding Ideas" ], source: "Minisode - Marshall McLuhan", date: new Date(2015, null), tags: [ tagList.mitm ] },
        { source: "Heritage Minutes: Marshall McLuhan" }
    ]
}
const class02 = {
    title: "An Inventory of Effects", description: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.",
    readings: [
        { source: "The Medium is the Massage", date: new Date(1967, null), tags: [ tagList.mitm, tagList.hotCool, tagList.theGlobalVillage, tagList.theElectricAge ] }
    ]
}
const class03 = {
    title: "The Mosaic Approach", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", readings: [
        { source: "The Mechanical Bride", date: new Date(1951, null), selections: [ { heading: "Preface", pages: ["v-vi"] }, { heading: "Front Page", pages: ["2-4"] } ], tags: [ tagList.hotCool, tagList.classroom ] },
        { source: "Sight, Sound, and the Fury", date: new Date(1954, null), publication: "Mass Culture", pages: ["489-95"], tags: [ tagList.figureGround, tagList.tetrads ] },
        { source: "The Gutenberg Galaxy", date: new Date(1962, null), selections: [ { heading: "Introduction" }, { heading: "Prologue", pages: ["1-9"] }, { pages: "124-36" } ]},
        { authors: [ "McLuhan", "Logan" ], source: "Alphabet, Mother of Invention", date: new Date(1977, null), publication: "ETC Vol.34", pages: ["373-83"] }
    ]
}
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
}

// all classes ready to populate the main page
courseElements = [
    class01, class02, class03, class04, class05, class06, class07
]

// #endregion

// #region FACTORY FUNCTIONS

// runs through class objects
courseElements.forEach(element => {
    // display title
    const header = document.createElement("h2")
    header.textContent = element.title
    courseContent.appendChild(header)

    // create article to place description in, to ensure that
    // *only* the first character is styled.
    const article = document.createElement("article")
    const description = document.createElement("p")
    description.textContent = element.description
    article.appendChild(description)
    courseContent.appendChild(article)

    // return if there are no assigned readings in a week
    if (!element.readings) return

    // go through assigned readings,
    // mainly displaying tags, details, and listed selections
    element.readings.forEach(reading => {
        // display tags on a horizontal plane ('a' tag is vital)
        if (reading.tags) {
            // a tag container specifies margin and padding
            const tagContainer = document.createElement('div')
            tagContainer.classList.add("tag-container")
            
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
            courseContent.appendChild(tagContainer)
        }
        
        // for each reading, display its
        // title, publication, authors, and date
        const header = document.createElement("h3")
        if (reading.date) header.textContent = reading.source + ` (${reading.date.getFullYear()})`
        else header.textContent = reading.source
        // and append it to the course content div
        courseContent.appendChild(header)

        // if the reading is broken down into selections,
        // they will appear as an unordered list (which)
        // could be ordered instead if that's preferred
        if (reading.selections) {
            const selectionList = document.createElement("ul")
            // each selection should contain the name and pages
            reading.selections.forEach(selection => {
                const item = document.createElement("li")
                if (selection.heading && selection.pages) item.textContent = `"${selection.heading}," pp. ${selection.pages}`
                else if (selection.heading) item.textContent = `"${selection.heading}"`
                else if (selection.pages) item.textContent = `pp. ${selection.pages}`
                selectionList.appendChild(item)
            })
            // and should be appended to the course content div
            // which could be swapped for a smaller div instead
            courseContent.appendChild(selectionList)
        }
    })
})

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