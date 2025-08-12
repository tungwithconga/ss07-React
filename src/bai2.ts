class Vehicle {
    protected name : string;
    protected speed : number;
    protected id : number;
    slowDown(amount: number): void {
        this.speed -= amount;
        if (this.speed < 0) this.speed = 0;
        console.log(`Giảm tốc ${amount} km/h → Tốc độ hiện tại: ${this.speed} km/h`);
    }
    speedUp(amount: number): void {
        this.speed += amount;
        console.log(`Tăng tốc thêm ${amount} km/h → Tốc độ hiện tại: ${this.speed} km/h`);
    }
    showSpeed(): void {
        console.log(`Tốc độ hiện tại: ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    private gear: number;
    constructor(name: string, id: number) {
        super();
        this.name = name;
        this.id = id;
        this.speed = 0;
        this.gear = 1; 
    }
    changeGear(newGear: number): void {
        if (newGear < 1 || newGear > 10) {
            console.log("Số bánh răng không hợp lệ. Vui lòng chọn từ 1 đến 10.");
        } else {
            this.gear = newGear;
            console.log(`Đã chuyển sang bánh răng số ${this.gear}`);
        }
    }
    showSpeed(): void {
        console.log(`Tốc độ của xe đạp ${this.name} (ID: ${this.id}) là ${this.speed} km/h với bánh răng số ${this.gear}`);
    }
}