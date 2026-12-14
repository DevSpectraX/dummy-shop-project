import { Observable } from 'rxjs';
import { AuthEntity } from '../../entities/auth/auth.entity';

export abstract class SessionRepository {
  abstract get(): Observable<AuthEntity | null>;
  abstract save(session: AuthEntity): Observable<void>;
  abstract clear(): Observable<void>;
}
