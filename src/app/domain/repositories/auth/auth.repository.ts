import { Observable } from 'rxjs';
import { AuthEntity } from '../../entities/auth/auth.entity';

export abstract class AuthRepository {
  abstract login(username: string, password: string): Observable<AuthEntity>;
}
