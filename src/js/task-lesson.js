const transport = {
  price: 20,
  openDoor() {
    console.log("Open");
  },
};
const bus = Object.create(transport);
bus.driver = true;
console.log(bus.price);
bus.openDoor();
for (const key in bus) {
  if (bus.hasOwnProperty(key)) {
    console.log(key);
  }
}

// const Book = function (title, year, author) {
//   this.title = title;
//   this.year = year;
//   this.author = author;
// };

// const book1 = new Book("sdfsdf", 2000, "Dkjf Hkdljf");

// Класи

class Characters {
  static charactersCount = 0;
  #maxHealth = 500;
  constructor({ name, level, health }) {
    this.name = name;
    this.level = level;
    this.health = health;
    Characters.charactersCount++;
  }

  #logInfo(sms) {
    console.log(`LOG: ${sms}`);
  }
  get healthValue() {
    return this.health;
  }

  set healthValue(value) {
    if (value < 0) {
      this.health = 0;
    } else if (value > this.#maxHealth) {
      this.health = this.#maxHealth;
    } else {
      this.health = value;
    }
  }

  takeDamage(amout) {
    this.healthValue = this.health - amout;
    this.#logInfo(`${this.name} отримав урон у ${amout}`);
  }
  heal(amout) {
    this.healthValue = this.health + amout;
    this.#logInfo(`${this.name} лікується`);
  }

  static getCharactersCount() {
    return `Кількість персонажів: ${Characters.charactersCount}`;
  }
}
class Warrior extends Characters {
  attack(target) {
    target.takeDamage(30);
  }
}

class Mag extends Characters {
  constructor({ name, level, health, mana }) {
    super({ name, level, health });
    this.mana = mana;
  }
  attack(target) {
    if (this.mana >= 10) {
      target.takeDamage(100);
      this.mana -= 10;
    } else {
      console.log(`LOG: ${this.name} не вистачає мани`);
    }
  }
}

const hanst = new Mag({ name: "Hanst", health: 200, level: 1, mana: 13 });
hanst.takeDamage(201);
hanst.heal(1000);
const xessy = new Warrior({ name: "Xessy", health: 180, level: 1 });
console.log(hanst);

xessy.attack(hanst);
console.log(hanst);

hanst.attack(xessy);
console.log(xessy);
console.log(hanst);

hanst.attack(xessy);
console.log(Characters.getCharactersCount());
