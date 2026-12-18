import { Controller, Get, Query, Param } from '@nestjs/common';
import { UserService } from './user.service.js';

@Controller('user')
// @Controller('Enter url')

export class UserController {
    constructor(private readonly userService: UserService) {}
    // By name
    @Get()
    // getUser(@Query('name') name: string): any {

    //     const users = [
    //         { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    //         { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
    //         { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com' },
    //         { id: 4, name: 'Faisul', email: 'faisul@example.com' },
    //         { id: 5, name: 'Bob', email: 'bob.brown@example.com' }
    //     ];

    //     // filter user by name
    //     if (name) {
    //         const user = users.find(user => user.name.toLocaleLowerCase() === name.toLocaleLowerCase());
    //         // return JSON.stringify(user);
    //         return user;
    //     }
    //     // return JSON.stringify(users);
    //     return users;
    //     // return users;
    // }
    getUserName(@Query('name') name: string): string {
        return this.userService.getUserByName(name);
    }

    // By id
    @Get(':id')
    getUserId(@Param('id') id: string): string {

        const users = [
            { id: "1", name: 'John Doe', email: 'john.doe@example.com' },
            { id: "2", name: 'Jane Smith', email: 'jane.smith@example.com' },
            { id: "3", name: 'Alice Johnson', email: 'alice.johnson@example.com' },
            { id: "4", name: 'Faisul', email: 'faisul@example.com' }
        ];

        // filter user by id
        if (id) {
            const user = users.find(user => user.id === id);
            return JSON.stringify(user);
        }
        return JSON.stringify(users);
        // return users;
    }

    // By email
    @Get()
    getUserEmail(@Query('email') email: string): string {

        const users = [
            { id: "1", name: 'John Doe', email: 'john.doe@example.com' },
            { id: "2", name: 'Jane Smith', email: 'jane.smith@example.com' },
            { id: "3", name: 'Alice Johnson', email: 'alice.johnson@example.com' },
            { id: "4", name: 'Faisul', email: 'faisul@example.com' }
        ];

        // filter user by email
        if (email) {
            const user = users.find(user => user.email.toLocaleLowerCase() === email.toLocaleLowerCase());
            return JSON.stringify(user);
        }
        return JSON.stringify(users);
    }

}
