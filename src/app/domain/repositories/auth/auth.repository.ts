import { Observable } from 'rxjs';
import { AuthEntity } from '../../entities/auth/auth.entity';

export abstract class AuthRepository {
  abstract login(username: string, password: string): Observable<AuthEntity>;
  abstract get(): Observable<AuthEntity | null>;
  abstract save(session: AuthEntity): Observable<void>;
  abstract clear(): Observable<void>;
}
