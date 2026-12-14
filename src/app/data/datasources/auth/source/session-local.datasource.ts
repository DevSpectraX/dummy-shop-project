import { Observable } from 'rxjs';
import { AuthDbo } from '../local/dbo/auth.dbo';

export abstract class SessionLocalDataSource {
  abstract get(): Observable<AuthDbo | null>;
  abstract save(session: AuthDbo): Observable<void>;
  abstract clear(): Observable<void>;
}
