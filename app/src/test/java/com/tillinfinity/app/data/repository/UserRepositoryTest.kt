package com.tillinfinity.app.data.repository

import com.tillinfinity.app.data.local.dao.UserDao
import com.tillinfinity.app.data.local.entity.UserEntity
import com.tillinfinity.app.domain.model.User
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.runBlocking
import org.junit.Before
import org.junit.Test
import org.mockito.Mock
import org.mockito.Mockito.`when`
import org.mockito.MockitoAnnotations

class UserRepositoryTest {

    @Mock
    lateinit var userDao: UserDao

    private lateinit var userRepository: UserRepository

    @Before
    fun setup() {
        MockitoAnnotations.openMocks(this)
        userRepository = UserRepositoryImpl(userDao)
    }

    @Test
    fun testRegisterUser() = runBlocking {
        // Arrange
        val user = User(
            name = "Test User",
            age = 25,
            gender = "Male",
            city = "Salt Lake City",
            country = "USA",
            email = "test@example.com"
        )
        `when`(userDao.insert(org.mockito.ArgumentMatchers.any())).thenReturn(1L)

        // Act
        val result = userRepository.registerUser(user)

        // Assert
        assert(result == 1L)
    }

    @Test
    fun testLoginUser() = runBlocking {
        // Arrange
        val userEntity = UserEntity(
            id = 1,
            name = "Test User",
            age = 25,
            gender = "Male",
            city = "Salt Lake City",
            country = "USA",
            email = "test@example.com",
            password = "123456"
        )
        `when`(userDao.getUserByEmail("test@example.com")).thenReturn(userEntity)

        // Act
        val result = userRepository.loginUser("test@example.com", "123456")

        // Assert
        assert(result != null)
        assert(result?.email == "test@example.com")
    }
}

