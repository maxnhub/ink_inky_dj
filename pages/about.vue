<template>
    <div>
      <Header />
      <main class="main-content">
        <div class="container">
          <section class="about-section">
            <div class="about-grid">
              <div class="about-content">
                <h1 class="heading-primary">О себе</h1>
                <div class="text-content">
                  <p class="text-body">
                    Привет! Я Ink Inky - профессиональный диджей и продюсер 
                    электронной музыки. Моя музыкальная карьера началась более 
                    8 лет назад, и с тех пор я никогда не переставал развиваться 
                    и экспериментировать со звуком.
                  </p>
                  
                  <h3 class="heading-tertiary">Мой стиль</h3>
                  <p class="text-body">
                    Я создаю уникальные музыкальные путешествия, сочетая в своих 
                    сетах элементы техно, прогрессив-хауса и мелодичной электроники. 
                    Каждое выступление - это история, наполненная эмоциями и энергией.
                  </p>
  
                  <h3 class="heading-tertiary">Опыт</h3>
                  <ul class="experience-list">
                    <li>Более 200 успешных выступлений</li>
                    <li>Участие в крупных фестивалях: Future Fest, Electronic Dreams</li>
                    <li>Резидент клубов: Space Station, Neon Garden</li>
                    <li>Сотрудничество с известными брендами</li>
                  </ul>
  
                  <h3 class="heading-tertiary">Оборудование</h3>
                  <p class="text-body">
                    Работаю на профессиональном оборудовании: Pioneer CDJ-3000, 
                    DJM-900NXS2, Technics SL-1200. Постоянно слежу за техническими 
                    новинками и обновляю свой арсенал.
                  </p>
                </div>
              </div>
              
              <div class="about-image">
                <div class="card image-card">
                  <img src="/images/dj-about.jpg" alt="DJ Ink Inky" class="profile-image" />
                  <div class="image-overlay">
                    <h4>Ink Inky</h4>
                    <p>Professional DJ & Producer</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  </template>
  
  <script>
  export default {
    name: 'AboutPage'
  }
  </script>
  
  <style scoped>
  .about-section {
    padding: 4rem 0;
  }
  
  .about-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 4rem;
    align-items: start;
  }
  
  .text-content {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
  
  .experience-list {
    color: var(--cosmic-silver);
    margin-left: 1.5rem;
    line-height: 1.8;
  }
  
  .experience-list li {
    margin-bottom: 0.5rem;
  }
  
  .about-image {
    position: sticky;
    top: 100px;
  }
  
  .image-card {
    padding: 0;
    overflow: hidden;
    position: relative;
  }
  
  .profile-image {
    width: 100%;
    height: 400px;
    object-fit: cover;
    border-radius: 16px;
  }
  
  .image-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(transparent, rgba(10, 10, 31, 0.9));
    padding: 2rem 1.5rem 1.5rem;
    color: var(--stardust-white);
  }
  
  .image-overlay h4 {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: var(--electric-blue);
  }
  
  .image-overlay p {
    color: var(--cosmic-silver);
  }
  
  @media (max-width: 968px) {
    .about-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
    
    .about-image {
      position: static;
    }
  }
  </style>