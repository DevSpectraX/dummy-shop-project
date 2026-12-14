import { Observable } from 'rxjs';
import { UserDto } from '../remote/dto/user.dto';

export abstract class UserRemoteDataSource {
  abstract getMe(): Observable<UserDto>;
}
