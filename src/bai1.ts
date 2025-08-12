class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo(): void {
        console.log(`Tên: ${this.name}, Công ty: ${this.company}, Điện thoại: ${this.phone}`);
    }
}
class Manager extends Employee {
    teamSize: number;
    constructor(name: string, company: string, phone: string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo(): void {
        super.printInfo();
        console.log(`số lượng thành viên: ${this.teamSize}`);
    }
}

const mng = new Manager("Nguyễn Văn A", "Công ty ABC", "0123456789", 10);
mng.printInfo();