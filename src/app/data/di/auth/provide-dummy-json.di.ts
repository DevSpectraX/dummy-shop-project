import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { LocalStoragePort } from '../../../core/ports/localStorage.port';
import { LocalStoragePortImp } from '../../../core/ports/localStorage.port.imp';
import { AuthRepository } from '../../../domain/repositories/auth/auth.repository';
import { SessionRepository } from '../../../domain/repositories/auth/session.repositoriy';
import { LoginUseCase } from '../../../domain/usecases/auth/login.usecase';
import { SaveSessionUseCase } from '../../../domain/usecases/auth/save-session.usecase';
import { SessionLocalDataSourceImp } from '../../datasources/auth/local/session-local.datasource.imp';
import { AuthRemoteDataSourceImp } from '../../datasources/auth/remote/auth-remote.datasource.imp';
import { AuthRemoteDataSource } from '../../datasources/auth/source/auth-remote.datasource';
import { SessionLocalDataSource } from '../../datasources/auth/source/session-local.datasource';
import { AuthRepositoryImp } from '../../repositories/auth/auth.repository.imp';
import { UserDtoToEntity } from '../../repositories/auth/mappers/auth-dto-to-entity.mapper';
import { SessionRepositoryImp } from '../../repositories/auth/session.repository.imp';

export function provideDummyjsonDi(): EnvironmentProviders {
  return makeEnvironmentProviders([
    LoginUseCase,
    UserDtoToEntity,
    SaveSessionUseCase,

    { provide: AuthRemoteDataSource, useClass: AuthRemoteDataSourceImp },
    { provide: AuthRepository, useClass: AuthRepositoryImp },
    { provide: LocalStoragePort, useClass: LocalStoragePortImp },
    { provide: SessionRepository, useClass: SessionRepositoryImp },
    { provide: SessionLocalDataSource, useClass: SessionLocalDataSourceImp },
  ]);
}
