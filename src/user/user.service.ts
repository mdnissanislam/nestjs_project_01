import { Injectable, Query } from '@nestjs/common';

@Injectable()
export class UserService {
    getUserByName(@Query('name') name: string): any {

        const users = [
            { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
            { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
            { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com' },
            { id: 4, name: 'Faisul', email: 'faisul@example.com' },
            { id: 5, name: 'Bob', email: 'bob.brown@example.com' }
        ];

        // filter user by name
        if (name) {
            const user = users.find(user => user.name.toLocaleLowerCase() === name.toLocaleLowerCase());
            // return JSON.stringify(user);
            return user;
        }
        // return JSON.stringify(users);
        return users;
        // return users;
    }
}
