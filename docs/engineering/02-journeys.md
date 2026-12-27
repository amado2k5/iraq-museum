# The Catchline: how each kind of visitor moves

26 December 2026. This document says how visitors arrive, move and leave in iraq.islam.museum. It follows from
`01-concept.md`, which fixes the idea and the words, and from `05-editorial-frames.md`, which fixes how painful
history is told. The pages named here are described in `03-information-architecture.md`. Text in angle brackets,
such as `<a village>` or `<n>`, stands for something that the data gives.

Words used below, all from the concept:

- **Header words:** Read, Cities, Seats, Peoples, Things, Writing, Where am I?, and the search field.
- **Move words:** the **catchline** in its three kinds (*Next in this series*, *Next here*, *The museum sets
  beside it*), **Read on**, which follows a catchline, and **Turn over**.
- **Opening line:** the first sentence of a page, under its name. A catchline shows the opening line of the page
  it leads to.
- **Colophon:** the block that says where the page stands, what it was written from, who wrote it and when it
  was checked.

## 1. Where visitors arrive

### 1.1 The first tablet, `/`

The first screen gives, in this order:

1. The name, The Catchline, and a short opening text that says what a catchline is.
2. The field "Find a city", with the link "Cities from A to Z" under it.
3. The first catchline: the opening line of the first series.

The other first lines follow as the visitor reads down. No picture stands above the opening text. A visitor who
reads nothing else has one field and one line to follow.

### 1.2 A record page reached from a search engine

Most visitors arrive here. They have not seen the first tablet and they do not know the museum. The first screen
gives:

1. The kind of record, in one or two words, with its city and its seat as links: "City", "Thing", "Person".
2. The name, then the name line in the other scripts.
3. The years, where the record has them.
4. The opening line: one sentence that answers "what is this?".
5. The closed block "Where am I?". Open, it lists the series, the city and the seat of this page.
6. For a thing: "From Samarra. Today at <holder>, <city>."

At the foot stands the way on. The visitor does not need the header to continue. A catchline is enough.

### 1.3 A link that someone shared

A chat shows the name of the page, its opening line and a preview card. The card has a picture only when the
record has an open picture and no caution flag. In every other case it is the museum's own card with its name. A
quiet page always has the museum's own card.

The link can point to one numbered paragraph, `#p<n>`. The page then opens at that paragraph. The number in the
margin shows which line was meant. The name of the page is one move up, and "Where am I?" stands under it.

## 2. Eight journeys

### 2.1 A child of about ten

**Who:** a child who likes old things and reads short sentences.

**Arrives at:** the first tablet, `/`.

1. `/`. The child reads the opening text and follows the blue line of the series "A wall in pieces".
2. `/series/a-wall-in-pieces/`. The front page says in a few sentences what the series is about. The child
   follows *Next in this series*.
3. `/series/a-wall-in-pieces/1/`. One picture and four sentences. The catchline is a question.
4. `/series/a-wall-in-pieces/2/`. The next tablet answers the question. The child follows *Next in this series*
   again.
5. `/series/a-wall-in-pieces/<n>/`. A text in another script stands on the tablet. The child uses **Turn over**
   and sees what it says in English.
6. `/series/a-wall-in-pieces/<n>/`, the last one. The page says "This is the last tablet of the series." The
   child follows *The museum sets beside it* to `/place/samarra/`.

**Leaves with:** one city, one wall, and the reason why its pieces are kept in museums elsewhere.

**What could stop them, and what prevents it:**

- Long text. A tablet has at most 120 words, and the build stops when one has more.
- A painful page. A catchline from a tablet to a quiet page says so before the line: "A page about painful
  history."
- Not knowing where to press. There is one blue place on a page, and it is the way on.

### 2.2 A school student with homework

**Who:** a student who has to write one page about an age and name the sources.

**Arrives at:** a record page from a search engine, for example `/person/<a caliph>/`.

1. `/person/<a caliph>/`. The student reads the opening line and the years. They open "Where am I?" and follow
   the seat.
2. `/seat/samarra/`. The page says which city held rule, from when to when, who ruled, and why the seat is on
   the list.
