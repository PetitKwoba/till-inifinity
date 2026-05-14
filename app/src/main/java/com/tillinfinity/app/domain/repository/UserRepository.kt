package com.tillinfinity.app.domain.repository

import com.tillinfinity.app.domain.model.User

interface UserRepository {
    suspend fun getAllUsers(): List<User>
    suspend fun getUser(id: String): User?
    suspend fun createLike(userId: String)
}
