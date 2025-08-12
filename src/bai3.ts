abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise(): void;

    printName(): void {
        console.log(`Tên động vật: ${this.name}`);
    }
}

class Cat extends Animal {
    makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    makeNoise(): void {
        console.log("gâu gâu");
    }
}

const cat = new Cat("Miu Miu");
const dog = new Dog("Cậu Vàng");

cat.printName();
cat.makeNoise();

dog.printName();
dog.makeNoise();