3. `/seat/samarra/`. The student reads "At the same time" and "What was written then". They press the number of
   a paragraph in the margin. The address now points to that paragraph.
4. `/seat/samarra/`, the colophon. The student copies the line under "Cite this tablet" and sees the sources.
5. `/seat/`. They choose **Seats** in the header to see which seat came before and which came after.
6. `/source/<a source>/`. From a number in the text they reach the source, and from there the scanned page or
   the entry.

**Leaves with:** a paragraph they can cite, its source, and the order of the seats around it.

**What could stop them, and what prevents it:**

- Two seats at one time. The list says so in words at both entries.
- Two years for one date. The Common Era year stands first. The Hijri year stands beside it and is marked as
  computed.
- A teacher who does not accept a website. The colophon names the source of each statement.

### 2.3 A teacher with a class and a projector

**Who:** a teacher with one lesson, one screen and a class.

**Arrives at:** `/series/` from **Read** in the header.

1. `/series/`. Each entry shows the opening line of the series and its number of tablets. The teacher chooses "A
   wall in pieces".
2. `/series/a-wall-in-pieces/`. The front page lists every tablet by its first line. The teacher sees the whole
   lesson at once.
3. `/series/a-wall-in-pieces/1/`. The class reads the tablet on the projector. The question at the foot is the
   question for the class.
4. The teacher follows *Next in this series* when the class has answered. One press is one step.
5. `/series/a-wall-in-pieces/<n>/`. On a tablet with a text, the class looks at the script first. Then the
   teacher uses **Turn over**.
6. `/object/<a wall fragment>/`. The teacher opens one thing from the tablet. The line "From Samarra. Today at
   <holder>, <city>." starts the talk about where things are kept.
7. `/series/a-wall-in-pieces/`. The teacher gives the class this address.

**Leaves with:** a lesson in a fixed order and one address for the class.

**What could stop them, and what prevents it:**

- No network in the classroom. Each tablet can be printed. In print both faces of a text stand one under the
  other.
- A weak projector. See section 3.4.
- A sudden painful page. The words "A page about painful history" stand before every such catchline.

### 2.4 A scholar

**Who:** a reader of old texts who checks everything.

**Arrives at:** `/script/<slug>/` from **Writing** in the header, or a text page from a search engine.

1. `/script/cuneiform/`. The page says what the script wrote, when and where, and lists the texts that the
   museum holds in it.
2. `/object/<a tablet>/` or `/work/<a text>/`. The scholar reads the script as text.
3. They use **Turn over** and read the transliteration in Latin letters, with its subscript numbers, and the
   English.
4. They go to the colophon. It names the edition, the holder, the holder's number and the licence.
5. `/source/<the edition>/`. The page lists every page of the museum that was written from this edition.
6. `/place/<a findspot>/`. The scholar sees what else was found there and where it is kept.
7. `/about/data/`. They take the records as files.

**Leaves with:** a text, its edition, a stable address for each paragraph, and the data.

**What could stop them, and what prevents it:**

- A missing sign or letter. Every script is text in a face that holds it, and a check fails when a character has
  none.
- A claim without a source. A number stands beside each statement and leads to its source.
- A disputed reading. The page shows the readings one below the other, each with its label. It marks none as right.

### 2.5 A traveller who is going there or is there now

**Who:** a visitor to `<a city>`, often on a phone and in the sun.

**Arrives at:** the first tablet, or the page of the city from a search engine.

1. `/`. The traveller types the city in "Find a city".
2. `/search/#q=<words>&in=place`. The answer shows cities and places only. They choose one.
3. `/place/samarra/`. The page says what stands, what is under the ground, and what is kept elsewhere.
4. `/monument/<a monument>/`. The page says what it is, who built it and when. A small map shows where it
   stands.
5. `/place/samarra/`, the list "Near here". The traveller sees the nearest places with their distance.
6. `/map/`. They look at the land around the city.
7. `/place/<the nearest older place>/`. They follow *The museum sets beside it*, whose clause says "the nearest
   older place".

**Leaves with:** what they can see there, what they cannot see, and where the rest is.

