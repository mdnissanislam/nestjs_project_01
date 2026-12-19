import { Injectable, Query } from '@nestjs/common';

@Injectable()
export class UserService {
    getUserByName(@Query('name') name: string): any {

        const users = [
            // add city
            { id: 1, name: 'John Doe', email: 'john.doe@example.com', city: 'New York' },
            { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', city: 'Los Angeles' },
            { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com', city: 'Chicago' },
            { id: 4, name: 'Faisul', email: 'faisul@example.com', city: 'Houston' },
            { id: 5, name: 'Bob', email: 'bob.brown@example.com', city: 'Phoenix' }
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
    getUserByCity(@Query('city') city: string): any {

        const users = [
            // add city
            { id: 1, name: 'John Doe', email: 'john.doe@example.com', city: 'New York' },
            { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', city: 'Los Angeles' },
            { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com', city: 'Chicago' },
            { id: 4, name: 'Faisul', email: 'faisul@example.com', city: 'Houston' },
            { id: 5, name: 'Bob', email: 'bob.brown@example.com', city: 'Phoenix' }
        ];

        // filter user by city
        if (city) {
            const user = users.find(user => user.city.toLocaleLowerCase() === city.toLocaleLowerCase());
            // return JSON.stringify(user);
            return user;
        }
        // return JSON.stringify(users);
        return users;
        // return users;
    }

}
