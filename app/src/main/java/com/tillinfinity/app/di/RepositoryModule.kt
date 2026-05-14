package com.tillinfinity.app.di

import com.tillinfinity.app.data.repository.MockUserRepository
import com.tillinfinity.app.domain.repository.UserRepository
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object RepositoryModule {
    
    @Provides
    @Singleton
    fun provideUserRepository(): UserRepository = MockUserRepository()
}