**What could stop them, and what prevents it:**

- Bad reception. The city page is complete as text. The map is not needed to read it.
- A wish for travel advice. The museum gives none and says so on `/about/`. It does not say whether a place is
  safe or open.
- A site at risk. The museum does not show a detail that would help a looter. The page tells the history without
  it.

### 2.6 A person whose family left the country

**Who:** a reader abroad whose grandparents came from `<a city>`.

**Arrives at:** the page of the city, from a search in the spelling that the family uses.

1. `/search/#q=<the family's spelling>`. The answer shows names that sound alike under "Similar spellings".
2. `/place/<a city>/`. The name line shows the city's name in its scripts. "Its names" lists the older names and
   who used them.
3. `/place/<a city>/`, "People and communities here". The reader chooses their community.
4. `/group/<a community>/`. The page begins with the community's own account, under its label. The academic
   account stands beside it.
5. `/event/<the departure>/`. If they choose it, they reach a quiet page. It gives the dated facts, then the
   labelled accounts.
6. `/place/<a city>/`. The grey line of the quiet page says where it leads, and takes them back to the city.
7. `/object/<a thing>/`. From "From here, kept elsewhere" they open a thing that also left.

**Leaves with:** the old name of the city, their community's own words with sources, and an address to send to
relatives.

**What could stop them, and what prevents it:**

- A name spelled in another way. The search knows several spellings. The list A to Z works without it.
- A sudden shock. The link to a quiet page says "A page about painful history".
- Words that others use for their people. The museum uses the name that the community uses for itself.

### 2.7 A member of one of the country's communities

**Who:** someone who looks for their own people's strand, for example a Mandaean, a Yazidi or a Turkmen reader.

**Arrives at:** `/group/`, from **Peoples** in the header.

1. `/group/`. The reader finds "Communities and faiths of the land". The list gives each community under the name it
   uses for itself.
2. `/group/`. Under the list the reader sees the way to the people of each seat and city, and goes back up to their
   own community.
3. `/group/<a community>/`. The page opens with `<Community>'s own account`. The label is in words above the
   text.
4. The same page, on the text in the community's own script. The reader uses **Turn over** to show the reading
   to a friend.
5. `/place/<a city>/`. They follow *Next here* or a city from the list "Places of this community".
6. `/person/<a person>/`. They open a person of the community from the same page.
7. `/source/<a source>/`. They check who speaks for the community in the account.

**Leaves with:** their people's story, told first by their own published sources, and the places that belong to
it.

**What could stop them, and what prevents it:**

- Being told only as victims. The strand is a page of its own. The painful events are pages that it links to.
- A short page. If the museum holds little, the page says what it holds. It does not fill the space.
- A border. A people that lives in several lands has a page in each sister museum. A live sister's page is
  linked.

### 2.8 A person who looks for their own city, town or village

**Who:** someone from `<a village>`.

**Arrives at:** the first tablet, `/`.

1. `/`. They type the name in "Find a city". The field takes towns and villages too.
2. `/search/#q=<a village>&in=place`. Several places can have one name. Each answer names the district that holds the
   place.
3. `/place/<a village>/`. The page opens with its names, its tells where a source gives them, and the seats it
   lived under.
4. The same page, "Where am I?". The block names the governorate, the district and the part of the country.
5. `/place/<the district>/`. They see the other places of the district.
6. `/place/<the nearest older place>/`. They follow the catchline from the village page to the nearest older
   place.

**Leaves with:** the place of their village in a long list of seats, and an older neighbour they may not have
known.

**What could stop them, and what prevents it:**

- Nothing found. The page says "No city or place found for “<a village>”" and leads to the lists A to Z.
- A page with only a name and a point. It still has its district, its part of the country, what is near, and a
  catchline.
- A wrong point. When sources disagree about a position, the page says so.

## 3. The same journey under hard conditions

The journey is the one of 2.8: find a place, read it, follow its catchline.

### 3.1 With no scripts

- **Stays:** every page, every catchline, "Where am I?" (it is a `<details>` block), the numbered paragraphs,
  the pictures with their credits, the small maps, the header, the lists A to Z. **Turn over** stays, because it
  is form controls and CSS.
