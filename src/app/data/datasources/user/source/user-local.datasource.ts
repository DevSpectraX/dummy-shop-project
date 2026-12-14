import { Observable } from 'rxjs';
import { UserDbo } from '../local/dbo/user.dbo';

export abstract class UserLocalDataSource {
  abstract getMe(): Observable<UserDbo | null>;
}
