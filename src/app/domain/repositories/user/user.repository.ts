import { Observable } from "rxjs";
import { UserEntity } from "../../entities/user/user.entity";

export abstract class UserRepository {
    abstract getMe(): Observable<UserEntity>;

}