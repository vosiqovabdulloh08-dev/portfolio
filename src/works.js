// Все доски на сайте. Чтобы добавить новую, скопируй блок и положи картинки в public/w.
// tile: два цвета плитки с названием. font и size: шрифт и размер названия. layout: раскладка из styles.css.
// pics: место на доске: [файл без .webp, описание, подпись]. Имя на -live значит, что рядом лежит видео .mp4.
const GH = 'https://github.com/vosiqovabdulloh08-dev/';
const WEB = 'https://vosiqovabdulloh08-dev.github.io/';

export const boards = [
  { id: 'anaconda', group: 'Websites', name: 'Anaconda', font: 'Oranienbaum', size: 21, tile: ['#06261a', '#1b7a50'], layout: 'one', made: 'React, Three.js, GSAP',
    text: 'A living 3D snake. Scroll, and it turns to gold, wraps around a wrist and becomes a bracelet.', link: ['Open the website', WEB + 'anaconda/'],
    pics: { a: ['anaconda-live', 'The anaconda turns to gold and becomes a bracelet'], b: ['anaconda-b', 'Golden snake head with an emerald eye'], c: ['anaconda-c', 'Gold scales up close'], d: ['anaconda-d', 'The snake bracelet on a wrist'], e: ['anaconda-e', 'A hand wearing the snake bracelet'], f: ['anaconda-f', 'The workshop where you design your own bracelet'] } },
  { id: 'house', group: 'Websites', name: 'House with an aivan', font: 'Marcellus', size: 14, tile: ['#5a321a', '#b27a4a'], layout: 'four', made: 'React, Three.js, Blender',
    text: 'A two-storey house with a garden in Tashkent. Walk into every room, turn on the TV, see the floor plans.', link: ['Open the website', WEB + 'house-with-an-aivan/'],
    pics: { a: ['house-a', 'A brick house with carved wooden columns by a pool with blue tiles'], b: ['house-b', 'The living room with armchairs and a TV'], c: ['house-c', 'A round bench under a tree in the garden'], d: ['house-e', 'The house and garden from above'], e: ['house-d', 'The whole plot with neighbouring houses'] } },
  { id: 'rakurs', group: 'Websites', name: 'Rakurs', font: 'Limelight', size: 21, tile: ['#3b060d', '#b0202c'], layout: 'one', made: 'React, Three.js',
    text: 'A website for an imaginary cinema. Sit in any seat and see the screen before you buy a ticket.', link: ['Open the website', WEB + 'rakurs/'],
    pics: { a: ['rakurs-live', 'Walking from the street through the foyer into the cinema hall'], b: ['rakurs-b', 'A castle and flying lanterns on the cinema screen'], c: ['rakurs-c', 'The foyer with round lamps'], d: ['rakurs-d', 'Rows of red seats'], e: ['rakurs-e', 'A space station on the cinema screen'], f: ['rakurs-a', 'The cinema entrance at night'] } },
  { id: 'room', group: 'Websites', name: 'Abdulloh’s Room', font: 'Bungee', size: 14, tile: ['#0c2238', '#c9652c'], layout: 'three', made: 'React, Blender',
    text: 'A desk at night. Turn on the old computer and open folders with projects.',
    pics: { a: ['room-a', 'An old computer on a desk, a city at night outside the window'], b: ['room-b', 'The same desk with the lamp off'], d: ['room-d', 'A plant, a C++ book and a mug with brackets on it'], e: ['room-e', 'The old computer screen'] } },

  { id: 'syrokat', group: 'Games', name: 'Syrokat', font: 'Titan One', size: 20, tile: ['#c97a0a', '#f7c545'], ink: '#2a1508', layout: 'two', made: 'Unity, C#. Browser and Android',
    text: 'A mouse rides a wheel of cheese. Keep your balance and don’t let it fall. 600 levels and 12 pets.', link: ['Play the game', WEB + 'syrokat/'],
    pics: { a: ['syrokat-a', 'A white mouse on a wheel of cheese in a kitchen'], b: ['syrokat-b', 'The mouse on the Moon'], c: ['syrokat-c', 'The mouse by a frozen lake'], d: ['syrokat-d', 'The mouse at sunset'], e: ['syrokat-live', 'The mouse rolls across a kitchen floor'], f: ['syrokat-e', 'A fox hugs the wheel of cheese'] } },
  { id: 'turtle', group: 'Games', name: 'Home Walks Away', font: 'Baloo 2', size: 17, tile: ['#28164a', '#7a48b0'], layout: 'one', made: 'Unity, C#',
    text: 'Your home stands on a turtle, and it won’t wait. Gather and build by day, fight back at night.',
    pics: { a: ['turtle-a', 'A giant turtle swims in the sea with a town on its shell'], b: ['turtle-b', 'A windmill under a purple sky'], c: ['turtle-c', 'The hero meets villagers'], d: ['turtle-d', 'The Silent King with a sword'], e: ['turtle-e', 'The town square at night'], f: ['turtle-f', 'A bridge to the turtle’s shell'] } },
  { id: 'relay', group: 'Games', name: 'Relay', font: 'Righteous', size: 25, tile: ['#0b4a86', '#3b9bd8'], layout: 'two', made: 'Unity, C#',
    text: 'On foot, by jeep, by boat and by plane. Who gets to the finish first?',
    pics: { a: ['relay-a', 'A plane flies through a ring above the sea'], b: ['relay-b', 'A jeep drives onto a ramp'], c: ['relay-c', 'A red boat between the rocks'], d: ['relay-d', 'The plane above an island'], e: ['relay-e', 'A runner jumps over a log'], f: ['relay-f', 'The boat on a wooden ramp'] } },
  { id: 'faces', group: 'Games', name: 'Fake Faces', font: 'Rye', size: 18, tile: ['#4f200c', '#bf6430'], layout: 'three', made: 'Unity, C#',
    text: 'A western where robots wear the faces of townspeople. Spot them and chase them down.', link: ['See the code', GH + 'fake-faces'],
    pics: { a: ['faces-a', 'The hero gallops on a horse'], b: ['faces-b', 'A chase in the town'], d: ['faces-d', 'The hero and his horse by the saloon'], e: ['faces-e', 'The main street'] } },
  { id: 'fists', group: 'Games', name: 'Borrowed Fists', font: 'Pirata One', size: 22, tile: ['#17131f', '#a34a20'], layout: 'three', made: 'Unity, C#, Blender',
    text: 'A fighting game in an old stone town, still in progress. Win a fight, take your enemy’s move, lose a memory.',
    pics: { a: ['fists-a', 'A fighter in a night street with lit windows'], b: ['fists-d', 'A timber house with a lantern'], d: ['fists-b', 'The square with a golden bell'], e: ['fists-e', 'The fighter in front of the clock tower'] } },
  { id: 'chests', group: 'Games', name: 'Five Chests Island', font: 'Lilita One', size: 18, tile: ['#17492a', '#5a9a3c'], layout: 'three', made: 'Unity, C#, Blender',
    text: 'Search the ruins for chests, run from skeletons and carry the loot to the campfire.', link: ['See the code', GH + 'five-chests-island'],
    pics: { a: ['chests-a', 'A boy waves by a campfire in a green clearing'], b: ['chests-b', 'The boy opens a chest'], d: ['chests-live', 'The hero of the game waves and turns around'], e: ['chests-e', 'The boy digs a hole'] } },
  { id: 'wolf', group: 'Games', name: 'Wolf Island', font: 'Grenze Gotisch', size: 23, tile: ['#0d1a22', '#b04a1c'], layout: 'three', made: 'Unity, C#, Blender',
    text: 'Build walls by day, hold off the pack at night. The boat comes after three nights.', link: ['See the code', GH + 'wolf-island'],
    pics: { a: ['wolf-a', 'A campfire by the house at night'], b: ['wolf-b', 'An axe next to a lit window'], d: ['wolf-d', 'The hero runs back to the fire'], e: ['wolf-e', 'The hero runs along a wooden wall'] } },
  { id: 'crystals', group: 'Games', name: 'Crystals', font: 'Righteous', size: 20, tile: ['#15245a', '#4170c8'], layout: 'three', made: 'Unity, C#',
    text: 'A fox collects crystals in a yard at night. Five levels.', link: ['See the code', GH + 'crystals'],
    pics: { a: ['crystals-a', 'A moonlit yard with crystals and spiked balls'], b: ['crystals-b', 'The fox runs for a crystal'], d: ['crystals-live', 'The fox dodges spiked balls'], e: ['crystals-e', 'The fox by a lantern'] } },
  { id: 'mail', group: 'Games', name: 'Forest Mail', font: 'Titan One', size: 18, tile: ['#7a1a10', '#d8492c'], layout: 'three', made: 'JavaScript, Three.js, Blender',
    text: 'Drive parcels through the forest and escape the beast.', link: ['Play the game', WEB + 'forest-mail/'],
    pics: { a: ['mail-a', 'A red mail truck on a forest road'], b: ['mail-b', 'The truck drives between the trees'], d: ['mail-d', 'The forest beast with antlers'], e: ['mail-e', 'The camp with a tent and a fire'] } },
  { id: 'coins', group: 'Games', name: 'Coin Island', font: 'Lilita One', size: 22, tile: ['#0b5f70', '#25a7a4'], layout: 'three', made: 'Unity, C#, Blender',
    text: 'Twelve coins against the clock. One key changes how the island looks.', link: ['See the code', GH + 'coin-island'],
    pics: { a: ['coins-a', 'An island with palm trees and gold coins'], b: ['coins-b', 'A boy runs along the beach'], d: ['coins-d', 'Two palm trees above the sea'], e: ['coins-e', 'The same island in its plain look'] } },
  { id: 'valley', group: 'Games', name: 'Crystal Valley', font: 'Marcellus', size: 19, tile: ['#4b3a68', '#a587bd'], layout: 'three', made: 'Godot',
    text: 'Collect five crystals. Two are buried in a hill, and you can blow it apart.', link: ['See the code', GH + 'crystal-valley'],
    pics: { a: ['valley-a', 'A hill with a tunnel dug into it'], b: ['valley-b', 'The altar in the valley'], d: ['valley-d', 'A glowing crystal by the altar'], e: ['valley-e', 'A skeleton hides in the grass'] } },

  { id: 'cartoons', group: 'Cartoons', name: 'Cartoons', font: 'Comfortaa', size: 17, tile: ['#101650', '#5a62d4'], layout: 'three', made: 'Code, Blender and AI video',
    text: 'Three short films: a robot who keeps the last lantern lit, a boy and a fallen star, and an old Eastern tale.', link: ['Watch The Last Lantern', GH + 'last-lantern/raw/main/last-lantern.mp4'],
    pics: { a: ['lantern-live', 'A robot by a night train', 'The Last Lantern'], b: ['robe-live', 'Guests at a table in an old courtyard', 'Eat, My Robe'], d: ['star-live', 'A boy lets a star fly into the sky', 'Star and Lantern'], e: ['lantern-e', 'The robot lights a lantern in the snow', 'The Last Lantern'] } },
  { id: 'models', group: '3D and more', name: '3D models', font: 'Oranienbaum', size: 21, tile: ['#0c4a5e', '#2f9fae'], layout: 'three', made: 'Blender, Unity',
    text: 'Old Samarkand for a future game: a caravanserai, a house and a Timurid warrior.',
    pics: { a: ['samarkand-a', 'A caravanserai with arches and a blue dome', 'Caravanserai'], b: ['samarkand-b', 'A Samarkand house with a carved porch', 'Samarkand house'], d: ['samarkand-d', 'A warrior in armour and a helmet', 'Timurid warrior'], e: ['santa', 'Santa among snowy fir trees', 'Dancing Santa'] } },
  { id: 'more', group: '3D and more', name: 'And more', font: 'Bungee', size: 17, tile: ['#23262b', '#6b727c'], layout: 'one', made: 'Godot, JavaScript, Three.js',
    text: 'Small games and experiments. Neuro Racers and Algo Arena were made at a hackathon. In Lighthouse in the Storm you light the lamp before a ship is wrecked.', link: ['See the hackathon code', GH + 'algo-arena-neuro-racers'],
    pics: { a: ['glade', 'A red tent and a fire in a low-poly glade', 'Glade'], b: ['neuro', 'Small cars learn to drive around a track', 'Neuro Racers'], c: ['arena', 'A robot looks for a way out of a maze', 'Algo Arena'], d: ['kalorii', 'A calorie app with two 3D characters', 'Kalorii'], e: ['lighthouse', 'A red and white lighthouse in a storm', 'Lighthouse'], f: ['fists-c', 'A village at dusk', 'Old village'] } },
];

// Стена на первом экране: 32 картинки, каждая ведёт к своей доске.
export const wall = 'anaconda-b turtle-b relay-a faces-a rakurs-b syrokat-b house-a crystals-a wolf-a mail-a coins-a samarkand-d lantern-live chests-a syrokat-a anaconda-d room-a glade fists-a turtle-a star-live rakurs-d santa valley-d mail-d house-c relay-b robe-live faces-e samarkand-a syrokat-d anaconda-c'
  .split(' ').map((pic) => ({ pic, to: boards.find((b) => Object.values(b.pics).some(([p]) => p === pic)) }));
