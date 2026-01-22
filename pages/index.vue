<template>
    <div>
      <Header />
      <main class="main-content">
        <section class="hero-section">
          <div class="container">
            <div class="hero-content">
              <h1 class="heading-primary">DJ Ink Inky</h1>
              <p class="hero-subtitle">Создаю уникальные музыкальные путешествия</p>
              <p class="hero-description">
                Профессиональный диджей с 5-летним опытом выступлений 
                на лучших площадках страны. Специализируюсь на электронной музыке, 
                техно и прогрессив-хаусе.
              </p>
              <div class="hero-buttons">
                <NuxtLink to="/events" class="btn btn-primary">Мои ивенты</NuxtLink>
                <NuxtLink to="/about" class="btn btn-secondary">Обо мне</NuxtLink>
              </div>
            </div>
          </div>
        </section>
  
        <section class="features-section">
          <div class="container">
            <h2 class="heading-secondary">Почему выбирают меня</h2>
            <div class="features-grid">
              <div class="card feature-card">
                <h3 class="feature-title">🎵 Уникальные сеты</h3>
                <p class="feature-description">
                  Каждый сет - это тщательно подобранная история, которая ведет 
                  слушателя через различные эмоции и состояния.
                </p>
              </div>
              <div class="card feature-card">
                <h3 class="feature-title">⚡ Энергия</h3>
                <p class="feature-description">
                  Высокая энергетика выступлений, которая заряжает публику 
                  и создает незабываемую атмосферу.
                </p>
              </div>
              <div class="card feature-card">
                <h3 class="feature-title">🎛️ Профессионализм</h3>
                <p class="feature-description">
                  Современное оборудование, качественный звук и техническое 
                  совершенство каждого выступления.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  </template>
  
  <script setup>
import { getRecentEvents } from '~/utils/eventHelpers'

const recentEvents = getRecentEvents(2)
  </script>
  
  <style scoped>
  .hero-section {
    padding: 6rem 0;
    text-align: center;
  }
  
  .hero-content {
    max-width: 800px;
    margin: 0 auto;
  }
  
  .hero-subtitle {
    font-size: 1.5rem;
    color: var(--electric-blue);
    margin-bottom: 1.5rem;
    font-weight: 600;
  }
  
  .hero-description {
    font-size: 1.2rem;
    color: var(--cosmic-silver);
    margin-bottom: 3rem;
    line-height: 1.8;
  }
  
  .hero-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .features-section {
    padding: 4rem 0;
  }
  
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
  }
  
  .feature-card {
    text-align: center;
    height: 100%;
  }
  
  .feature-title {
    font-size: 1.4rem;
    color: var(--electric-blue);
    margin-bottom: 1rem;
  }
  
  .feature-description {
    color: var(--cosmic-silver);
    line-height: 1.6;
  }
  </style>