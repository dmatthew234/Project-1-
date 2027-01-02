// More ingredients, and the reader that turns a typed recipe into amounts. It all runs on the phone.
import { foods, kcalIn } from './meals.js'
import { CONTAINS } from './dishes.js'
const V = 'Fruit and veg', M = 'Meat and fish', F = 'Fridge', C = 'Cupboard'
// kcal and protein per 100 g, name to buy, weight to buy per gram eaten, aisle, rounding, name on the plate. Typical UK figures.
Object.assign(foods, {
thigh: [140, 19, 'Chicken thigh fillets', 1, M, 5, 'raw chicken thigh fillet'], thighs: [215, 17, 'Chicken thighs, skin on', 1.25, M, 5, 'raw chicken thigh, skin on'], wings: [190, 18, 'Chicken wings', 1.7, M, 5, 'raw chicken wings, off the bone'], cmince: [130, 20, 'Chicken mince', 1, M, 5, 'raw chicken mince'],
beef20: [250, 17, 'Beef mince, 20% fat', 1, M, 5, 'raw beef mince, 20% fat'], beef12: [175, 20, 'Beef mince, 12% fat', 1, M, 5, 'raw beef mince, 12% fat'], steak: [170, 21, 'Beef steak', 1, M, 5, 'raw beef steak'], stewb: [140, 21, 'Diced beef', 1, M, 5, 'raw diced beef'], lamb: [200, 19, 'Diced lamb', 1, M, 5, 'raw diced lamb'], lambm: [235, 18, 'Lamb mince', 1, M, 5, 'raw lamb mince'], goat: [110, 21, 'Diced goat', 1, M, 5, 'raw diced goat'], tripe: [85, 12, 'Tripe', 1, M, 5],
pork: [125, 21, 'Pork loin or tenderloin', 1, M, 5, 'raw lean pork'], belly: [320, 16, 'Pork belly', 1, M, 5, 'raw pork belly'], porkm: [210, 18, 'Pork mince', 1, M, 5, 'raw pork mince'], porkl: [124, 21, 'Pork mince, 5% fat', 1, M, 5, 'raw pork mince, 5% fat'], bacon: [215, 16, 'Back bacon', 1, M, 5, 'raw back bacon'], baconm: [120, 20, 'Bacon medallions', 1, M, 5, 'raw bacon medallions'], saus: [270, 13, 'Pork sausages', 1, M, 5, 'raw pork sausages'], sausl: [145, 17, 'Reduced-fat chicken sausages', 1, M, 5, 'raw reduced-fat chicken sausages'], choriz: [400, 22, 'Chorizo', 1, M, 5], ham: [110, 19, 'Cooked ham', 1, M, 5],
duck: [200, 18, 'Duck breast', 1, M, 5, 'raw duck breast'], ssalm: [185, 23, 'Smoked salmon', 1, M, 5], mack: [300, 19, 'Smoked mackerel', 1, M, 5], sard: [170, 23, 'Tinned sardines, drained', 1, C, 5], tilap: [96, 20, 'Tilapia or sea bass fillets', 1, M, 5, 'raw white fish'], stockf: [290, 65, 'Stockfish, dry', 1, C, 5], squid: [80, 16, 'Squid', 1, M, 5, 'raw squid'], mussel: [85, 12, 'Mussels', 1, M, 5], crab: [85, 18, 'Crab meat', 1, M, 5],
ewhite: [50, 11, 'Egg whites', 1, F, 5], wpow: [390, 78, 'Protein powder', 1, C, 5], quorn: [95, 14, 'Quorn mince or pieces', 1, F, 5], hallo: [320, 22, 'Halloumi', 1, F, 5], hallol: [245, 24, 'Light halloumi', 1, F, 5], paneer: [320, 19, 'Paneer', 1, F, 5],
wmilk: [64, 3.4, 'Whole milk', 1, F, 5], smilk: [35, 3.5, 'Skimmed milk', 1, F, 5], amilk: [15, 0.5, 'Unsweetened almond milk', 1, F, 5], omilk: [45, 1, 'Oat milk', 1, F, 5], somilk: [33, 3.3, 'Unsweetened soya milk', 1, F, 5], conm: [325, 8, 'Condensed milk', 1, C, 5], evap: [160, 8, 'Evaporated milk', 1, C, 5],
dcream: [465, 1.7, 'Double cream', 1, F, 5], scream: [190, 3, 'Single cream', 1, F, 5], socream: [205, 2.5, 'Soured cream', 1, F, 5], creme: [300, 2.3, 'Crème fraîche', 1, F, 5], cremel: [165, 2.8, 'Half-fat crème fraîche', 1, F, 5], gyog: [120, 6, 'Greek yogurt, full fat', 1, F, 5], nyog: [65, 5, 'Natural yogurt', 1, F, 5], cott: [75, 11, 'Cottage cheese', 1, F, 5], ricot: [140, 9, 'Ricotta', 1, F, 5], masc: [420, 4, 'Mascarpone', 1, F, 5],
chedf: [416, 25, 'Cheddar', 1, F, 5], mozzf: [255, 19, 'Mozzarella', 1, F, 5], fetaf: [275, 16, 'Feta', 1, F, 5], softf: [250, 5.5, 'Full-fat soft cheese', 1, F, 5], goatc: [300, 19, 'Goat’s cheese', 1, F, 5], blue: [380, 22, 'Blue cheese', 1, F, 5], ghee: [895, 0, 'Ghee', 1, C, 1], marg: [530, 0.2, 'Margarine or spread', 1, F, 1], cooil: [895, 0, 'Coconut oil', 1, C, 1],
coconf: [180, 1.7, 'Coconut milk', 1, C, 5], cocor: [330, 3.3, 'Coconut cream', 1, C, 5], desic: [650, 6, 'Desiccated coconut', 1, C, 1], mayof: [720, 1, 'Mayonnaise', 1, F, 1], ketch: [102, 1.2, 'Tomato ketchup', 1, C, 5], bbq: [160, 1, 'BBQ sauce', 1, C, 5], schil: [215, 0.5, 'Sweet chilli sauce', 1, C, 5], oyst: [110, 3, 'Oyster sauce', 1, C, 5], hoisin: [220, 3, 'Hoisin sauce', 1, C, 5], teri: [110, 4, 'Teriyaki sauce', 1, C, 5], pesto: [400, 5, 'Green pesto', 1, C, 5], rpesto: [330, 4.5, 'Red pesto', 1, C, 5], psauce: [50, 1.5, 'Tomato pasta sauce', 1, C, 5], tahini: [640, 20, 'Tahini', 1, C, 1], jam: [250, 0.5, 'Jam', 1, C, 5], curryp: [170, 3, 'Curry paste', 1, C, 5], miso: [195, 12, 'Miso paste', 1, C, 5], gravy: [30, 0.5, 'Gravy, made up', 1, C, 5], wine: [80, 0.1, 'Wine', 1, C, 5],
brice: [135, 3, 'Brown rice, dry', 0.42, C, 5, 'cooked brown rice'], quin: [120, 4.4, 'Quinoa, dry', 0.38, C, 5, 'cooked quinoa'], bulg: [95, 3.3, 'Bulgur wheat, dry', 0.36, C, 5, 'cooked bulgur wheat'], rnood: [110, 1.8, 'Rice noodles, dry', 0.38, C, 5, 'cooked rice noodles'], udon: [130, 3.5, 'Udon noodles, ready cooked', 1, C, 5], gnoc: [165, 4, 'Gnocchi', 1, C, 5], lasag: [350, 12, 'Lasagne sheets, dry', 1, C, 5], tteok: [230, 4, 'Korean rice cakes', 1, F, 5], semo: [350, 11, 'Semolina or semovita', 1, C, 5], fufu: [350, 2, 'Fufu or amala flour', 1, C, 5], barley: [350, 10, 'Pearl barley, dry', 1, C, 5], polen: [350, 8, 'Polenta or cornmeal', 1, C, 5],
wbread: [235, 8.5, 'White bread', 1, C, 40, 'slice white bread'], bagel: [260, 10, 'Bagels', 1, C, 85, 'bagel'], naan: [290, 9, 'Naan bread', 1, C, 5], chap: [300, 9, 'Chapatis or rotis', 1, C, 45, 'chapati'], twrap: [300, 8, 'White tortilla wraps', 1, C, 60, 'tortilla wrap'], baguet: [265, 9, 'Baguette or ciabatta', 1, C, 5], croi: [415, 8, 'Croissants', 1, C, 45, 'croissant'], puff: [400, 5.5, 'Puff pastry', 1, F, 5], short: [450, 6, 'Shortcrust pastry', 1, F, 5], filo: [290, 8, 'Filo pastry', 1, F, 5], gbread: [350, 8, 'Garlic bread', 1, F, 5],
cflour: [355, 0.5, 'Cornflour', 1, C, 1], sflour: [345, 10, 'Self-raising flour', 1, C, 5], wflour: [330, 12, 'Wholemeal flour', 1, C, 5], sugar: [400, 0, 'Sugar', 1, C, 1], cocoa: [320, 20, 'Cocoa powder', 1, C, 1], chips: [500, 6, 'Milk chocolate or chocolate chips', 1, C, 5], crisps: [480, 7, 'Tortilla chips', 1, C, 5], biscu: [480, 7, 'Biscuits', 1, C, 5], oatc: [440, 10, 'Oatcakes or crackers', 1, C, 5],
ftom: [18, 0.8, 'Tomatoes', 1, V, 5], sdtom: [210, 5, 'Sun-dried tomatoes', 1, C, 5], sonion: [32, 1.8, 'Spring onions', 1, V, 5], cel: [14, 0.7, 'Celery', 1, V, 5], cuc: [15, 0.7, 'Cucumber', 1, V, 5], lett: [15, 1.3, 'Lettuce', 1, V, 5], rocket: [25, 2.6, 'Rocket', 1, V, 5], kale: [35, 3.3, 'Kale', 1, V, 5], pakc: [15, 1.5, 'Pak choi', 1, V, 5], auber: [25, 1, 'Aubergine', 1, V, 5], squash: [45, 1, 'Butternut squash', 1.2, V, 5, 'peeled butternut squash'], cfl: [25, 1.9, 'Cauliflower', 1.1, V, 5], aspa: [22, 2.4, 'Asparagus', 1, V, 5], mange: [40, 2.8, 'Mangetout or sugar snaps', 1, V, 5], bsprout: [43, 3.4, 'Brussels sprouts', 1, V, 5], beet: [43, 1.6, 'Beetroot', 1, V, 5], radish: [16, 0.7, 'Radishes', 1, V, 5], parsn: [75, 1.8, 'Parsnips', 1.1, V, 5], swede: [37, 1.1, 'Swede or turnip', 1.1, V, 5], cass: [160, 1.4, 'Cassava', 1.25, V, 5, 'peeled cassava'], mixv: [55, 3, 'Mixed vegetables', 1, V, 5], stirv: [30, 2, 'Stir-fry vegetables', 1, V, 5], olive: [145, 1, 'Olives', 1, C, 5], pickle: [15, 0.5, 'Gherkins or pickles', 1, C, 5], shallot: [45, 1.5, 'Shallots', 1.1, V, 5],
berries: [45, 0.9, 'Fresh berries', 1, V, 5], mango: [60, 0.8, 'Mango', 1.4, V, 5], pine: [50, 0.5, 'Pineapple', 1, V, 5], grape: [69, 0.7, 'Grapes', 1, V, 5], pear: [57, 0.4, 'Pears', 1, V, 5], peach: [39, 0.9, 'Peaches or nectarines', 1, V, 5], kiwi: [61, 1.1, 'Kiwi', 1, V, 5], melon: [34, 0.8, 'Melon', 1, V, 5], date: [285, 2, 'Dates', 1, C, 5], raisin: [300, 3, 'Raisins or sultanas', 1, C, 5], ojuice: [45, 0.7, 'Orange or apple juice', 1, F, 5],
butb: [100, 7, 'Butter beans or cannellini beans, drained', 1, C, 5], blackb: [110, 8, 'Black beans, drained', 1, C, 5], bakedb: [80, 4.8, 'Baked beans', 1, C, 5], clent: [105, 8, 'Cooked lentils', 1, C, 5], edam: [120, 11, 'Edamame beans', 1, V, 5], 
cashew: [580, 18, 'Cashews', 1, C, 1], peanut: [600, 26, 'Peanuts', 1, C, 1], nuts: [610, 17, 'Mixed nuts', 1, C, 1], pinen: [690, 14, 'Pine nuts', 1, C, 1], chia: [480, 17, 'Chia seeds', 1, C, 1], sesame: [600, 18, 'Sesame seeds', 1, C, 1], sunf: [600, 21, 'Sunflower seeds', 1, C, 1], flax: [530, 18, 'Flaxseed', 1, C, 1], abut: [620, 21, 'Almond butter', 1, C, 1], galm: [610, 21, 'Ground almonds', 1, C, 1], ogbono: [690, 9, 'Ground ogbono', 1, C, 5]
})
const more = { milk: 'hallo hallol paneer wmilk smilk conm evap dcream scream socream creme cremel gyog nyog cott ricot masc chedf mozzf fetaf softf goatc blue ghee marg pesto rpesto wpow chips croi naan gbread biscu', egg: 'ewhite mayof quorn lasag croi biscu', wheat: 'bulg udon gnoc lasag semo barley wbread bagel naan chap twrap baguet croi puff short filo gbread sflour wflour biscu oatc saus sausl oyst hoisin teri gravy', oats: 'omilk oatc', fish: 'ssalm mack sard tilap stockf', shellfish: 'squid mussel crab oyst', peanuts: 'peanut', nuts: 'amilk cashew nuts pinen abut galm pesto rpesto', soya: 'somilk edam miso teri hoisin chips', sesame: 'tahini sesame', celery: 'cel', sulphites: 'wine' }
for (const k in more) CONTAINS[k] = CONTAINS[k] ? CONTAINS[k] + ' ' + more[k] : more[k]

