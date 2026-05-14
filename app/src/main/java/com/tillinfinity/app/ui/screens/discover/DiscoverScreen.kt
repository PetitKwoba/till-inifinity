package com.tillinfinity.app.ui.screens.discover

import androidx.compose.animation.*
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import coil.compose.AsyncImage
import com.tillinfinity.app.domain.model.User
import com.tillinfinity.app.ui.viewmodel.DiscoverViewModel

@Composable
fun DiscoverScreen(
    viewModel: DiscoverViewModel = hiltViewModel()
) {
    val state by viewModel.state.collectAsState()

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        contentAlignment = Alignment.Center
    ) {
        when {
            state.isLoading -> CircularProgressIndicator()
            state.error != null -> ErrorMessage(state.error)
            state.profileStack.isEmpty() -> NoProfiles()
            !viewModel.hasMoreProfiles() -> NoMoreProfiles()
            else -> SwipeCardStack(
                profiles = state.profileStack,
                currentIndex = state.currentIndex,
                onSwipeLeft = { viewModel.onSwipeLeft() },
                onSwipeRight = { viewModel.onSwipeRight() }
            )
        }
    }
}

@Composable
private fun SwipeCardStack(
    profiles: List<User>,
    currentIndex: Int,
    onSwipeLeft: () -> Unit,
    onSwipeRight: () -> Unit
) {
    Box(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        contentAlignment = Alignment.Center
    ) {
        // Background cards (stacking effect)
        if (currentIndex + 1 < profiles.size) {
            ProfileCard(
                user = profiles[currentIndex + 1],
                modifier = Modifier
                    .offset(y = 12.dp)
                    .scale(0.95f)
            )
        }

        // Main swipeable card
        if (currentIndex < profiles.size) {
            var offsetX by remember { mutableStateOf(0f) }
            var offsetY by remember { mutableStateOf(0f) }
            var rotation by remember { mutableStateOf(0f) }

            val animatedOffsetX = animateFloatAsState(targetValue = offsetX)
            val animatedOffsetY = animateFloatAsState(targetValue = offsetY)
            val animatedRotation = animateFloatAsState(targetValue = rotation)

            ProfileCard(
                user = profiles[currentIndex],
                modifier = Modifier
                    .offset(x = animatedOffsetX.value.dp, y = animatedOffsetY.value.dp)
                    .rotate(animatedRotation.value)
                    .pointerInput(Unit) {
                        detectDragGestures(
                            onDrag = { _, dragAmount ->
                                offsetX += dragAmount.x
                                offsetY += dragAmount.y
                                rotation = (offsetX / 100f) * 15f
                            },
                            onDragEnd = {
                                when {
                                    offsetX > 100 -> {
                                        offsetX = 500f
                                        rotation = 20f
                                        onSwipeRight()
                                    }
                                    offsetX < -100 -> {
                                        offsetX = -500f
                                        rotation = -20f
                                        onSwipeLeft()
                                    }
                                    else -> {
                                        offsetX = 0f
                                        offsetY = 0f
                                        rotation = 0f
                                    }
                                }
                            }
                        )
                    }
            )
        }

        // Action buttons
        ActionButtons(
            onLike = onSwipeRight,
            onPass = onSwipeLeft,
            modifier = Modifier.align(Alignment.BottomCenter)
        )
    }
}

@Composable
private fun ProfileCard(
    user: User,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier
            .fillMaxWidth()
            .height(500.dp)
            .clip(RoundedCornerShape(16.dp)),
        elevation = CardDefaults.cardElevation(8.dp)
    ) {
        Box {
            // Profile image
            AsyncImage(
                model = user.avatar,
                contentDescription = user.name,
                modifier = Modifier.fillMaxSize(),
                contentScale = ContentScale.Crop
            )

            // Gradient overlay
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(
                        brush = androidx.compose.ui.graphics.Brush.verticalGradient(
                            colors = listOf(
                                Color.Transparent,
                                Color.Black.copy(alpha = 0.7f)
                            ),
                            startY = 200f
                        )
                    )
            )

            // Profile info overlay
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .align(Alignment.BottomStart)
                    .padding(16.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "${user.name}, ${user.age}",
                        color = Color.White,
                        fontSize = MaterialTheme.typography.headlineSmall.fontSize,
                        fontWeight = FontWeight.Bold
                    )
                    if (user.verified) {
                        Icon(
                            imageVector = Icons.Filled.Favorite,
                            contentDescription = "Verified",
                            tint = Color(0xFF4A90E2),
                            modifier = Modifier
                                .size(20.dp)
                                .padding(start = 8.dp)
                        )
                    }
                }
                Text(
                    text = user.city + ", " + user.state,
                    color = Color.White.copy(alpha = 0.9f),
                    fontSize = MaterialTheme.typography.bodyMedium.fontSize
                )
            }
        }
    }
}

@Composable
private fun ActionButtons(
    onLike: () -> Unit,
    onPass: () -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .padding(16.dp),
        horizontalArrangement = Arrangement.SpaceEvenly,
        verticalAlignment = Alignment.CenterVertically
    ) {
        // Pass button
        IconButton(
            onClick = onPass,
            modifier = Modifier
                .size(56.dp)
                .background(
                    color = Color(0xFFE8E8E8),
                    shape = RoundedCornerShape(50)
                )
        ) {
            Icon(
                imageVector = Icons.Filled.Close,
                contentDescription = "Pass",
                tint = Color.Red,
                modifier = Modifier.size(28.dp)
            )
        }

        // Like button
        IconButton(
            onClick = onLike,
            modifier = Modifier
                .size(56.dp)
                .background(
                    color = Color(0xFF4A90E2),
                    shape = RoundedCornerShape(50)
                )
        ) {
            Icon(
                imageVector = Icons.Filled.Favorite,
                contentDescription = "Like",
                tint = Color.White,
                modifier = Modifier.size(28.dp)
            )
        }
    }
}

@Composable
private fun ErrorMessage(error: String?) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.padding(16.dp)
    ) {
        Text(text = "Error: $error", color = Color.Red)
    }
}

@Composable
private fun NoProfiles() {
    Text(text = "No profiles available", fontSize = MaterialTheme.typography.headlineSmall.fontSize)
}

@Composable
private fun NoMoreProfiles() {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.padding(32.dp)
    ) {
        Text(text = "You've seen all available profiles!", fontWeight = FontWeight.Bold)
        Text(text = "Check back later", modifier = Modifier.padding(top = 8.dp))
    }
}
