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
        } else {
            console.log("Tài khoản đã bị khóa");
        }
    }
}

class AdminAcc extends Account {
    banUser(user: UserAcc): void {
        user.status = "banned";
        console.log(`Người dùng ${user.userName} đã bị khóa`);
    }
}

const user1 = new UserAcc("1", "nguyenvana", "123456", "user", "active");
const admin1 = new AdminAcc("99", "admin", "adminpass", "admin");

user1.login("123456");
admin1.banUser(user1);
user1.login("123456");
