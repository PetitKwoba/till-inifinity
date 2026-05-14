package com.tillinfinity.app.domain.model

data class User(
    val id: String = "",
    val name: String = "",
    val age: Int = 0,
    val city: String = "",
    val state: String = "",
    val avatar: String = "",
    val verified: Boolean = false,
    val compatibility: Int = 0
)
