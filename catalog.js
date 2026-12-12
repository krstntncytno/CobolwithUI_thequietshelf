const catalog = [
  { id: 'hunger-games', name: 'The Hunger Games', author: 'Suzanne Collins', category: 'Dystopian & Survival', description: 'Katniss volunteers for a televised fight that ignites a rebellion against the Capitol.', priceCents: 89900, stock: 50, coverId: 12646537 },
  { id: 'red-rising', name: 'Red Rising', author: 'Pierce Brown', category: 'Dystopian & Survival', description: 'A Mars miner infiltrates an elite academy to challenge a color-ranked society.', priceCents: 109900, stock: 50, coverId: 7316188 },
  { id: 'divergent', name: 'Divergent', author: 'Veronica Roth', category: 'Dystopian & Survival', description: 'In divided Chicago, Beatrice must conceal the truth that makes her different.', priceCents: 84900, stock: 50, coverId: 13274634 },
  { id: 'maze-runner', name: 'The Maze Runner', author: 'James Dashner', category: 'Dystopian & Survival', description: 'A boy with no memories joins other teens to escape a shifting maze.', priceCents: 99900, stock: 50, coverId: 10464801 },
  { id: 'originals-series', name: 'The Originals Series', author: 'Julie Plec', category: 'Dark Supernatural & Gothic', description: 'Vampire siblings battle for power in a city of dark magic and dangerous alliances.', priceCents: 120000, stock: 50, coverId: 12549560 },
  { id: 'vampire-diaries', name: 'The Vampire Diaries', author: 'L. J. Smith', category: 'Dark Supernatural & Gothic', description: 'A young woman is caught between vampire brothers with centuries-old secrets.', priceCents: 110000, stock: 50, coverId: 8407034 },
  { id: 'serpent-wings-night', name: 'The Serpent and the Wings of Night', author: 'Carissa Broadbent', category: 'Dark Supernatural & Gothic', description: 'A human raised by vampires enters a deadly contest and risks trusting a rival.', priceCents: 129900, stock: 50, coverId: 15163954 },
  { id: 'atlas-six', name: 'The Atlas Six', author: 'Olivie Blake', category: 'Dark Supernatural & Gothic', description: 'Six magicians compete to join a secret society guarding ancient knowledge.', priceCents: 115000, stock: 50, coverId: 10862205 },
  { id: 'fourth-wing', name: 'Fourth Wing', author: 'Rebecca Yarros', category: 'Fantasy & Romantasy', description: 'At a ruthless dragon-rider college, Violet must outthink rivals to survive.', priceCents: 149900, stock: 50, coverId: 14407898 },
  { id: 'court-thorns-roses', name: 'A Court of Thorns and Roses', author: 'Sarah J. Maas', category: 'Fantasy & Romantasy', description: 'A human huntress is drawn into a perilous realm ruled by immortal Fae.', priceCents: 139900, stock: 50, coverId: 15254465 },
  { id: 'ember-ashes', name: 'An Ember in the Ashes', author: 'Sabaa Tahir', category: 'Fantasy & Romantasy', description: 'A scholar and an elite soldier risk everything to resist a brutal empire.', priceCents: 109900, stock: 50, coverId: 14559692 },
  { id: 'powerless', name: 'Powerless', author: 'Lauren Roberts', category: 'Fantasy & Romantasy', description: 'A powerless thief saves a prince and is pulled into a dangerous competition.', priceCents: 89900, stock: 50, coverId: 14567864 },
  { id: 'verity', name: 'Verity', author: 'Colleen Hoover', category: 'Psychological Thrillers & Mystery', description: 'A writer discovers a disturbing manuscript while finishing another author’s series.', priceCents: 125000, stock: 50, coverId: 8747160 },
  { id: 'dead-girls-dont-talk', name: "Dead Girls Don't Talk", author: 'Haley K. Daniels', category: 'Psychological Thrillers & Mystery', description: 'Two classmates follow tangled clues after a popular student disappears.', priceCents: 99900, stock: 50, coverId: null },
  { id: 'silent-patient', name: 'The Silent Patient', author: 'Alex Michaelides', category: 'Psychological Thrillers & Mystery', description: 'A psychotherapist searches for the reason a painter stopped speaking.', priceCents: 109900, stock: 50, coverId: 9407338 },
  { id: 'housemaid', name: 'The Housemaid', author: 'Freida McFadden', category: 'Psychological Thrillers & Mystery', description: 'A live-in housekeeper discovers her wealthy employers hide dangerous secrets.', priceCents: 110000, stock: 50, coverId: 15105883 },
  { id: 'good-girls-guide', name: "A Good Girl's Guide to Murder", author: 'Holly Jackson', category: 'Psychological Thrillers & Mystery', description: 'A student reopens a small-town murder case and finds the mystery is not over.', priceCents: 89900, stock: 50, coverId: 13156188 },
  { id: 'atomic-habits', name: 'Atomic Habits', author: 'James Clear', category: 'Personal Development & Mindset', description: 'A practical guide to building better routines through small daily changes.', priceCents: 89900, stock: 50, coverId: 12539702 },
  { id: 'ikigai', name: 'Ikigai', author: 'Héctor García & Francesc Miralles', category: 'Personal Development & Mindset', description: 'Explore purpose, joy, and everyday practices inspired by Okinawan life.', priceCents: 79900, stock: 50, coverId: 11300391 },
  { id: 'singled-out', name: 'Singled Out', author: 'Bella DePaulo', category: 'Personal Development & Mindset', description: 'Research and humor challenge assumptions about single life and fulfillment.', priceCents: 109900, stock: 50, coverId: 180648 },
  { id: 'mountain-is-you', name: 'The Mountain Is You', author: 'Brianna Wiest', category: 'Personal Development & Mindset', description: 'A guide to recognizing self-sabotage and turning inner obstacles into growth.', priceCents: 99900, stock: 50, coverId: 13838236 },
  { id: 'subtle-art', name: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', category: 'Personal Development & Mindset', description: 'A blunt reminder to focus your time and energy on what matters to you.', priceCents: 85000, stock: 50, coverId: 8231990 },
  { id: 'psychology-of-money', name: 'The Psychology of Money', author: 'Morgan Housel', category: 'Responsible Financing & Money Mindset', description: 'Stories about how emotions and habits influence financial decisions.', priceCents: 120000, stock: 50, coverId: 10389354 },
  { id: 'teach-rich', name: 'I Will Teach You to Be Rich', author: 'Ramit Sethi', category: 'Responsible Financing & Money Mindset', description: 'A six-week plan for automating savings, investing, and intentional spending.', priceCents: 135000, stock: 50, coverId: 6305971 },
  { id: 'smart-women-finish-rich', name: 'Smart Women Finish Rich', author: 'David Bach', category: 'Responsible Financing & Money Mindset', description: 'A step-by-step approach to aligning money habits with personal goals.', priceCents: 125000, stock: 50, coverId: 527569 },
  { id: 'general-ignorance', name: 'The Book of General Ignorance', author: 'John Lloyd & John Mitchinson', category: 'Trivia & General Knowledge', description: 'A witty collection that turns familiar facts and assumptions upside down.', priceCents: 99900, stock: 50, coverId: 1165344 },
  { id: 'what-if', name: 'What If?', author: 'Randall Munroe', category: 'Trivia & General Knowledge', description: 'Playful, scientific answers to unusual hypothetical questions.', priceCents: 89900, stock: 50, coverId: 9083979 },
  { id: 'interesting-stories', name: 'Interesting Stories for Curious People', author: "Bill O'Neill", category: 'Trivia & General Knowledge', description: 'Bite-sized stories spanning surprising history, science, and pop culture.', priceCents: 85000, stock: 50, coverId: 10393647 },
].map((book) => ({
  ...book,
  image: book.coverId ? `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg?default=false` : null,
}));

if (typeof module !== 'undefined' && module.exports) {
  module.exports = catalog;
} else {
  window.bookCatalog = catalog;
}
