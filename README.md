# TODO

- [ ] clean up prototype code
    - [X] fix date functionality (rozy)
    - [ ] edit source type functionality
    - [ ] create factory functions
        - [ ] rename confusing objects
    - [X] comment code for editability (rozy)
    - [ ] break up js into a multi-file structure
- [ ] go through and tag (taggable) sources
    - [X] folding ideas - marshall mcluhan minisode (rozy)
- [ ] (for fun) pixelize fonts button
- [X] toggle tag visibility
- [ ] when selecting a tag, highlight related reading in matching background color
- [ ] borrow tags from mcluhan explosion casebook (nathan)
    - [ ] audit colors
- [ ] add up and down arrow functionality when selecting tags
- [ ] add class archive section
- [ ] perhaps link to McLuhan Mosaic digital humanities ideas?
    - [ ] gutenberg galaxy field view
- [ ] add learning objectives
- [ ] write descriptions for classes
- [ ] set up requirements in factory functions
    - [ ] require class title
    - [ ] allow class description to be optional
- [ ] add prettier

# DESIGN SPEC

tag markers? perhaps using [header markers](https://una.im/scroll-target-group/) (as well or) as a template?

> [!IMPORTANT]
> *keep Gen AI out of the repo, unless it is small and well documented. it's nice to have clarity in these matters.*

## how to run

1. initialize repo
2. run terminal from base folder
3. copy and paste `php -S localhost:8000 -t public_html`
4. you should see `[Day Mon  X XX:XX:XX 20XX] PHP 8.5.4 Development Server (http://localhost:8000) started`
5. right click `http://localhost:8000`
6. ctrl+R to reload the page as you update the repo