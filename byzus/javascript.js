
const messages = [
    "se mata blz voce nao merece nada",
    "olaaaaaaaaaaaaaaaaaaaaa byzus curtiu site foda",
    "byzus voce é coco e espero que voce saiba disso. serio",
    "apreciamos a byzus",
    "voce é especial blz",
    "you are cool bro",
    "é verdade quando falo que voce é legal. beleza",
    "se voce leu me deve una mamada",
    "gostou ddad interface ela é foda ne",
    "ola byzus",
    "eu ja disse ola byzus?",
    "nao sei botar as mensagem aleatoria, mas se nao tiver em ordem e tu ver essa aq, é sorte",
    "byzarra",
    "seus kpop é uma merda",
    "long live byzus",
    "se tiver em ordem, a ultima coisa q falei é mentira blz",
    "feliz aniversario (nao é seu aniversario ma snao tenho oq botar)",
    "nossa to fazendo isso ta sendo um fardo blz",
    "BYZUS KILLLLLLLLLLLLLL YOURSELF",
    "olha q menina feia mds",
    "cara, descobri que nao é em ordem, pourra",
    "byzus byzus byzus",
    "hahaha eu estou fazendo um bagulho de voce em vez de falar com vc",
    "haters dirao que usei gemini. na real so um pouco no javascript, nego vai vir duvidando se eu sei oq é const. Porra, ainda to aprendendo CSS E O CARA ME VEM COM ESSA. mas sei no console la do google q usa javassscript, é meio q um compilador, sei fazer conta ne",
    "espero que voce, byzus... morra",
    "voce é bem cool para mim. blz, nao morra",
    "cara, duvido mesmo tu ter abrido isso, tlgd, vai achando q é virus ou sla oq.",
    "sera q boto no mediafire",
    "OLA BYZUS",
    "em uma escala de 1-10, o quao fudida voce se acha? (dica = 1283)",
    "ok to meio goofy com essas mensagens broooo",
    "tenho duvidas se isso ta em ordem ou nao, esqueci ja",
    "olha a byzus ai",
    "saBOR gabriely",
    "hahahaha ela ta com febre",
    "skrrrrrrrrrrrrrrrrr byzos voce é foda",
    "cara, ta meio q repetindo, não curti isso, vou ajeitar, no caso colocando mais",
    "meh, site lixo mas é pra treino ne",
    "vamos ver se la byzus gostou. passe 30 minutos aq e avalie,",
    "cara. tem umas 40 linha nessa porra. se sinta especial",
    "eu ia botar letra de uma musica mas isso FUDEU o código.",
    "seria engraçado se eu esconder um ruby aq no meio do nada. puts(hello world) haha nao posso botar aspas se nao quebra essa porra vai tomar no cuuuuuu mas ce entendeu ne",
    "voce nao pode ficar apagando sas mensagem. beleza.",
    "so goat",
    "BYZUS. as vezes me pergunto o que esse nome significa, papo.",
    "!eu te amo (OLHA, O ! NA PROGRAMAÇAO SIGNIFICA NAO, ENTAO EU TE ENGANEI. PRATICAMENTE EU FALEI QUE NAO TE AMO. brutal sobra nada pro beta)",
    "Mano, legit tá repetindo sendo que tem 50 dessas porra",
    "byzus byzus byzus com quem sera que ela vai casar vai depender vai depender se o mano wellin vai querer"
];

const button = document.getElementById('action-btn');
const textElement = document.getElementById('message-text');

button.addEventListener('click', () => {
  
    const randomIndex = Math.floor(Math.random() * messages.length);
    

    textElement.textContent = messages[randomIndex];
});
