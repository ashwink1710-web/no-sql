export class UserService {
    private users: any[] = []; // This will hold user data temporarily

    registerUser(name: string, email: string, password: string) {
        const newUser = { id: this.users.length + 1, name, email, password };
        this.users.push(newUser);
        return newUser;
    }

    findUserById(id: number) {
        return this.users.find(user => user.id === id);
    }

    updateUserDetails(id: number, updatedData: Partial<{ name: string; email: string; password: string }>) {
        const user = this.findUserById(id);
        if (user) {
            Object.assign(user, updatedData);
            return user;
        }
        return null;
    }

    removeUser(id: number) {
        const index = this.users.findIndex(user => user.id === id);
        if (index !== -1) {
            return this.users.splice(index, 1)[0];
        }
        return null;
    }
}