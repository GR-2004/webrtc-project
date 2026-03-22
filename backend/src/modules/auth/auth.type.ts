
interface RegisterUserDto {
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    password: string;
}

interface LoginUserDto {
    username: string;
    password: string;
}

export { 
    RegisterUserDto, 
    LoginUserDto 
};