export const foods = {
oats: [370, 13, 'Porridge oats', 1, 'Cupboard', 5], yog: [73, 10, 'Greek yogurt, 2% fat', 1, 'Fridge', 5], berry: [50, 0.7, 'Mixed berries, frozen', 1, 'Fruit and veg', 5], honey: [304, 0, 'Honey', 1, 'Cupboard', 1],
chick: [165, 31, 'Chicken breast', 1.35, 'Meat and fish', 5, 'cooked chicken breast'], rice: [130, 2.7, 'White rice, dry', 0.36, 'Cupboard', 5, 'cooked rice'], pep: [31, 1, 'Peppers', 1, 'Fruit and veg', 5], oil: [884, 0, 'Olive oil', 1, 'Cupboard', 1],
turk: [125, 21, 'Turkey mince, lean', 1, 'Meat and fish', 5, 'raw turkey mince'], bean: [100, 7, 'Kidney beans, drained', 1, 'Cupboard', 5], tom: [20, 1, 'Chopped tomatoes', 1, 'Cupboard', 5], swp: [86, 1.6, 'Sweet potatoes', 1.1, 'Fruit and veg', 5],
apple: [52, 0.3, 'Apples', 1, 'Fruit and veg', 150, 'apple'], pb: [600, 25, 'Peanut butter', 1, 'Cupboard', 1], hum: [240, 7, 'Hummus', 1, 'Fridge', 5], car: [41, 1, 'Carrots', 1, 'Fruit and veg', 5],
egg: [143, 12.6, 'Eggs', 1, 'Fridge', 60, 'egg'], bread: [240, 11, 'Wholemeal bread', 1, 'Cupboard', 40, 'slice wholemeal bread'], spin: [23, 2.9, 'Spinach', 1, 'Fruit and veg', 5], but: [717, 1, 'Butter', 1, 'Fridge', 1],
pasta: [150, 5.5, 'Pasta, dry', 0.45, 'Cupboard', 5, 'cooked pasta'], tuna: [116, 26, 'Tuna in spring water, drained', 1, 'Cupboard', 5], corn: [86, 3, 'Sweetcorn', 1, 'Cupboard', 5], mayo: [270, 1, 'Light mayonnaise', 1, 'Fridge', 1],
salm: [208, 20, 'Salmon fillets', 1, 'Meat and fish', 5, 'raw salmon'], pot: [77, 2, 'Potatoes', 1.1, 'Fruit and veg', 5], grn: [31, 1.8, 'Green beans', 1, 'Fruit and veg', 5], ban: [89, 1.1, 'Bananas', 1, 'Fruit and veg', 120, 'banana'], alm: [580, 21, 'Almonds', 1, 'Cupboard', 1],
cod: [80, 18, 'Cod fillets', 1, 'Meat and fish', 5, 'raw cod'], milk: [47, 3.5, 'Semi-skimmed milk', 1, 'Fridge', 5], pump: [565, 25, 'Pumpkin seeds', 1, 'Cupboard', 1], orange: [47, 0.9, 'Oranges', 1, 'Fruit and veg', 150, 'orange'], waln: [670, 15, 'Walnuts', 1, 'Cupboard', 1],
lent: [340, 24, 'Red lentils, dry', 1, 'Cupboard', 5], choc: [580, 8, 'Dark chocolate', 1, 'Cupboard', 1], beef: [125, 21, 'Beef mince, 5% fat', 1, 'Meat and fish', 5, 'raw beef mince']
};
export const menus = [[
['Breakfast', 'Overnight oats and berries', [['oats', 60], ['yog', 170], ['berry', 100], ['honey', 10]], 'Stir everything together with a splash of milk or water. Chill overnight.'],
['Snack 1', 'Apple and peanut butter', [['apple', 150], ['pb', 20]], 'Slice and dip.'],
['Lunch', 'Chicken rice bowl', [['chick', 150], ['rice', 200], ['pep', 100], ['oil', 10]], 'Roast the chicken and peppers in the oil at 200C for about 22 minutes, until the chicken is cooked through. Serve over rice.'],
['Snack 2', 'Carrots and hummus', [['car', 100], ['hum', 40]], 'Cut into sticks and dip.'],
['Dinner', 'Turkey chilli, sweet potato', [['turk', 150], ['bean', 100], ['tom', 200], ['swp', 250], ['oil', 5]], 'Brown the mince in the oil, add beans, tomatoes and chilli powder, simmer for 25 minutes. Bake the sweet potato.']
], [
['Breakfast', 'Eggs and spinach on toast', [['egg', 120], ['bread', 80], ['spin', 60], ['but', 10]], 'Wilt the spinach in the butter, scramble in the eggs and pile onto toast.'],
['Snack 1', 'Banana and almonds', [['ban', 120], ['alm', 20]], 'Nothing to make.'],
['Lunch', 'Chicken pasta salad', [['pasta', 220], ['chick', 110], ['corn', 60], ['mayo', 20]], 'Bake the chicken at 200C for about 22 minutes, until cooked through. Boil and cool the pasta, then mix it all together.'],
['Snack 2', 'Yogurt and berries', [['yog', 150], ['berry', 60]], 'Spoon the berries over the yogurt.'],
['Dinner', 'Cod, potatoes and greens', [['cod', 170], ['pot', 320], ['grn', 120], ['oil', 10]], 'Roast the potatoes in the oil for 35 minutes at 200C. Add the cod for the last 14, until it flakes easily, and steam the beans.']
], [
['Breakfast', 'Banana porridge with pumpkin seeds', [['oats', 50], ['milk', 200], ['ban', 120], ['pump', 15]], 'Heat the oats and milk until thick and creamy. Top with the banana and seeds.'],
['Snack 1', 'Orange and walnuts', [['orange', 150], ['waln', 15]], 'Nothing to make.'],
['Lunch', 'Lentil, tomato and spinach soup', [['lent', 60], ['tom', 200], ['spin', 80], ['bread', 80], ['oil', 5]], 'Simmer the lentils and tomatoes in the oil and 400 ml of water for 25 minutes, until soft. Stir in the spinach and serve with the bread. Add ginger if you like it.'],
['Snack 2', 'Yogurt and dark chocolate', [['yog', 150], ['choc', 15]], 'Grate the chocolate over the yogurt.'],
['Dinner', 'Beef and bean chilli with rice', [['beef', 90], ['bean', 100], ['pep', 80], ['tom', 200], ['rice', 150]], 'Brown the mince, then add the beans, peppers, tomatoes and chilli powder. Simmer for 25 minutes until cooked through and serve over rice.']
]];
export function label(id, g) { const f = foods[id]; if (f[5] >= 40) { const n = Math.round(g / f[5]); return [f[6][0].toUpperCase() + f[6].slice(1) + (n > 1 && id !== 'bread' ? 's' : ''), String(n)]; } const n = f[6] || f[2]; return [n[0].toUpperCase() + n.slice(1), g + ' g']; }
// Sizes one dish to match the meal it replaces, so the rest of the day keeps its balance.
export function sized(items, kcal) {
const all = (L) => L.reduce((a, [id, g]) => a + foods[id][0] * g / 100, 0), r = kcal / (all(items) || 1), out = items.map(([id, g]) => foods[id][5] >= 40 ? [id, Math.max(1, Math.round(g * r / foods[id][5])) * foods[id][5]] : [id, g]);
const fixed = all(out.filter(([id]) => foods[id][5] >= 40)), k = Math.max(0.25, (kcal - fixed) / (all(out.filter(([id]) => foods[id][5] < 40)) || 1));
return out.map(([id, g]) => foods[id][5] >= 40 ? [id, g] : [id, g * k]); }
export const kcalIn = (items) => items.reduce((a, [id, g]) => a + foods[id][0] * g / 100, 0);
export function portion(menu, goal) {
let fixed = 0, weigh = 0;
const rough = goal / menu.reduce((a, m) => a + m[2].reduce((b, [id, g]) => b + foods[id][0] * g / 100, 0), 0);
const each = (id, g) => Math.max(1, Math.round(g * rough / foods[id][5])) * foods[id][5];
menu.forEach((m) => m[2].forEach(([id, g]) => { const f = foods[id]; if (f[5] >= 40) fixed += f[0] * each(id, g) / 100; else weigh += f[0] * g / 100; }));
const k = Math.max(0.25, (goal - fixed) / weigh);
return menu.map((m) => { const items = m[2].map(([id, g]) => { const f = foods[id]; return [id, f[5] >= 40 ? each(id, g) : Math.max(f[5], Math.round(g * k / f[5]) * f[5])]; });
const sum = (c) => Math.round(items.reduce((a, [id, g]) => a + foods[id][c] * g / 100, 0));
return { slot: m[0], name: m[1], how: m[3], items, kcal: sum(0), protein: sum(1) }; });
}
