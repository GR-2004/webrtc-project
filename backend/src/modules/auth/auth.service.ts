import { prisma } from "../../config/prisma";
import { LoginUserDto, RegisterUserDto } from "./auth.type";
import bcrypt from "bcrypt";

const register = async (userData: RegisterUserDto) => {
    const { first_name, last_name, username, email, password } = userData;
    const isUsernameOrEmailExist = await prisma.user.findFirst({
        where: {
            OR: [
                { username },
                { email }
            ]
        }
    });
    if(isUsernameOrEmailExist) {
        throw new Error('Username or email already exists');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            first_name,
            last_name,
            username,
            email,
            password_hash: passwordHash
        }
    })
    return user;
}

const login = async (userData: LoginUserDto) => {
    const { username, password } = userData;
    const user = await prisma.user.findUnique({
        where: {
            username
        }
    })
    if(!user) {
        throw new Error('User not found');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if(!isPasswordValid) {
        throw new Error('Incorrect password');
    }
    return user;
}

export default { 
    register, 
    login 
};