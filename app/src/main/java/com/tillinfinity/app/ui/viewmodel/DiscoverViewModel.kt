package com.tillinfinity.app.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.tillinfinity.app.domain.model.User
import com.tillinfinity.app.domain.repository.UserRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

data class DiscoverState(
    val profileStack: List<User> = emptyList(),
    val currentIndex: Int = 0,
    val isLoading: Boolean = false,
    val error: String? = null
)

@HiltViewModel
class DiscoverViewModel @Inject constructor(
    private val userRepository: UserRepository
) : ViewModel() {
    
    private val _state = MutableStateFlow(DiscoverState())
    val state: StateFlow<DiscoverState> = _state.asStateFlow()

    init {
        loadProfiles()
    }

    private fun loadProfiles() {
        viewModelScope.launch {
            _state.value = _state.value.copy(isLoading = true)
            try {
                val profiles = userRepository.getAllUsers().take(50)
                _state.value = _state.value.copy(
                    profileStack = profiles,
                    isLoading = false,
                    error = null
                )
            } catch (e: Exception) {
                _state.value = _state.value.copy(
                    isLoading = false,
                    error = e.message
                )
            }
        }
    }

    fun onSwipeRight() {
        val current = _state.value.profileStack.getOrNull(_state.value.currentIndex)
        if (current != null) {
            viewModelScope.launch {
                userRepository.createLike(current.id)
            }
        }
        advanceToNextProfile()
    }

    fun onSwipeLeft() {
        advanceToNextProfile()
    }

    private fun advanceToNextProfile() {
        val newIndex = _state.value.currentIndex + 1
        _state.value = _state.value.copy(currentIndex = newIndex)
    }

    fun getCurrentProfile(): User? {
        return _state.value.profileStack.getOrNull(_state.value.currentIndex)
    }

    fun hasMoreProfiles(): Boolean {
        return _state.value.currentIndex < _state.value.profileStack.size - 1
    }
}
