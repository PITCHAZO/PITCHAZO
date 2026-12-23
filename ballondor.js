const players = [
{
rank:1,
name:"Raphinha",
country:"Brazil",
countryFlag:"🇧🇷",
club:"Barcelona",
clubFlag:"🇪🇸",
position:"ST",
goals:30,
assists:6
},
{
rank:2,
name:"Kylian Mbappé",
country:"France",
countryFlag:"🇫🇷",
club:"Real Madrid",
clubFlag:"🇪🇸",
position:"ST",
goals:26,
assists:6
},
{
rank:3,
name:"Lamine Yamal",
country:"Spain",
countryFlag:"🇪🇸",
club:"Barcelona",
clubFlag:"🇪🇸",
position:"RW",
goals:19,
assists:17
},
{
rank:4,
name:"Michael Olise",
country:"France",
countryFlag:"🇫🇷",
club:"Bayern Munich",
clubFlag:"🇩🇪",
position:"RW",
goals:20,
assists:9
},
{
rank:5,
name:"Erling Haaland",
country:"Norway",
countryFlag:"🇳🇴",
club:"Manchester City",
clubFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
position:"ST",
goals:27,
assists:1
},
{
rank:6,
name:"Jude Bellingham",
country:"England",
countryFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
club:"Real Madrid",
clubFlag:"🇪🇸",
position:"CAM",
goals:10,
assists:13
},
{
rank:7,
name:"Harry Kane",
country:"England",
countryFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
club:"Bayern Munich",
clubFlag:"🇩🇪",
position:"ST",
goals:18,
assists:13
},
{
rank:8,
name:"Nico Paz",
country:"Argentina",
countryFlag:"🇦🇷",
club:"Como 1907",
clubFlag:"🇮🇹",
position:"CAM",
goals:13,
assists:11
},
{
rank:9,
name:"Fermín López",
country:"Spain",
countryFlag:"🇪🇸",
club:"Barcelona",
clubFlag:"🇪🇸",
position:"CAM",
goals:12,
assists:8
},
{
rank:10,
name:"Vitinha",
country:"Portugal",
countryFlag:"🇵🇹",
club:"Paris Saint-Germain",
clubFlag:"🇫🇷",
position:"CM",
goals:5,
assists:3
},
{
rank:11,
name:"Joshua Kimmich",
country:"Germany",
countryFlag:"🇩🇪",
club:"Bayern Munich",
clubFlag:"🇩🇪",
position:"CDM",
goals:2,
assists:9
},
{
rank:12,
name:"Ousmane Dembélé",
country:"France",
countryFlag:"🇫🇷",
club:"Paris Saint-Germain",
clubFlag:"🇫🇷",
position:"ST",
goals:6,
assists:7
},
{
rank:13,
name:"Arda Güler",
country:"Türkiye",
countryFlag:"🇹🇷",
club:"Real Madrid",
clubFlag:"🇪🇸",
position:"CAM",
goals:7,
assists:13
},
{
rank:14,
name:"Declan Rice",
country:"England",
countryFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
club:"Arsenal",
clubFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
position:"CM",
goals:1,
assists:8
},
{
rank:15,
name:"Donyell Malen",
country:"Netherlands",
countryFlag:"🇳🇱",
club:"AS Roma",
clubFlag:"🇮🇹",
position:"ST",
goals:20,
assists:7
},
{
rank:16,
name:"Rayan Cherki",
country:"France",
countryFlag:"🇫🇷",
club:"Manchester City",
clubFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
position:"CAM",
goals:10,
assists:8
},
{
rank:17,
name:"Achraf Hakimi",
country:"Morocco",
countryFlag:"🇲🇦",
club:"Paris Saint-Germain",
clubFlag:"🇫🇷",
position:"RB",
goals:5,
assists:7
},
{
rank:18,
name:"Rodri",
country:"Spain",
countryFlag:"🇪🇸",
club:"Barcelona",
clubFlag:"🇪🇸",
position:"CDM",
goals:2,
assists:2
},
{
rank:19,
name:"Fabián Ruiz",
country:"Spain",
countryFlag:"🇪🇸",
club:"Paris Saint-Germain",
clubFlag:"🇫🇷",
position:"CM",
goals:4,
assists:4
},
{
rank:20,
name:"Florian Wirtz",
country:"Germany",
countryFlag:"🇩🇪",
club:"Liverpool",
clubFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
position:"CAM",
goals:10,
assists:8
}
];

const container=document.getElementById("ranking");

players.forEach(player=>{

const card=document.createElement("div");

card.className="card";

if(player.rank<=3){
card.classList.add("top3");
}

const medal =
player.rank === 1 ? "1" :
player.rank === 2 ? "2" :
player.rank === 3 ? "3" :
player.rank;

card.innerHTML = `
<div class="rank">${medal}</div>

<div class="info">

<h2>${player.name}</h2>

<div class="country">
${player.countryFlag} ${player.country}
</div>

<div class="club">
${player.clubFlag} ${player.club}
</div>

<div class="position">
    ${player.position}
</div>

<div class="stats">

<div class="stat">
<div class="number">${player.goals}</div>
<div class="label">Goals</div>
</div>

<div class="stat">
<div class="number">${player.assists}</div>
<div class="label">Assists</div>
</div>

</div>

</div>
`;

container.appendChild(card);

});