/* ---- what people call things. id: names, then grams for one of them (as bought) */
const NAMES = `chick:chicken breast,chicken fillet,chicken,chicken strip,diced chicken,rotisserie chicken,chicken tender:170
thigh:chicken thigh,boneless chicken thigh,skinless chicken thigh,chicken thigh fillet,boneless skinless chicken thigh:90
thighs:chicken thigh skin on,skin on chicken thigh,bone in chicken thigh,chicken drumstick,drumstick,chicken leg,whole chicken:150
wings:chicken wing:90
cmince:chicken mince,minced chicken,ground chicken
turk:turkey mince,minced turkey,ground turkey,lean turkey mince
turks:turkey breast,turkey steak,turkey,diced turkey:125
beef:lean beef mince,lean mince,beef mince 5%,5% beef mince,5% fat beef mince,lean ground beef,extra lean beef mince
beef12:beef mince,minced beef,ground beef,mince,mincemeat,minced meat
beef20:20% beef mince,20% fat beef mince,beef mince 20%,beef burger,burger patty:110
beefs:beef strip,lean beef,lean beef strip,stir fry beef
steak:steak,sirloin,sirloin steak,rump steak,ribeye,rib eye,fillet steak,flank steak,bulgogi beef,beef steak:225
stewb:diced beef,stewing beef,stewing steak,braising steak,beef brisket,brisket,beef chuck,beef,short rib,oxtail,shin
lamb:lamb,diced lamb,lamb leg,lamb shoulder,lamb chop,mutton:120
lambm:lamb mince,minced lamb,ground lamb
goat:goat,goat meat
tripe:tripe,shaki,assorted meat,cow foot,ponmo
pork:pork,pork loin,pork tenderloin,pork chop,pork steak,pork fillet,pork shoulder:150
belly:pork belly,pork belly slice:120
porkm:pork mince,minced pork,ground pork
porkl:lean pork mince,pork mince 5%,5% pork mince
bacon:bacon,streaky bacon,pancetta,lardon,bacon lardon,back bacon:28
baconm:bacon medallion:30
saus:sausage,pork sausage,sausage meat,italian sausage:57
sausl:chicken sausage,turkey sausage,reduced fat sausage:50
choriz:chorizo,pepperoni,salami
ham:ham,prosciutto,parma ham,turkey slice:20
duck:duck,duck breast:170
salm:salmon,salmon fillet:130
ssalm:smoked salmon
cod:cod,cod fillet,haddock,white fish,pollock,hake,fish fillet,fish:140
tilap:tilapia,sea bass,seabass,sea bream,red snapper,snapper,croaker,catfish:130
mack:mackerel,smoked mackerel,titus fish:80
sard:sardine
stockf:stockfish,stock fish
tuna:tuna,tinned tuna,canned tuna,tuna chunk,tuna steak
prawn:prawn,king prawn,tiger prawn,shrimp,jumbo shrimp:12
squid:squid,calamari,octopus
mussel:mussel,clam,scallop:15
crab:crab,crab meat,crab stick,lobster
egg:egg,free range egg,egg yolk,boiled egg,beaten egg:60
ewhite:egg white:33
wpow:protein powder,whey,whey protein,vanilla protein powder,chocolate protein powder:30
tofu:tofu,firm tofu,silken tofu,tempeh,extra firm tofu:280
quorn:quorn,quorn mince,quorn piece,vegan mince,veggie mince,soya mince,plant based mince
hallo:halloumi
hallol:light halloumi
paneer:paneer
milk:milk,semi skimmed milk,2% milk,buttermilk
wmilk:whole milk,full fat milk
smilk:skimmed milk,skim milk
amilk:almond milk,unsweetened almond milk
omilk:oat milk
somilk:soya milk,soy milk
conm:condensed milk
evap:evaporated milk,peak milk,carnation milk
dcream:double cream,heavy cream,whipping cream,heavy whipping cream,cream,thick cream
scream:single cream,cooking cream,half and half,light cream
socream:soured cream,sour cream
creme:creme fraiche
cremel:half fat creme fraiche,light creme fraiche,low fat creme fraiche
yog:2% greek yogurt,low fat greek yogurt,0% greek yogurt,fat free greek yogurt,greek yogurt 0%,light greek yogurt,fage
gyog:greek yogurt,greek yoghurt,greek style yogurt
nyog:yogurt,yoghurt,natural yogurt,plain yogurt,natural yoghurt,plain yoghurt
cott:cottage cheese
ricot:ricotta
masc:mascarpone
softc:light cream cheese,light soft cheese,low fat cream cheese,light philadelphia
softf:cream cheese,soft cheese,philadelphia
ched:light cheddar,lighter cheddar,reduced fat cheese,reduced fat cheddar,light cheese
chedf:cheddar,cheddar cheese,cheese,grated cheese,red leicester,gruyere,gouda,emmental,monterey jack,mexican cheese,shredded cheese,cheese slice,american cheese,provolone:20
mozz:light mozzarella
mozzf:mozzarella,mozzarella ball,burrata:125
parm:parmesan,parmesan cheese,pecorino,grana padano,parmigiano
feta:light feta
fetaf:feta,feta cheese
goatc:goat cheese,goats cheese
blue:blue cheese,stilton,gorgonzola
but:butter,unsalted butter,salted butter,melted butter
ghee:ghee
marg:margarine,spread,blue band,flora
oil:olive oil,extra virgin olive oil,oil,avocado oil
voil:vegetable oil,sunflower oil,rapeseed oil,canola oil,groundnut oil,peanut oil,cooking oil,frying oil,neutral oil,oil for frying,corn oil
palm:palm oil,red oil
cooil:coconut oil
ses:sesame oil,toasted sesame oil
coco:light coconut milk,reduced fat coconut milk
coconf:coconut milk,full fat coconut milk
cocor:coconut cream,creamed coconut
desic:desiccated coconut,coconut,coconut flake,shredded coconut
mayo:light mayonnaise,light mayo,lighter mayonnaise,lighter mayo
mayof:mayonnaise,mayo,kewpie mayo,japanese mayo,salad cream,caesar dressing,ranch,ranch dressing
ketch:ketchup,tomato ketchup
bbq:bbq sauce,barbecue sauce
schil:sweet chilli sauce,sweet chili sauce
oyst:oyster sauce
hoisin:hoisin,hoisin sauce
teri:teriyaki,teriyaki sauce
soy:soy sauce,dark soy sauce,light soy sauce,tamari,soya sauce
goch:gochujang
miso:miso,miso paste
kim:kimchi
curry:thai curry paste,green curry paste,red curry paste,thai green curry paste,thai red curry paste
curryp:curry paste,tikka paste,korma paste,harissa,harissa paste,tikka masala paste,madras paste,tandoori paste
pesto:pesto,green pesto,basil pesto
rpesto:red pesto,sun dried tomato pesto
psauce:pasta sauce,marinara,marinara sauce,tomato sauce,pizza sauce,tomato and basil sauce
salsa:salsa
hum:hummus,houmous
tahini:tahini
pb:peanut butter
abut:almond butter,cashew butter,nut butter
jam:jam,marmalade
honey:honey,hot honey,agave,golden syrup
syrup:maple syrup,date syrup
gravy:gravy
wine:white wine,red wine,wine,rice wine,mirin,shaoxing wine,sherry,cooking wine
rice:rice,white rice,basmati rice,basmati,long grain rice,jasmine rice,risotto rice,arborio rice,arborio,ofada rice,sushi rice,parboiled rice,easy cook rice
brice:brown rice,wild rice,brown basmati rice
quin:quinoa
cous:couscous,giant couscous
bulg:bulgur,bulgur wheat
pasta:pasta,spaghetti,penne,fusilli,tagliatelle,linguine,macaroni,rigatoni,farfalle,orzo,conchiglie,fettuccine,pappardelle,rotini,noodle pasta,wholewheat pasta,wholemeal pasta
lasag:lasagne sheet,lasagna sheet,lasagna noodle,lasagne,lasagna:18
nood:egg noodle,noodle,ramen noodle,ramen,instant noodle,indomie:65
rnood:rice noodle,vermicelli,glass noodle,pad thai noodle:50
udon:udon,udon noodle:150
gnoc:gnocchi
tteok:rice cake,tteok,korean rice cake,tteokbokki
semo:semolina,semovita,semo
poundo:pounded yam,poundo,pounded yam flour,yam flour
fufu:fufu,amala,fufu flour,amala flour
garri:garri,gari,eba
egusi:egusi,ground egusi,melon seed
ogbono:ogbono
oats:oat,porridge oat,rolled oat,jumbo oat,oatmeal,quick oat
gran:granola,muesli
barley:pearl barley,barley
polen:polenta,cornmeal
bread:bread,wholemeal bread,brown bread,toast,seeded bread,sourdough,sourdough bread,rye bread,wholewheat bread,granary bread:40
wbread:white bread,brioche,agege bread:40
bagel:bagel:85
naan:naan,naan bread,flatbread,pizza dough,pizza base:130
chap:chapati,roti:45
wrap:wrap,wholemeal wrap,wholewheat wrap,protein wrap:60
twrap:tortilla,tortilla wrap,flour tortilla,corn tortilla,white wrap,taco shell:60
pitta:pitta,pita,pitta bread,pita bread:60
bun:burger bun,bun,bread roll,roll,brioche bun,hot dog bun,hot dog roll:60
baguet:baguette,ciabatta,focaccia,crouton
croi:croissant:45
gbread:garlic bread
puff:puff pastry
short:shortcrust pastry,pastry,pie crust
filo:filo,filo pastry,phyllo
crumb:breadcrumb,panko,panko breadcrumb
flour:flour,plain flour,all purpose flour,bread flour,white flour,strong flour
sflour:self raising flour,self rising flour
wflour:wholemeal flour,wholewheat flour,oat flour
cflour:cornflour,cornstarch,corn starch,corn flour,potato starch,arrowroot,tapioca starch
sugar:sugar,caster sugar,brown sugar,granulated sugar,icing sugar,powdered sugar,light brown sugar,dark brown sugar,muscovado sugar,coconut sugar,demerara sugar
cocoa:cocoa,cocoa powder,cacao,cacao powder
choc:dark chocolate
chips:chocolate,milk chocolate,chocolate chip,dark chocolate chip,white chocolate,biscoff spread,nutella
crisps:plantain chip,tortilla chip,nacho,crisp,dorito
biscu:biscuit,digestive,digestive biscuit,oreo,lotus biscuit,biscoff biscuit:13
oatc:oatcake,cracker:10
popc:popcorn,popping corn
onion:onion,red onion,white onion,brown onion,yellow onion:150
shallot:shallot:30
sonion:spring onion,scallion,green onion,salad onion:15
leek:leek:200
pep:pepper,red pepper,green pepper,yellow pepper,orange pepper,bell pepper,red bell pepper,green bell pepper,yellow bell pepper,tatashe,romano pepper,roasted pepper,roasted red pepper,pointed pepper,mixed pepper:160
tom:chopped tomato,tinned tomato,canned tomato,plum tomato,passata,tomato passata,crushed tomato,diced tomato,tinned chopped tomato,blended tomato
ftom:tomato,fresh tomato,vine tomato,beef tomato,salad tomato,roma tomato:100
cht:cherry tomato,baby plum tomato,grape tomato:12
sdtom:sun dried tomato,sundried tomato
puree:tomato puree,tomato paste
car:carrot:80
cel:celery,celery stick,celery stalk,celery rib:40
cuc:cucumber:300
cour:courgette,zucchini:200
auber:aubergine,eggplant:300
mush:mushroom,chestnut mushroom,button mushroom,portobello mushroom,shiitake mushroom:15
broc:broccoli,tenderstem broccoli,tenderstem,broccoli floret:350
cfl:cauliflower,cauliflower floret:600
cauli:cauliflower rice
cab:cabbage,red cabbage,white cabbage,savoy cabbage,coleslaw mix,napa cabbage,chinese cabbage,slaw,coleslaw:800
spin:spinach,baby spinach,efo,ugu,pumpkin leaf,bitter leaf,bitterleaf,spinach leaf,collard green,callaloo
kale:kale,cavolo nero
pakc:pak choi,bok choy,pak choy:120
lett:lettuce,iceberg lettuce,romaine lettuce,little gem,iceberg,romaine,gem lettuce:150
rocket:rocket,arugula,watercress
salad:salad,mixed salad,salad leaf,mixed leaf
okra:okra,okro:12
aspa:asparagus,asparagus spear:16
grn:green bean,fine bean,french bean
mange:mangetout,sugar snap pea,sugar snap,snow pea
bsprout:brussels sprout,sprout:18
sprout:beansprout,bean sprout
peas:pea,frozen pea,garden pea,petit pois
corn:sweetcorn,corn,sweet corn,corn on the cob,baby corn:150
pot:potato,baby potato,new potato,white potato,maris piper potato,jacket potato,baking potato,mashed potato,mash,potato wedge,fry,chip:180
swp:sweet potato:200
yam:yam,puna yam
plant:plantain,ripe plantain,dodo:250
cass:cassava
squash:butternut squash,squash,pumpkin:1000
beet:beetroot:80
radish:radish,daikon,mooli:15
parsn:parsnip:110
swede:swede,turnip:400
mixv:mixed vegetable,frozen mixed vegetable,frozen vegetable,mixed veg,vegetable,veg,veggie
stirv:stir fry vegetable,stir fry veg,stir fry mix
olive:olive,black olive,green olive,kalamata olive:4
pickle:gherkin,pickle,cornichon:30
avo:avocado:200
banc:banana:120
apple:apple:150
orange:orange,satsuma,clementine:150
berry:frozen berry,mixed berry,frozen mixed berry,frozen fruit
berries:blueberry,raspberry,blackberry,berry,cherry,pomegranate,pomegranate seed
straw:strawberry:12
mango:mango:330
pine:pineapple,pineapple chunk,pineapple ring:40
grape:grape:5
pear:pear:170
peach:peach,nectarine:150
kiwi:kiwi:75
melon:melon,watermelon
date:date,medjool date:20
raisin:raisin,sultana,dried cranberry,cranberry,dried fruit,currant,dried apricot
ojuice:orange juice,apple juice,pineapple juice
chkp:chickpea,garbanzo bean
bean:kidney bean,red kidney bean,pinto bean,mixed bean,taco bean
butb:butter bean,cannellini bean,white bean,haricot bean,borlotti bean
blackb:black bean,refried bean
bep:black eyed bean,black eyed pea,black eye bean,honey bean,brown bean,bean,oloyin
bakedb:baked bean
lent:red lentil,lentil,dried lentil,green lentil,puy lentil,brown lentil,split pea
clent:cooked lentil,tinned lentil,lentil pouch
edam:edamame,edamame bean
alm:almond,flaked almond
galm:ground almond,almond flour
cashew:cashew,cashew nut
peanut:peanut,groundnut
waln:walnut,pecan
nuts:mixed nut,nut,pistachio,hazelnut
pinen:pine nut
pump:pumpkin seed,mixed seed,seed
chia:chia,chia seed
sesame:sesame seed
sunf:sunflower seed
flax:flaxseed,linseed,ground flaxseed`
const FREE = 'salt,sea salt,black pepper,white pepper,ground pepper,ground black pepper,salt and pepper,cracked black pepper,garlic,garlic clove,garlic powder,garlic granule,garlic paste,garlic salt,ginger garlic paste,garlic and ginger paste,onion powder,onion granule,ginger,ground ginger,fresh ginger,ginger paste,chilli,chili,red chilli,green chilli,chilli powder,chili powder,chilli flake,chili flake,red pepper flake,scotch bonnet,scotch bonnet pepper,habanero,habanero pepper,ata rodo,jalapeno,cayenne,cayenne pepper,gochugaru,paprika,smoked paprika,cumin,ground cumin,cumin seed,coriander,ground coriander,fresh coriander,coriander leaf,cilantro,turmeric,cinnamon,cinnamon stick,nutmeg,clove,allspice,cardamom,cardamom pod,star anise,garam masala,curry powder,curry leaf,mixed spice,five spice,all purpose seasoning,seasoning,chicken seasoning,fish seasoning,jerk seasoning,cajun,cajun seasoning,cajun spice,taco seasoning,fajita seasoning,italian seasoning,suya spice,suya pepper,yaji,old bay,old bay seasoning,lemon pepper,thyme,dried thyme,rosemary,oregano,basil,basil leaf,parsley,mint,mint leaf,dill,chive,sage,bay leaf,tarragon,mixed herb,italian herb,herb,fresh herb,scent leaf,lemongrass,lime leaf,kaffir lime leaf,sumac,zaatar,msg,stock,chicken stock,beef stock,vegetable stock,fish stock,stock cube,chicken stock cube,beef stock cube,vegetable stock cube,stock pot,chicken broth,beef broth,vegetable broth,broth,bone broth,bouillon,maggi,maggi cube,knorr,knorr cube,seasoning cube,crayfish,ground crayfish,locust bean,iru,ogiri,water,boiling water,cold water,hot water,warm water,pasta water,ice,ice cube,lemon,lemon juice,lemon zest,lime,lime juice,lime zest,vinegar,white vinegar,apple cider vinegar,cider vinegar,rice vinegar,red wine vinegar,white wine vinegar,balsamic vinegar,balsamic,balsamic glaze,mustard,dijon mustard,wholegrain mustard,english mustard,mustard powder,mustard seed,worcestershire sauce,worcester sauce,fish sauce,hot sauce,sriracha,tabasco,franks hot sauce,buffalo sauce,caper,baking powder,baking soda,bicarbonate of soda,bicarb,yeast,dried yeast,vanilla,vanilla extract,vanilla essence,vanilla paste,sweetener,stevia,erythritol,food colouring,cooking spray,oil spray,spray oil,fry light,frylight,low calorie spray,low calorie cooking spray,coffee,espresso,tea,tea bag,gelatine,nori,seaweed'.split(',')
const sing = (w) => w === 'leaves' ? 'leaf' : w.length > 4 && w.endsWith('ies') ? w.slice(0, -3) + 'y' : /(oes|ches|shes|sses|xes)$/.test(w) ? w.slice(0, -2) : w.length > 2 && /[^s]s$/.test(w) ? w.slice(0, -1) : w
const plain = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']s?\b/g, '').replace(/[^a-z0-9%]+/g, ' ').trim().split(' ').map(sing).join(' ')
foods.cht = [20, 1.1, 'Cherry tomatoes', 1, V, 5]
const LOOK = [], ONE = {}
NAMES.split('\n').forEach((l) => { let [id, names, one] = l.split(':'); if (id === 'banc') id = 'ban'; if (one) ONE[id] = +one; names.split(',').forEach((n) => LOOK.push([plain(n), id])) })
FREE.forEach((n) => LOOK.push([plain(n), '']))
LOOK.sort((a, b) => b[0].length - a[0].length)
/** The best match for some words: an id, '' for herbs, spices and water, or null. */
export function findFood(words, extra = {}) {
  const t = ` ${plain(words)} `; for (const id in extra) { const n = plain(extra[id][2]); if (n && t.includes(` ${n} `)) return id }
  let best = null, size = 0; for (const [n, id] of LOOK) { if (n.length <= size) break; if (t.includes(` ${n} `)) { best = id; size = n.length } }
  if (best === 'pep' && / pepper /.test(t) && !/\bpeppers\b/i.test(words) && !/\d|\b(red|green|yellow|orange|bell|romano|sweet|pointed|mixed|roasted|tatashe|one|two|half|sliced|diced)\b/i.test(words)) return ''
  return best
}
const SPOON = { oil: .92, voil: .92, palm: .92, ses: .92, cooil: .92, ghee: .92, honey: 1.4, syrup: 1.3, sugar: .85, flour: .53, sflour: .53, wflour: .53, cflour: .55, cocoa: .42, oats: .4, gran: .45, rice: .8, brice: .8, quin: .75, cous: .72, bulg: .7, lent: .8, pasta: .4, crumb: .45, desic: .35, chia: .7, sesame: .6, flax: .6, pump: .55, sunf: .55, alm: .55, galm: .42, waln: .45, cashew: .55, peanut: .6, nuts: .55, pinen: .55, choc: .65, chips: .65, chedf: .42, ched: .42, parm: .4, mozzf: .45, mozz: .45, fetaf: .6, feta: .6, spin: .13, kale: .13, rocket: .1, lett: .2, salad: .13, popc: .8, corn: .7, peas: .6, bean: .75, blackb: .75, chkp: .7, butb: .75, wpow: .4, semo: .7, garri: .6, egusi: .5, soy: 1.1, pb: 1.05, tahini: 1, puree: 1.1, goch: 1.15, chick: .6 }
const UNITS = { kg: 'g1000', kilo: 'g1000', g: 'g1', gr: 'g1', gram: 'g1', oz: 'g28.35', ounce: 'g28.35', lb: 'g454', pound: 'g454', ml: 'm1', l: 'm1000', litre: 'm1000', liter: 'm1000', cl: 'm10', tsp: 'm5', teaspoon: 'm5', tbsp: 'm15', tbs: 'm15', tb: 'm15', tablespoon: 'm15', dessertspoon: 'm10', cup: 'm240', mug: 'm250', pint: 'm568', spoon: 'm15', handful: 'h30', pinch: 'h0.5', dash: 'h3', drizzle: 'h7', splash: 'h15', glug: 'h12', sprinkle: 'h8', knob: 'h10', dollop: 'h25', bunch: 'h100', bag: 'h200', pack: 'h250', packet: 'h250', pouch: 'h250', block: 'h200', jar: 'h350', tub: 'h200', scoop: 'h30', tin: 't', can: 't' }
const TIN = { tuna: 102, sard: 90, corn: 165, chkp: 240, bean: 240, butb: 240, blackb: 240, bep: 240, clent: 235, lent: 235, grn: 220, peas: 180, pine: 260, peach: 250, olive: 150, evap: 410, conm: 397 }
const WORDS = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, half: .5, quarter: .25, couple: 2, few: 3 }
const VULG = { '½': '1/2', '¼': '1/4', '¾': '3/4', '⅓': '1/3', '⅔': '2/3', '⅛': '1/8' }
const NUM = '(?:\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d+(?:[.,]\\d+)?)', val = (s) => s.trim().replace(',', '.').split(/\s+/).reduce((a, x) => { const [p, q] = x.split('/'); return a + (q ? p / q : +p) }, 0)
const tidyNums = (t) => t.replace(/[½¼¾⅓⅔⅛]/g, (c) => ' ' + VULG[c]).replace(/⁄/g, '/').replace(/\b(a|one|an)\s+(half|quarter)\b/gi, '$2').replace(/(\d)\s*(?:–|—|-|to)\s*(?=\d)/gi, '$1~')
const SAUCE = 'soy goch oyst hoisin teri ketch bbq schil puree curry curryp miso pesto rpesto mayo mayof honey syrup sugar tahini pb abut jam cflour wine'.split(' '), LEAF = 'spin kale rocket lett salad sonion olive pickle sdtom'.split(' ')
/** One ingredient line: { id, g, sure } with g as it is on the plate, { free } for seasonings, or { unknown }. */
export function readLine(line, extra) {
  let t = tidyNums(line).replace(/^\s*(?:[-–—•*·▢□☐]|\d+[.)](?=\s))\s*/, '').trim()
  const note = t, words = t.replace(/\([^)]*\)/g, ' ').replace(/,.*$/, ''); let id = findFood(words, extra); if (id === null) id = findFood(t, extra)
  const clean = words.replace(/[\d~/.]+\s*(x\s*)?/g, ' ').replace(/\b(kg|g|ml|l|oz|lb|lbs|tsp|tbsp|tbs|teaspoons?|tablespoons?|cups?|grams?|cloves?|pinch(es)?|of|a|an|to taste|handfuls?|large|small|medium|fresh|freshly|optional|tins?|cans?|inch|cm|thumb|piece|sized?|bunch|dash|splash|squeeze|juice of|some)\b/gi, ' ').replace(/\s+/g, ' ').replace(/^[\s\-–.]+|[\s\-–.]+$/g, '')
  if (id === '') return { free: clean || words.trim(), water: /\b(water|ice)\b/i.test(words) }
  // the amount
  const m2 = t.match(new RegExp(`(${NUM})\\s*[x×]\\s*(${NUM})\\s*(kg|g|ml|oz|lb)\\b`, 'i')), m = m2 || t.match(new RegExp(`(${NUM})(?:~(${NUM}))?\\s*-?\\s*([a-z]+)?`, 'i'))
  let n = null, unit = '', w = (t.toLowerCase().match(/[a-z]+/g) || []); const low = ` ${w.map(sing).join(' ')} `
  if (m2) { n = val(m2[1]) * val(m2[2]); unit = m2[3].toLowerCase() } else if (m) { n = m[2] ? (val(m[1]) + val(m[2])) / 2 : val(m[1]); const u = sing((m[3] || '').toLowerCase()); unit = UNITS[u] ? u : '' ; const inPack = t.match(new RegExp(`(${NUM})\\s*(kg|g|ml|oz|lb)\\b`, 'i')); if (!unit && inPack) { const cans = /\b(tin|can|pack|packet|block|jar|pouch|bag|pot|tub|box|carton)s?\b/i.test(t); n = (cans ? n : 1) * val(inPack[1]); unit = inPack[2].toLowerCase() } }
  else { const k = w.find((x) => WORDS[x]); if (k) n = WORDS[k] }
  if (!unit || (UNITS[unit] || '')[0] === 'h') { const u = w.map(sing).find((x) => UNITS[x] && x !== 'l' && x !== 'g'); if (!unit && u) unit = u }
  if (id === null) { const g0 = UNITS[unit]?.[0] === 'g' || UNITS[unit]?.[0] === 'm' ? (n || 1) * +UNITS[unit].slice(1) : null; return { unknown: clean || note, line: note, g: g0 } }
  const f = foods[id], tin = / (tin|can) /.test(low), size = / small /.test(low) ? .7 : / (large|big) /.test(low) ? 1.25 : 1
  let g, sure = true, ready = f[3] < 1 && / (cooked|leftover|microwave|pouch|ready) /.test(low); const U = UNITS[unit] || ''
  if (U[0] === 'g') { g = n * +U.slice(1); if (tin && TIN[id] && g >= 300 && !/drained weight/i.test(t)) g *= id === 'tuna' ? .7 : ['evap', 'conm'].includes(id) ? 1 : .6 }
  else if (U[0] === 'm') g = (n || 1) * +U.slice(1) * (ready ? .7 : SPOON[id] ?? (f[4] === V && !['tom', 'ojuice'].includes(id) ? .6 : 1))
  else if (U === 't') g = (n || 1) * (TIN[id] || 400)
  else if (U[0] === 'h') { const per = unit === 'handful' && ['spin', 'kale', 'rocket', 'salad'].includes(id) ? 30 : unit === 'block' && id === 'tofu' ? 280 : unit === 'bunch' && id === 'sonion' ? 90 : +U.slice(1); g = (n || 1) * per; sure = id === 'wpow' }
  else if (/ (stick|knob) /.test(low) && id === 'but') { g = (n || 1) * 113; sure = false }
  else if (/ slice | rasher /.test(low) && !['bread', 'wbread', 'bacon', 'baconm', 'belly', 'ham', 'chedf'].includes(id)) { g = (n || 1) * (f[4] === M ? 30 : 20); sure = false }
  else if (n !== null && f[5] >= 40) g = n * f[5] * (f[5] === 40 && / loaf /.test(low) ? 16 : 1)
  else if (n !== null && ONE[id]) g = n * ONE[id] * size
  else if (n !== null && n >= 20) { g = n; sure = false }
  else { g = (n || 1) * (f[5] >= 40 ? f[5] : SAUCE.includes(id) ? 15 : LEAF.includes(id) ? 40 : f[4] === F && f[0] > 150 ? 30 : f[0] > 800 ? 10 : f[0] > 450 ? 15 : ONE[id] ? Math.max(ONE[id], 80) : f[3] < 1 ? 75 : 100); sure = false }
  // Recipes give the weight before cooking and peeling. The app counts what's on the plate.
  return { id, g: ready ? g : g / (f[3] || 1), sure, line: note }
}
const COOKS = /^(?:\d+[.)]\s*|step\s*\d+[:.)]?\s*)?(?:then |next |now |finally |once |when |while |meanwhile |after |in a |in the |to (?:make|serve|cook)\b|using |carefully |gently |lightly |first )?(?:,\s*)?(add|bake|beat|blend|blitz|boil|bring|brown|brush|chill|chop|coat|combine|cook|cover|cut|dice|divide|drain|drizzle|enjoy|fill|flip|fold|fry|garnish|grate|grill|heat|knead|layer|leave|let|line|marinate|mash|melt|microwave|mince|mix|peel|place|plate|poach|pop|pour|preheat|prepare|put|reduce|remove|repeat|rest|rinse|roast|roll|rub|saut[eé]|sear|season|serve|set|shred|simmer|slice|soak|spoon|spread|sprinkle|squeeze|steam|stir|strain|take|taste|toast|top|toss|transfer|turn|warm|wash|whisk|wrap|large pan|large bowl|bowl|pan|pot)\b/i
const START = new RegExp(`^(?:[-–—•*·▢□☐]\\s*)?(?:${NUM}|[½¼¾⅓⅔⅛]|(?:a|an|one|two|three|four|half|some)\\s)`, 'i')
/** A whole recipe as typed or pasted: name, servings, ingredient totals, seasonings, method, and anything it didn't know. */
export function readRecipe(text, extra) {
  const out = { name: '', serves: 0, items: [], free: [], unknown: [], how: '' }, how = []; let part = ''
  let lines = text.replace(/\r/g, '').replace(/[•▢□☐]/g, '\n').split(/\n|;/).map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean)
  const sv = text.match(/\b(?:serves|servings?|feeds|portions?|makes|yields?)\b\s*:?\s*(?:about\s*)?(\d{1,2})(?!\s*(?:g|ml|kcal)\b)/i) || text.match(/\b(\d{1,2})\s*(?:servings?|portions?|people)\b/i); if (sv) out.serves = Math.min(20, Math.max(1, +sv[1]))
  const take = (s) => {
    const r = readLine(s, extra); if (r.free !== undefined) { if (!r.water && r.free) out.free.push(r.free) } else if (r.unknown) { if (part === 'i' || /\d/.test(s) || s.split(' ').length < 6) out.unknown.push(r) }
    else { const o = out.items.find((x) => x.id === r.id); if (o) { o.g += r.g; o.sure &&= r.sure; o.line += ' + ' + r.line } else out.items.push(r) }
  }
  lines.forEach((l, i) => {
    const bare = l.replace(/^[#*_\s]+|[*_:\s]+$/g, '')
    if (/^(ingredients?|what you.?ll need|you.?ll need|you need|shopping list)\b.{0,25}$/i.test(bare) && !/\d\s*(g|ml)\b/.test(bare)) { part = 'i'; const x = bare.split(':')[1]; if (x?.trim()) l = x.trim(); else return }
    else if (/^(ingredients?)\s*:/i.test(l)) { part = 'i'; l = l.replace(/^[^:]*:\s*/, '') }
    else if (/^(method|instructions?|directions?|steps?|preparation|how to( make( it)?)?|to make)\b\s*:?$/i.test(bare)) { part = 'm'; return }
    else if (/^(method|instructions?|directions?|how to make it)\s*:/i.test(l)) { part = 'm'; l = l.replace(/^[^:]*:\s*/, '') }
    if (/^(notes?|nutrition|tips?|macros|calories)\b\s*:?$/i.test(bare)) { part = 'n'; return } if (part === 'n') return
    if (/^(serves|servings?|feeds|makes|yields?|prep( time)?|cook(ing)?( time)?|total( time)?|calories|kcal|protein|carbs|fat)\b/i.test(bare) && bare.length < 40 && !COOKS.test(bare.replace(/^cook(ing)?( time)?\b/i, ''))) { if (!/^cook\b/i.test(bare) || /\d+\s*(min|hour|hr)/i.test(bare) && bare.split(' ').length < 6) return }
    if (part === 'm') { how.push(l); return }
    const count = bare.split(' ').length, num = START.test(l) && !/^\d+[.)]\s/.test(l)
    if (!num && COOKS.test(l) && count > 2 && !(part === 'i' && count < 5)) { how.push(l); return } if (part !== 'i' && !num && count > 12 && !l.includes(',')) { how.push(l); return }
    if (!i && !num && part !== 'i' && lines.length > 1 && count <= 8 && !l.includes(',')) { const two = lines[1]; if (findFood(l, extra) === null || count > 1 || /^ingredients/i.test(two) || START.test(two)) { out.name = bare.replace(/\s*\(?\b(serves|feeds|for)\s+\d+.*$/i, ''); return } }
    if (/:$/.test(l) && count < 7) return   // "For the sauce:"
    // Several on one line: "300g rice, 2 onions and 1 pepper"
    const bits = l.replace(/\([^)]*\)/g, (x) => x.replace(/,/g, '\u0001')).replace(/(\d),(?=\d)/g, '$1.').split(/,\s*|\s+(?:and|&|plus)\s+(?=\d|[½¼¾])|\s\+\s/), got = []
    bits.forEach((b, j) => { b = b.replace(/\u0001/g, ',').replace(/^and\s+/i, '').trim(); if (!b) return; if (!j || START.test(b) || (!/\b(chopped|sliced|diced|minced|crushed|grated|peeled|drained|rinsed|cooked|melted|softened|beaten|halved|quartered|cubed|trimmed|shredded|to taste|to serve|or|cut|divided|optional|deseeded|boneless|skinless|finely|roughly|thinly|for)\b/i.test(b) && findFood(b, extra) !== null)) got.push(b); else got[got.length - 1] += ', ' + b })
    got.flatMap((b) => { const q = b.split(/\s+(?:and|&)\s+/i); return !/\d/.test(b) && q.length > 1 && q.every((x) => findFood(x, extra) !== null) && findFood(b, extra) !== '' ? q : [b] }).forEach(take)
  })
  out.how = how.map((x) => x.replace(/^(?:step\s*)?\d+[.):]\s*/i, '')).join('\n'); out.free = [...new Map(out.free.map((x) => [x.toLowerCase(), x])).values()]
  if (!out.serves) { out.guess = true; out.serves = Math.min(12, Math.max(1, Math.round(kcalIn(out.items.map((x) => [x.id, x.g])) / 650))) }
  return out
}
/* ---- the lighter version */
const OILS = ['oil', 'voil', 'palm', 'ses', 'cooil', 'ghee', 'but', 'marg']
const LEAN = { dcream: ['cremel', .8], scream: ['cremel', .8], creme: ['cremel', 1], socream: ['yog', 1], masc: ['softc', 1], coconf: ['coco', 1], cocor: ['coco', 1], mayof: ['mayo', 1], chedf: ['ched', .75], mozzf: ['mozz', .8], fetaf: ['feta', .8], softf: ['softc', 1], hallo: ['hallol', .8], gyog: ['yog', 1], wmilk: ['milk', 1], beef20: ['beef', 1], beef12: ['beef', 1], porkm: ['porkl', 1], thighs: ['thigh', 1], bacon: ['baconm', 1], saus: ['sausl', 1] }
const PROT = ['chick', 'thigh', 'cmince', 'turk', 'turks', 'beef', 'beefs', 'steak', 'stewb', 'goat', 'pork', 'porkl', 'salm', 'cod', 'tilap', 'tuna', 'prawn', 'tofu', 'quorn', 'sausl', 'lamb']
/** Same dish with less fat and sugar and more protein. kcal is the size of meal it has to fit. */
export function lighter(items, kcal) {
  const r = kcal / (kcalIn(items) || 1), notes = [], m = new Map(), put = (id, g) => m.set(id, (m.get(id) || 0) + g), nm = (id) => id === 'beef' ? '5% fat beef mince' : (foods[id][6] || foods[id][2]).replace(/^raw /, ''), fat = items.filter(([id]) => OILS.includes(id)).reduce((a, x) => a + x[1], 0), cap = 6 / Math.min(r, 1)
  for (const [id, g] of items) {
    if (OILS.includes(id) && fat > cap * 1.15) { put(id, g * cap / fat); notes.push(`Less ${nm(id).toLowerCase()}`) }
    else if (LEAN[id]) { put(LEAN[id][0], g * LEAN[id][1]); notes.push(`${nm(LEAN[id][0])} instead of ${nm(id).toLowerCase()}`) }
    else if (['sugar', 'honey', 'syrup'].includes(id) && g * Math.min(r, 1) > 8) { put(id, g / 2); notes.push(`Half the ${nm(id).toLowerCase()}`) }
    else put(id, g)
  }
  const now = [...m], k = kcalIn(now), pr = now.reduce((a, [id, g]) => a + foods[id][1] * g / 100, 0), p = now.filter(([id]) => PROT.includes(id)).sort((a, b) => b[1] - a[1])[0]
  if (p && pr / k < .08) { m.set(p[0], p[1] * 1.35); notes.push(`More ${nm(p[0]).replace(/^cooked /, '').toLowerCase()}`) }
  return { items: [...m], notes: notes.map((x) => x[0].toUpperCase() + x.slice(1)) }
}
