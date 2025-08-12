class Account {
    public id: string;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: string, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }

    login(password: string): void {}

    logout(): void {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
    }
}

class UserAcc extends Account {
    public status: "active" | "banned";

    constructor(id: string, userName: string, password: string, role: string, status: "active" | "banned") {
        super(id, userName, password, role);
        this.status = status;
    }

    login(password: string): void {
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        } else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}

const user1 = new UserAcc("1", "nguyenvana", "123456", "user", "active");
const user2 = new UserAcc("2", "tranthib", "654321", "user", "banned");

user1.login("123456");
user1.logout();

user2.login("654321");
user2.logout();
