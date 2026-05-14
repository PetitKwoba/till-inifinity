package com.tillinfinity.app.ui.viewmodel

import com.tillinfinity.app.domain.model.User
import com.tillinfinity.app.domain.repository.UserRepository
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.test.resetMain
import kotlinx.coroutines.test.setMain
import org.junit.After
import org.junit.Before
import org.junit.Test
import org.mockito.Mock
import org.mockito.Mockito.`when`
import org.mockito.MockitoAnnotations

class AuthViewModelTest {

    @Mock
    lateinit var userRepository: UserRepository

    private lateinit var authViewModel: AuthViewModel

    @Before
    fun setup() {
        MockitoAnnotations.openMocks(this)
        Dispatchers.setMain(Dispatchers.Unconfined)
        authViewModel = AuthViewModel(userRepository)
    }

    @After
    fun tearDown() {
        Dispatchers.resetMain()
    }

    @Test
    fun testLoginSuccess() {
        // Arrange
        val user = User(
            id = 1,
            name = "Test User",
            age = 25,
            gender = "Male",
            city = "Salt Lake City",
            country = "USA",
            email = "test@example.com"
        )
        runBlocking {
            `when`(userRepository.loginUser("test@example.com", "123456")).thenReturn(user)
        }

        // Act
        authViewModel.login("test@example.com", "123456")

        // Assert
        assert(authViewModel.isLoggedIn.value)
        assert(authViewModel.currentUser.value?.email == "test@example.com")
    }

    @Test
    fun testLogout() {
        // Arrange
        authViewModel.logout()

        // Assert
        assert(!authViewModel.isLoggedIn.value)
        assert(authViewModel.currentUser.value == null)
    }
}