- **Changes:** the search field opens `/search/`, which says that the word was not looked up and shows the lists A to
  Z. `/map/` shows a small map and a list of places for each part of the country. `/path/` says that a new question
  needs a script, and shows its examples.
- **Absent:** the theme switch (the page follows the device), search answers, the moving map, and the cross-fade
  of "Read on".
- If a browser does not apply the CSS of Turn over, both faces stand one under the other.

### 3.2 On a slow phone connection with late pictures

- **Stays:** all text comes first and can be read at once. The place of each picture is kept free, so nothing
  jumps when it arrives.
- **Stays:** the catchline is in the page itself. It does not wait for a script or for the next page.
- **Absent until it arrives:** pictures below the first screen, and the typeface of a rare script. The text
  stands in the page in the meantime.
- **Absent:** films and sound are not fetched until the visitor starts them.

### 3.3 On a low, wide phone screen (740 × 360 and 844 × 390)

- **Stays:** the header is one row and scrolls away with the page. The name of the page begins in the upper half
  of the screen.
- **Stays:** the name, the years and the opening line stand in the first screen.
- **Changes:** a lead picture is never higher than the screen. The number of a paragraph stands in the margin from 768
  px of width, and above the paragraph below that.
- **Absent:** nothing. No part is hidden because the screen is low, and nothing is fixed to the top or the foot.

### 3.4 On a classroom projector (1280 × 720, weak contrast)

- **Stays:** the whole page. The light theme (clay) is the better one in a lit classroom, and the theme switch
  is in the footer.
- **Stays:** ruled lines are never the only sign of a division. Each part has a heading in words.
- **Stays:** a link has a line under it, so it is seen without colour. A catchline has its kind in words, so it
  is found when the blue is weak.
- **Absent:** no text stands on a picture.

### 3.5 On a large TV from three metres with a remote control

- **Stays:** the whole page. The text is larger, and one column stays narrow enough to read.
- **Stays:** the arrow keys scroll. A remote that moves between links reaches them in reading order. The one in
  focus has a thick ring.
- **Stays:** in a series the visitor needs one control only: the catchline.
- **Absent:** nothing needs a pointer or a hover. A TV browser that cannot type uses the lists A to Z.

### 3.6 With a screen reader

- **Stays:** one main heading, then headings in order. The header, the main part, the catchlines and the footer
  are named landmarks.
- **Stays:** each catchline is read with its kind first: "Next here:", then the line.
- **Stays:** Turn over is a group named "Turn over" with two choices, "The script" and "The reading". A name in
  another script changes the voice, because its language is marked.
- **Stays:** the state of the search is announced in words when it changes.
- **Absent:** the number in the margin is not read inside the sentence. It is a link of its own before the
  paragraph: "Paragraph <n>".
- **Absent:** the blue has no meaning that the words do not give.

### 3.7 With the keyboard only

- **Stays:** the first press of Tab shows "Skip to the tablet". Then come the header words, the field and the
  page in reading order.
- **Stays:** Enter opens "Where am I?". The arrow keys turn a text over. Enter follows a catchline.
- **Stays:** after a catchline the focus begins at the top of the next page.
- **Absent:** no part holds the keyboard. The map has a list beside it, so no one must move the map to reach a
  place.

### 3.8 With reduced motion

- **Stays:** every page and every control.
- **Absent:** the cross-fades of "Read on" and of "Turn over". The next page opens at once, and the face changes at
  once.
- **Absent:** the map does not glide. It changes to the new view at once.

## 4. A journey through painful history

The example is the page "Halabja, 16 March 1988". The frame of kind A for Halabja and the Anfal rules it.

**How the visitor reaches it.** Four ways lead here: the search, the page of the city, the list of events of its
seat, and a link in a text. Each link and each catchline to it carries the words "A page about painful history."
No series for children leads to it. No list shows a small picture for it.

**What they see, in this order:**

1. The kind of page, the name and the date. The page is in plain clay, with no ornament and no picture as
   decoration.
