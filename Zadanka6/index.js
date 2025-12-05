function Character(name, health) {
    this.name = name;
    this.health = health;
}

Character.prototype.introduce = function () {
    console.log(`Jestem ${this.name}, mam ${this.health} HP`);
};

function Warrior(name, health, weapon) {
    Character.call(this, name, health);
    this.weapon = weapon;
}

Warrior.prototype = Object.create(Character.prototype);
Warrior.prototype.constructor = Warrior;

Warrior.prototype.attack = function () {
    console.log(`${this.name} atakuje używając ${this.weapon}!`);
};

function Mage(name, health, spell) {
    Character.call(this, name, health);
    this.spell = spell;
}

Mage.prototype = Object.create(Character.prototype);
Mage.prototype.constructor = Mage;

Mage.prototype.castSpell = function () {
    console.log(`${this.name} rzuca czar: ${this.spell}!`);
};

function Paladin(name, health, weapon, spell) {
    Warrior.call(this, name, health, weapon);
    Mage.call(this, name, health, spell);
}

Paladin.prototype = Object.create(Character.prototype);
Paladin.prototype.constructor = Paladin;

Paladin.prototype.attack = Warrior.prototype.attack;
Paladin.prototype.castSpell = Mage.prototype.castSpell;

function healCharacter(character, amount) {
    character.health += amount;
    console.log(`${character.name} został uzdrowiony o ${amount} HP. Aktualne HP: ${character.health}`);
    Character.prototype.introduce.call(character);
}

function battleSimulation(char1, char2) {
    while (char1.health > 0 && char2.health > 0) {
        if (char1.attack) char1.attack(); else if (char1.castSpell) char1.castSpell();
        char2.health -= 20;
        console.log(`${char2.name} traci 20 HP → ${char2.health} HP`);
        if (char2.health <= 0) break;
        if (char2.attack) char2.attack(); else if (char2.castSpell) char2.castSpell();
        char1.health -= 20;
        console.log(`${char1.name} traci 20 HP → ${char1.health} HP`);
    }
    if (char1.health > 0) console.log(`Zwycięża ${char}
    1.name}!`);
    else console.log(`Zwycięża ${char2.name}!`);
}

const bohater = new Character("Zbigniew", 80);
const wojownik = new Warrior("ZolwieNinja", 100, "miecz");
const mag = new Mage("Merlin", 70, "Ognista Kula");
const paladyn = new Paladin("Uther", 120, "buława", "Święty Błysk");

healCharacter(wojownik, 30);
healCharacter(mag, 20);

battleSimulation(paladyn, wojownik);
