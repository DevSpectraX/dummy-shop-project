import { Observable } from 'rxjs';
import { AuthDto } from '../remote/dto/auth.dto';

export abstract class AuthRemoteDataSource {
  abstract login(username: string, password: string): Observable<AuthDto>;
}
