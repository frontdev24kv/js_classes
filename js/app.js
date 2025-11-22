// Реалізуй клас, що описує коло. У класі повинні бути такі компоненти:

// поле, що зберігає радіус кола;
// get-властивість, яке повертає радіус кола;
// set-властивість, що встановлює радіус кола;
// get-властивість, яке повертає діаметр кола;
// метод, що обчислює площу кола;
// метод, що обчислює довжину кола.
// Продемонструй роботу властивостей і методів.

class Circle {
  constructor(radius) {
    this.radius = radius;
  }

  get radius() {
    return this._radius;
  }

  set radius(value) {
    this._radius =
      value > 0 ? value : new Error('Radius must be greater than 0');
  }

  get diametr() {
    return this._radius * 2;
  }

  getArea() {
    return Math.round(Math.PI * Math.pow(this._radius, 2));
  }

  calculateLength() {
    return Math.PI * this._radius * 2;
  }
}

// const myCircle = new Circle(5);

// 2) Реалізуй клас, що описує канцелярський маркер. У класі повинні бути такі компоненти:

// поле, яке зберігає колір маркера;
// поле, яке зберігає кількість чорнил у маркері (у відсотках);

// метод для вводу (приймає рядок і виводить текст відповідним кольором; текст виводиться доти, доки в маркері є чорнило; один не пробільний символ — це 0,5 % чорнил у маркері).

// Реалізуй клас, що описує маркер, який можна перезаправляти. Успадкуй цей клас від простого маркера й додай метод для заправки.

// Продемонструй роботу написаних методів.

class Marker {
  constructor(color, inkAmount = 10) {
    this.color = color;
    this.inkAmount = inkAmount;
  }

  createOutputField() {
    const outputField = document.createElement('p');
    const mainSection = document.querySelector('.main');
    mainSection.append(outputField);
    outputField.style.color = this.color;
    return outputField;
  }
  typeText(text) {
    const field = this.createOutputField();
    let typed = '';
    for (let char of text) {
      if (char !== ' ') {
        if (this.inkAmount <= 0) {
          alert('Out of ink');
          break;
        }
        this.inkAmount -= 0.5;
      }
      typed += char;
    }
    field.textContent = typed;
  }
}

const marker1 = new Marker('red');
const marker2 = new Marker('green');
marker1.typeText('hello, world');
// marker1.typeText('hello, world');
marker2.typeText('type something and add it to page');
console.log(marker2.inkAmount);
