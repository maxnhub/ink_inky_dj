// composables/useAudioPlayer.js
import { ref, computed } from 'vue'

export const useAudioPlayer = () => {
  const isPlaying = ref(false)
  const isMuted = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)
  const audioPlayer = ref(null)

  const progress = computed(() => {
    return duration.value ? (currentTime.value / duration.value) * 100 : 0
  })

  const currentTimeFormatted = computed(() => {
    return formatTime(currentTime.value)
  })

  const durationFormatted = computed(() => {
    return formatTime(duration.value)
  })

  const togglePlay = () => {
    if (!audioPlayer.value) return
    
    if (isPlaying.value) {
      audioPlayer.value.pause()
    } else {
      audioPlayer.value.play()
    }
    isPlaying.value = !isPlaying.value
  }

  const toggleMute = () => {
    if (!audioPlayer.value) return
    audioPlayer.value.muted = !audioPlayer.value.muted
    isMuted.value = audioPlayer.value.muted
  }

  const updateProgress = () => {
    if (audioPlayer.value) {
      currentTime.value = audioPlayer.value.currentTime
    }
  }

  const setDuration = () => {
    if (audioPlayer.value) {
      duration.value = audioPlayer.value.duration
    }
  }

  const seekAudio = (event) => {
    if (!audioPlayer.value) return
    
    const progressBar = event.currentTarget
    const clickPosition = event.offsetX
    const progressBarWidth = progressBar.clientWidth
    const seekTime = (clickPosition / progressBarWidth) * duration.value
    
    audioPlayer.value.currentTime = seekTime
    currentTime.value = seekTime
  }

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  return {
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
  }
}