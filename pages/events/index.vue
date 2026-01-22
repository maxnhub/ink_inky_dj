<template>
    <div>
      <Header />
      <main class="main-content">
        <div class="container">
          <section class="events-section">
            <h1 class="heading-primary">Мои ивенты</h1>
            <p class="section-description">
              Здесь вы можете ознакомиться с моими прошедшими выступлениями, 
              посмотреть фотографии, видео и послушать записи сетов.
            </p>
            
            <div class="events-grid">
              <EventCard 
                v-for="event in events" 
                :key="event.id" 
                :event="event" 
              />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  </template>
  
  <script setup>
  import { getAllEvents } from '~/utils/eventHelpers'
  
  // Получаем все события
  const events = getAllEvents()
  </script>
  
  <style scoped>
  .events-section {
    padding: 4rem 0;
  }
  
  .section-description {
    font-size: 1.2rem;
    color: var(--cosmic-silver);
    margin-bottom: 3rem;
    max-width: 600px;
  }
  
  .events-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
  }
  </style>