2. The opening line, in the frame's words: "the attack on Halabja with chemical weapons on 16 March 1988". Under
   it stands the closed block "Where am I?".
3. "What is agreed": the dated facts and the counts. Each count stands with who counted it. Where counts differ,
   the page gives the range.
4. The line: "The order of these accounts is fixed and says nothing about their weight."
5. The labelled accounts in equal blocks, in the order of the frame: Finding of the Iraqi High Tribunal;
   Academic consensus; Official position of Iraq; Official position of the Kurdistan Region; Kurdish account.
6. "How it is remembered": memorials and published lists of names, told from sources.
7. The colophon, with every source, the writer, the second reader, which is an AI model, and the date of the check.
8. One grey line, which is the last line of the page.

**The words.** The museum says killed and destroyed. The word "genocide" stands only as the tribunal's finding,
with the judgment named. The words "regime", "tyrant", "martyr" and "traitor" belong to those who use them,
inside their account.

**What is not there.** There is no photograph of the dead, the wounded or the detained. A place of a mass grave
is not given more closely than its district. There is no blue line, no movement and no preview card with a
picture. Turn over stays where an account has a text in two scripts.

**How they leave it.** The grey line leads to a calmer page and says where it leads: "From here to the city of
Halabja: its names and its place in the list of seats." The header stays too. A visitor can leave at any point.

**The years 2014 to 2017.** The same order holds. The page about Mosul says "an armed group", always. It gives dates,
places, acts and counts. It says once: "This museum names an armed group of the modern period only if it became a
government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist
organisations holds it. For every other group it tells what was done, where, when and to whom." The findings of UN
bodies come first, then academic consensus, then the official positions, then the accounts of the communities in the
order of the frame. The page about the genocide of the Yazidis says "the genocide of the Yazidis, as UN bodies found
it". There the finding comes first, then academic consensus, then the Yazidi account, as its frame says.

**The page about damage.** For Mosul, Nimrud, Hatra and Nineveh the page says destroyed, blew up, bulldozed,
looted. Then it says what is being rebuilt, and by whom. It does not repeat the armed group's stated reasons.

## 5. Journeys between museums

### 5.1 Out: from Wasit to the caliphs of Damascus

1. `/seat/wasit/`. The visitor reads about the seat under the caliphs of Damascus. The page says that rule sat
   outside today's Iraq.
2. `/state/<the caliphate of Damascus>/`. This is a short record: the name, the years, and one paragraph on what
   these caliphs did in Iraq.
3. The same page shows the line "The whole account is kept by the museum of Syria", with a link to
   `https://syria.islam.museum/state/<slug>/`. The visitor follows it.

The line and the link stand only when the museum of Syria is live. Until then the short record stands alone and
says nothing of another page. It ends with its own catchline, so it is no dead end in either case.

### 5.2 In: from a sister to cuneiform

1. A visitor reads a page about writing in the museum of Syria or of Turkey. Cuneiform has its home in this
   museum.
2. They follow the link to `https://iraq.islam.museum/topic/cuneiform/`. This is the class address that every
   sister knows.
3. The address answers with a permanent redirect to `/script/cuneiform/`.
4. The page opens like any other record page (section 1.2). The visitor needs to know nothing about this museum.
5. They follow *The museum sets beside it* to a city, and are inside.

Links to sisters stand in two places only: the footer, and the page of a shared subject.

## 6. What the museum never asks of a visitor

- **No account.** Nothing is kept behind a sign-in.
- **No cookie banner,** because the museum sets no cookies.
- **No tracking.** What a visitor types in the search field stays in the browser. The browser stores one thing,
  on the device: the chosen theme. The host adds one script to each page, and the privacy page names it.
- **No AI at run time.** An AI model wrote texts before the museum was built. Each colophon says so. No model
  runs when a visitor reads.
- **No choice before reading.** No window opens over a page. The one notice that a visitor must open stands
  before a picture of human remains, and the text beside it can be read without opening it.
- **No dead end.** Every page ends with its catchline. A quiet page has its grey line in that place. The last
  tablet of a series says that it is the last, and another catchline leads on. The page for a wrong address has
  one too.
