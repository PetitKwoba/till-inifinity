package com.tillinfinity.app.data.repository

import com.tillinfinity.app.domain.model.User
import com.tillinfinity.app.domain.repository.UserRepository

class MockUserRepository : UserRepository {
    
    private val mockUsers = listOf(
        User(id = "1", name = "Sarah", age = 26, city = "Provo", state = "UT", avatar = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80", verified = true, compatibility = 94),
        User(id = "2", name = "Michael", age = 29, city = "Salt Lake City", state = "UT", avatar = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80", verified = true, compatibility = 91),
        User(id = "3", name = "Rachel", age = 27, city = "Draper", state = "UT", avatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80", verified = false, compatibility = 88),
        User(id = "4", name = "David", age = 30, city = "Lehi", state = "UT", avatar = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80", verified = true, compatibility = 85),
        User(id = "5", name = "Emma", age = 25, city = "Orem", state = "UT", avatar = "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80", verified = true, compatibility = 92),
        User(id = "6", name = "Joshua", age = 28, city = "Provo", state = "UT", avatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80", verified = false, compatibility = 87),
        User(id = "7", name = "Jessica", age = 26, city = "Salt Lake City", state = "UT", avatar = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80", verified = true, compatibility = 90),
        User(id = "8", name = "James", age = 31, city = "Draper", state = "UT", avatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80", verified = true, compatibility = 89),
    )

    override suspend fun getAllUsers(): List<User> = mockUsers

    override suspend fun getUser(id: String): User? = mockUsers.find { it.id == id }

    override suspend fun createLike(userId: String) {
        // Mock implementation - in real app, would save to database/API
    }
}
