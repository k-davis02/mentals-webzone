function setQuotes() {
var quotes = [
    {
        txt: 'I love this city enough that I\'ll set it ablaze',
        att: '"The Arsonist" by Thrice from "The Alchemy Index: Vols. 1 and 2" (2008)'
    },
    {
        txt: 'You were a stillborn baby; Mother didn\'t want you but you were still born',
        att: '"Iron Galaxy" by Cannibal Ox from "The Cold Vein" (2001)',
    },
    {
        txt: 'Now\'s the time to take a look at what surrounds and embrace the hearts of the ones in your life',
        att: '"Carpe Diem" by Will Haven from "Carpe Diem" (2001)',
    },
    {
        txt: 'AY YO, WHAT THE FUCK IS THAT',
        att: '"Cruise Mode 101" by Techno Animal feat. Rubberoom from "The Brotherhood of the Bomb" (2001)',
    },
    {
        txt: 'Happiness is just a purchase away',
        att: '"Wax Ecstatic (To Sell Angelina)" by Sponge from "Wax Ecstatic" (1996)',
    },
    {
        txt: 'Ice crystals on the windscreen, you\'re in the pilot\'s chair',
        att: '"Fast To the End" by Thursday from "No Devolución" (2011)',
    },
    {
        txt: 'Beyond poor, beyond ostracized, destined to be obscure',
        att: '"Black Nurse" by Glassjaw from "Coloring Book" (2011)',
    },
    {
        txt: 'Your thin blue line should be a thick brown rope to wrap around your neck region',
        att: '"41 Shots" by Dälek from "From Filthy Tongue of Gods and Griots" (2002)',
    },
    {
        txt: 'I\'ve got lies to tell your children',
        att: '"Uneasy Hearts Weigh the Most" by Dance Gavin Dance from "Dance Gavin Dance" (2008)',
    },
    {
        txt: 'It sure was nice of Jesus to take time away from ignoring ethnic cleansing genocide to help you score that touchdown',
        att: '"The Truth Weighs Nothing" by Gaza from "No Absolutes in Human Suffering" (2012)',
    },
    {
        txt: 'POSER KILLER POSER KILLER POSER KILLER',
        att: '"Poser Killer" by Death Grips from "Live from Death Valley" (2011)',
    },
    {
        txt: 'I know it gets tired, but where are your friends tonight?',
        att: '"All My Friends" by LCD Soundsystem from "Sound of Silver" (2007)',
    },
    {
        txt: 'It\'s a shame that our messiahs move their pawns from different mountains and we\'re left to dance these bodies \'round the fountain',
        att: '"Radio Cambodia" by Glassjaw from "Worship and Tribute" (2002)',
    },
    {
        txt: 'RUN SLUT RUN',
        att: '"Parasite Hilton and Other Flaws Inherent to Wealth" by The Abominable Iron Sloth from "The Abominable Iron Sloth" (2006)',
    },
    {
        txt: 'Take George Bush to Afghanistan, he\'s gonna bathe in a river of blood',
        att: '"Dead Cowboy" by Lightning Bolt from "Hypermagic Mountain" (2005)',
    },
    {
        txt: 'I say my prayer on my knees in the bathroom stall',
        att: '"HeShe" by Shiner from "Splay" (1996)',
    },
    {
        txt: 'I love my Juno!',
        att: 'Me',
    },
    {
        txt: 'Fat bloody fingers are sucking your soul away',
        att: '"Rabbit In Your Headlights" by UNKLE feat. Thom Yorke from "Psyence Fiction" (1998)',
    },
],
quoteText = document.getElementById("quoteText");
attText = document.getElementById("attText");
quote = quotes[Math.floor(Math.random()*quotes.length)];
quoteText.textContent= '"' + quote.txt + '"';
attText.textContent=quote.att;
}
setQuotes();
setInterval(setQuotes, 5000);
