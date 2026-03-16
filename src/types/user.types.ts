export type Role = 'Admin' | 'Agent' | 'Customer';

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
    avatar?: string;
}
