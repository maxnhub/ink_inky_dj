<template>
    <div>
      <Header />
      <main class="main-content">
        <div class="container">
          <div v-if="event" class="event-detail">
            <div class="event-header">
              <div class="event-hero-image">
                <div class="hero-image-placeholder">
                  <span>{{ event.title }}</span>
                </div>
                <div class="event-hero-overlay">
                  <h1 class="event-hero-title">{{ event.title }}</h1>
                  <p class="event-hero-subtitle">{{ event.location }} • {{ event.date }}</p>
                </div>
              </div>
            </div>
  
            <div class="event-content-grid">
              <div class="event-main-content">
                <section class="event-description-section">
                  <h2 class="heading-secondary">О мероприятии</h2>
                  <p class="text-body">{{ event.fullDescription }}</p>
                  
                  <div class="event-stats">
                    <div class="stat-item">
                      <span class="stat-number">{{ event.attendance }}+</span>
                      <span class="stat-label">гостей</span>
                    </div>
                    <div class="stat-item">
                      <span class="stat-number">{{ event.duration }}</span>
                      <span class="stat-label">часов музыки</span>
                    </div>
                    <div class="stat-item">
                      <span class="stat-number">{{ event.tracks }}</span>
                      <span class="stat-label">треков</span>
                    </div>
                  </div>
                </section>
  
                <section class="gallery-section">
                  <h2 class="heading-secondary">Галерея</h2>
                  <div class="gallery-grid">
                    <div 
                      v-for="(image, index) in event.gallery" 
                      :key="index"
                      class="gallery-item card"
                    >
                      <img 
                        :src="image" 
                        :alt="`Фото ${index + 1} с мероприятия ${event.title}`"
                        class="gallery-image"
                      />
                    </div>
                  </div>
                </section>
  
                <section class="audio-section">
                  <h2 class="heading-secondary">Запись сета</h2>
                  <div class="audio-player card">
                    <h3 class="audio-title">{{ event.audio.title }}</h3>
                    <p class="audio-description">{{ event.audio.description }}</p>
                    
                    <div class="audio-controls">
                      <button 
                        @click="togglePlay" 
                        class="play-btn"
                        :class="{ 'playing': isPlaying }"
                      >
                        {{ isPlaying ? '❚❚' : '▶' }}
                      </button>
                      <div class="audio-info">
                        <span class="current-time">{{ currentTimeFormatted }}</span>
                        <div class="audio-progress" @click="seekAudio">
                          <div class="audio-progress-filled" :style="{ width: progress + '%' }"></div>
                        </div>
                        <span class="duration">{{ durationFormatted }}</span>
                      </div>
                      <button @click="toggleMute" class="volume-btn">
                        {{ isMuted ? '🔇' : '🔊' }}
                      </button>
                    </div>
                    
                    <a 
                      :href="event.audio.downloadUrl" 
                      download 
                      class="btn btn-primary download-btn"
                    >
                      📥 Скачать трек
                    </a>
                  </div>
                </section>
              </div>
  
              <div class="event-sidebar">
                <div class="card sidebar-card">
                  <h3 class="sidebar-title">Детали ивента</h3>
                  <div class="event-details">
                    <div class="detail-item">
                      <span class="detail-label">Дата:</span>
                      <span class="detail-value">{{ event.date }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">Локация:</span>
                      <span class="detail-value">{{ event.location }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">Жанры:</span>
                      <div class="event-tags">
                        <span v-for="tag in event.tags" :key="tag" class="event-tag">{{ tag }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div v-else class="loading card">
            <p>Ивент не найден</p>
            <NuxtLink to="/events" class="btn btn-primary">Вернуться к ивентам</NuxtLink>
          </div>
        </div>
      </main>
      <Footer />
      
      <audio 
        ref="audioPlayer"
        :src="event?.audio.url"
        @timeupdate="updateProgress"
        @loadedmetadata="setDuration"
      />
    </div>
  </template>
  
  <script setup>
  import { useAudioPlayer } from '~/composables/useAudioPlayer'
  import { getEventById } from '~/utils/eventHelpers'
  
  // Определяем пропсы
  const props = defineProps({
    eventId: {
      type: String,
      default: 'neon-garden-2024'
    }
  })
  
  // Получаем данные события
  const event = computed(() => {
    return getEventById(props.eventId)
  })
  
  // Используем композабл аудиоплеера
  const {
    isPlaying,
    isMuted,
    currentTime,
    duration,
    audioPlayer,
    progress,
    currentTimeFormatted,
    durationFormatted,
    togglePlay,
    toggleMute,
    updateProgress,
    setDuration,
    seekAudio
  } = useAudioPlayer()
  </script>
  
  <style scoped>
  /* Стили теперь импортируются из отдельного файла */
  </style>